'use client';

import Link from 'next/link';
import { CATEGORIES, Category } from '@/lib/types';
import styles from './CategoryFilter.module.css';

interface CategoryFilterProps {
  activeCategory?: string;
}

export default function CategoryFilter({ activeCategory }: CategoryFilterProps) {
  const categorySlugs: Record<string, string> = {
    'AWS Cloud': 'aws-cloud',
    'AI & ML': 'ai-ml',
    'Gen AI': 'gen-ai',
    'Architecture': 'architecture',
    'Security': 'security',
    'LLM': 'llm',
    'Open Source': 'open-source',
    'Emerging Tech': 'emerging-tech',
  };

  return (
    <div className={styles.filter}>
      <div className={styles.filterInner}>
        <ul className={styles.filterList}>
          <li>
            <Link 
              href="/blog" 
              className={`${styles.filterButton} ${!activeCategory ? styles.filterButtonActive : ''}`}
            >
              All
            </Link>
          </li>
          {CATEGORIES.map((category) => (
            <li key={category}>
              <Link
                href={`/category/${categorySlugs[category]}`}
                className={`${styles.filterButton} ${activeCategory === categorySlugs[category] ? styles.filterButtonActive : ''}`}
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}