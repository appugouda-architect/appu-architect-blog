import { allBlogPosts } from 'contentlayer/generated';

export async function getAllPosts() {
  return allBlogPosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getFeaturedPost() {
  return allBlogPosts.find((post) => post.featured) || null;
}

export async function getPostBySlug(slug: string) {
  return allBlogPosts.find((post) => post.slug === slug) || null;
}

export async function getPostsByCategory(category: string) {
  return allBlogPosts
    .filter((post) => post.category === category)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}
