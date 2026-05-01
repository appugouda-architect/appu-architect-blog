import { BlogPost } from 'contentlayer/generated';
import ArticleCard from '@/components/ArticleCard';
import styles from './RelatedPosts.module.css';

interface RelatedPostsProps {
  posts: BlogPost[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className={styles.related}>
      <h2 className={styles.title}>Related Articles</h2>
      <div className={styles.grid}>
        {posts.map((post) => (
          <ArticleCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}