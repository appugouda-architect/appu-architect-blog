import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BlogPost } from 'contentlayer/generated';
import { formatDate } from '@/lib/utils';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  featuredPost: BlogPost | null;
}

export default function HeroSection({ featuredPost }: HeroSectionProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroPattern} />
      <div className={styles.heroInner}>
        <div className={styles.heroContent}>
          <div className={styles.heroTagline}>
            <span className={styles.heroTaglineDot} />
            Cloud Architecture & AI
          </div>
          <h1 className={styles.heroTitle}>
            Exploring the <span className={styles.heroTitleAccent}>Frontiers</span> of Technology
          </h1>
          <p className={styles.heroSubtitle}>
            Deep dives into AWS cloud architecture, AI/ML innovations, and modern software engineering practices. 
            Insights from 17+ years of building enterprise-scale solutions.
          </p>
          <div className={styles.heroCta}>
            <Link href="/blog" className={`${styles.heroButton} ${styles.heroButtonPrimary}`}>
              Explore Articles <ArrowRight size={18} />
            </Link>
            <Link href="/about" className={`${styles.heroButton} ${styles.heroButtonSecondary}`}>
              About Me
            </Link>
          </div>
        </div>

        {featuredPost && (
          <Link href={`/blog/${featuredPost.slug}`} className={styles.featuredCard}>
            <div className={styles.featuredImage}>
              <img src={featuredPost.coverImage} alt={featuredPost.title} />
              <span className={styles.featuredCategory}>{featuredPost.category}</span>
            </div>
            <div className={styles.featuredContent}>
              <h3 className={styles.featuredTitle}>{featuredPost.title}</h3>
              <p className={styles.featuredExcerpt}>{featuredPost.excerpt}</p>
              <div className={styles.featuredMeta}>
                <div className={styles.featuredAuthor}>
                  <span className={styles.authorAvatar}>
                    {featuredPost.author.charAt(0)}
                  </span>
                  <span>{featuredPost.author}</span>
                </div>
                <span className={styles.featuredDot} />
                <span className={styles.featuredDate}>
                  <Calendar size={14} />
                  {formatDate(featuredPost.publishedAt)}
                </span>
                <span className={styles.featuredDot} />
                <span className={styles.featuredReadTime}>
                  <Clock size={14} />
                  {featuredPost.readingTime} min read
                </span>
              </div>
            </div>
          </Link>
        )}
      </div>
    </section>
  );
}