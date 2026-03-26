'use client';

import { useEffect, useState } from 'react';
import styles from './TableOfContents.module.css';

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
}

export default function TableOfContents({ content }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'text/html');
    const elements = doc.querySelectorAll('h2, h3');
    
    const extractedHeadings: Heading[] = Array.from(elements).map((el, index) => ({
      id: `heading-${index}`,
      text: el.textContent || '',
      level: parseInt(el.tagName[1]),
    }));
    
    setHeadings(extractedHeadings);
  }, [content]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-80px 0px -80% 0px' }
    );

    headings.forEach((heading, index) => {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [headings]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveId(id);
    }
  };

  if (headings.length === 0) return null;

  return (
    <nav className={styles.toc}>
      <h4 className={styles.title}>On this page</h4>
      <ul className={styles.list}>
        {headings.map((heading, index) => (
          <li key={index} className={styles.item}>
            <a
              href={`#heading-${index}`}
              className={`${styles.link} ${activeId === `heading-${index}` ? styles.linkActive : ''}`}
              onClick={(e) => handleClick(e, `heading-${index}`)}
              style={{ paddingLeft: heading.level === 3 ? '24px' : '16px' }}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}