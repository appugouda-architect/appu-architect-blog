'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchOverlay from '@/components/SearchOverlay';
import ScrollToTop from '@/components/ScrollToTop';
import '@/app/globals.css';

import { allBlogPosts, BlogPost } from 'contentlayer/generated';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState('light');
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    setSearchOpen(false);
  }, [pathname]);

  return (
    <>
      <Header 
        onSearchOpen={() => setSearchOpen(true)} 
        theme={theme}
        onThemeToggle={handleThemeToggle}
      />
      <main>{children}</main>
      <Footer />
      <SearchOverlay 
        isOpen={searchOpen} 
        onClose={() => setSearchOpen(false)}
        posts={allBlogPosts}
      />
      <ScrollToTop />
    </>
  );
}
