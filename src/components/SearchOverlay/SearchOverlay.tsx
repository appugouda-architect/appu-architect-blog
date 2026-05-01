'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Fuse from 'fuse.js';
import { Search, X } from 'lucide-react';
import { BlogPost } from 'contentlayer/generated';
import styles from './SearchOverlay.module.css';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  posts: BlogPost[];
}

export default function SearchOverlay({ isOpen, onClose, posts }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<BlogPost[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const fuse = useRef(
    new Fuse(posts, {
      keys: ['title', 'excerpt', 'category', 'tags'],
      threshold: 0.3,
      includeScore: true,
    })
  );

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSearch = useCallback((searchQuery: string) => {
    setQuery(searchQuery);
    if (searchQuery.trim()) {
      const searchResults = fuse.current.search(searchQuery);
      setResults(searchResults.map(r => r.item).slice(0, 10));
      setActiveIndex(0);
    } else {
      setResults([]);
    }
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(prev => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      router.push(`/blog/${results[activeIndex].slug}`);
      onClose();
    }
  };

  return (
    <div className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`} onClick={onClose}>
      <div className={styles.container} onClick={e => e.stopPropagation()}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search articles..."
          className={styles.searchInput}
          value={query}
          onChange={e => handleSearch(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        
        <div className={styles.results}>
          {results.length > 0 ? (
            results.map((post, index) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`${styles.resultItem} ${index === activeIndex ? styles.resultItemActive : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  router.push(`/blog/${post.slug}`);
                  onClose();
                }}
              >
                <div className={styles.resultCategory}>{post.category}</div>
                <div className={styles.resultTitle}>{post.title}</div>
                <div className={styles.resultExcerpt}>{post.excerpt}</div>
              </a>
            ))
          ) : query ? (
            <div className={styles.empty}>No results found</div>
          ) : null}
        </div>

        <div className={styles.footer}>
          <span>Press <span className={styles.shortcutKey}>Enter</span> to select</span>
          <div className={styles.shortcut}>
            <span className={styles.shortcutKey}>↑↓</span> navigate
            <span className={styles.shortcutKey}>Esc</span> close
          </div>
        </div>
      </div>
    </div>
  );
}