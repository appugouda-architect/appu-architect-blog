import { NextResponse } from 'next/server';
import { AUTHOR } from '@/lib/types';
import dbConnect from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');
    const featured = searchParams.get('featured');
    const category = searchParams.get('category');

    await dbConnect();

    if (slug) {
      const post = await BlogPost.findOne({ slug });
      if (!post) {
        return NextResponse.json({ error: 'Post not found' }, { status: 404 });
      }
      return NextResponse.json(post);
    }

    let query: any = {};

    if (featured === 'true') {
      query.featured = true;
    }

    if (category) {
      query.category = category;
    }

    const posts = await BlogPost.find(query).sort({ publishedAt: -1 });

    return NextResponse.json(posts);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}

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

    await dbConnect();

    const newPost = await BlogPost.create({
      title,
      slug,
      excerpt,
      content,
      category,
      tags: tags || [],
      coverImage: coverImage || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop',
      author: {
        name: AUTHOR.name,
        avatar: AUTHOR.avatar,
      },
      publishedAt: new Date().toISOString().split('T')[0],
      readingTime,
      featured: featured || false,
    });

    return NextResponse.json({ success: true, post: newPost });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to create post' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'Post ID required' }, { status: 400 });
    }

    const { title, excerpt, content, category, tags, coverImage, featured } = body;

    await dbConnect();

    const updatedPost = await BlogPost.findByIdAndUpdate(
      id,
      {
        ...(title && { title }),
        ...(excerpt && { excerpt }),
        ...(content && { content }),
        ...(category && { category }),
        ...(tags && { tags }),
        ...(coverImage && { coverImage }),
        ...(featured !== undefined && { featured }),
        ...(content && { readingTime: Math.ceil(content.split(/\s+/).length / 200) }),
      },
      { new: true }
    );

    if (!updatedPost) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, post: updatedPost });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to update post' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Post ID required' }, { status: 400 });
    }

    await dbConnect();

    const deletedPost = await BlogPost.findByIdAndDelete(id);

    if (!deletedPost) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Post deleted' });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to delete post' },
      { status: 500 }
    );
  }
}