import { NextResponse } from 'next/server';
import { BlogPost, AUTHOR } from '@/lib/types';
import { addPost } from '@/data/posts';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, excerpt, content, category, tags, coverImage, featured } = body;

    if (!title || !excerpt || !content || !category) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
      '-' +
      Date.now().toString(36);

    const readingTime = Math.ceil(content.split(/\s+/).length / 200);

    const newPost: BlogPost = {
      slug,
      title,
      excerpt,
      content,
      category,
      tags: tags || [],
      author: AUTHOR,
      publishedAt: new Date().toISOString().split('T')[0],
      readingTime,
      featured: featured || false,
      coverImage: coverImage || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop',
    };

    addPost(newPost);

    return NextResponse.json({ success: true, post: newPost });
  } catch {
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}