import { FileText } from 'lucide-react';
import { BlogPost } from 'contentlayer/generated';
import ArticleCard from '@/components/ArticleCard';
import styles from './ArticleGrid.module.css';

interface ArticleGridProps {
  posts: BlogPost[];
}

export default function ArticleGrid({ posts }: ArticleGridProps) {
  if (posts.length === 0) {
    return (
      <div className={styles.gridEmpty}>
        <FileText size={48} className={styles.emptyIcon} />
        <h3 className={styles.emptyTitle}>No articles found</h3>
        <p className={styles.emptyText}>Check back soon for new content.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {posts.map((post) => (
        <ArticleCard key={post.slug} post={post} />
      ))}
    </div>
  );
}