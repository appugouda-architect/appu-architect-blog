import mongoose from 'mongoose';
import dbConnect from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';

interface PostDocument {
  _id: mongoose.Types.ObjectId;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: { name: string; avatar: string };
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  __v: number;
}

function transformPost(post: PostDocument) {
  return {
    _id: post._id.toString(),
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    category: post.category,
    tags: post.tags,
    coverImage: post.coverImage,
    author: post.author,
    publishedAt: post.publishedAt,
    readingTime: post.readingTime,
    featured: post.featured,
  };
}

export async function getAllPosts() {
  await dbConnect();
  const posts = await BlogPost.find({}).sort({ publishedAt: -1 }).lean() as PostDocument[];
  return posts.map(transformPost);
}

export async function getFeaturedPost() {
  await dbConnect();
  const post = await BlogPost.findOne({ featured: true }).sort({ publishedAt: -1 }).lean() as PostDocument | null;
  if (!post) return null;
  return transformPost(post);
}

export async function getPostBySlug(slug: string) {
  await dbConnect();
  const post = await BlogPost.findOne({ slug }).lean() as PostDocument | null;
  if (!post) return null;
  return transformPost(post);
}

export async function getPostsByCategory(category: string) {
  await dbConnect();
  const posts = await BlogPost.find({ category }).sort({ publishedAt: -1 }).lean() as PostDocument[];
  return posts.map(transformPost);
}
