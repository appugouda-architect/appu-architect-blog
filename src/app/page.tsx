import HeroSection from '@/components/HeroSection';
import CategoryFilter from '@/components/CategoryFilter';
import ArticleGrid from '@/components/ArticleGrid';
import { getAllPosts, getFeaturedPost } from '@/lib/posts';

export default async function Home() {
  const featuredPost = await getFeaturedPost();
  const allPosts = await getAllPosts();

  return (
    <>
      <HeroSection featuredPost={featuredPost} />
      <CategoryFilter />
      <div className="container" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-16)' }}>
        <ArticleGrid posts={allPosts} />
      </div>
    </>
  );
}