import { getAllPosts } from '@/lib/posts';
import CategoryFilter from '@/components/CategoryFilter';
import ArticleGrid from '@/components/ArticleGrid';

export const metadata = {
  title: 'Blog | CloudNirmaan',
  description: 'Browse all articles on cloud architecture, AI, and modern software engineering.',
};

export default async function BlogPage() {
  const allPosts = await getAllPosts();

  return (
    <>
      <div style={{ 
        background: 'linear-gradient(135deg, var(--color-bg-dark) 0%, #111827 100%)',
        padding: 'var(--space-16) var(--space-6)',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          fontFamily: 'var(--font-heading)',
          fontSize: '2.5rem',
          fontWeight: 800,
          color: 'var(--color-text-inverse)',
          marginBottom: 'var(--space-4)'
        }}>
          Blog
        </h1>
        <p style={{ 
          color: 'rgba(255,255,255,0.7)',
          fontSize: '1.125rem',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Explore our collection of articles on cloud architecture, AI, and software engineering
        </p>
      </div>
      <CategoryFilter />
      <div className="container" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-16)' }}>
        <ArticleGrid posts={allPosts} />
      </div>
    </>
  );
}