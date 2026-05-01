import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import { BlogPost } from 'contentlayer/generated';
import { formatDate } from '@/lib/utils';
import styles from './ArticleCard.module.css';

interface ArticleCardProps {
  post: BlogPost;
}

export default function ArticleCard({ post }: ArticleCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className={styles.card}>
      <div className={styles.cardImage}>
        <img src={post.coverImage} alt={post.title} />
        <span className={styles.cardCategory}>{post.category}</span>
      </div>
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{post.title}</h3>
        <p className={styles.cardExcerpt}>{post.excerpt}</p>
        <div className={styles.cardMeta}>
          <div className={styles.cardAuthor}>
            <span className={styles.cardAvatar}>
              {post.author.charAt(0)}
            </span>
            <span>{post.author}</span>
          </div>
          <span className={styles.cardDot} />
          <span className={styles.cardDate}>
            <Calendar size={12} />
            {formatDate(post.publishedAt)}
          </span>
          <span className={styles.cardDot} />
          <span className={styles.cardReadTime}>
            <Clock size={12} />
            {post.readingTime} min
          </span>
        </div>
      </div>
    </Link>
  );
}