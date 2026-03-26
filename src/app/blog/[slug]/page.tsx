import { notFound } from 'next/navigation';
import Image from 'next/image';
import ReadingProgress from '@/components/ReadingProgress';
import AuthorBio from '@/components/AuthorBio';
import ShareButtons from '@/components/ShareButtons';
import RelatedPosts from '@/components/RelatedPosts';
import TableOfContents from '@/components/TableOfContents';
import { getPostBySlug, getAllPosts } from '@/lib/posts';
import { formatDate } from '@/lib/utils';
import { marked } from 'marked';
import styles from './page.module.css';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  
  if (!post) {
    return { title: 'Post Not Found' };
  }
  
  return {
    title: `${post.title} | CloudNirmaan`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  
  if (!post) {
    notFound();
  }
  
  const allPosts = await getAllPosts();
  const relatedPosts = allPosts
    .filter(p => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  const contentHtml = marked(post.content);

  return (
    <>
      <ReadingProgress />
      <article className={styles.article}>
        <header className={styles.header}>
          <span className={styles.category}>{post.category}</span>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            <div className={styles.author}>
              <span className={styles.avatar}>{post.author.name.charAt(0)}</span>
              <span className={styles.authorName}>{post.author.name}</span>
            </div>
            <span className={styles.dot} />
            <span className={styles.date}>{formatDate(post.publishedAt)}</span>
            <span className={styles.dot} />
            <span className={styles.readTime}>{post.readingTime} min read</span>
          </div>
        </header>

        <div className={styles.coverImage}>
          <img src={post.coverImage} alt={post.title} />
        </div>
        
        <div className={styles.content}>
          <div 
            className={styles.body}
            dangerouslySetInnerHTML={{ __html: contentHtml as string }}
          />
          
          <aside className={styles.sidebar}>
            <TableOfContents content={post.content} />
          </aside>
        </div>
        
        <div className={styles.actions}>
          <ShareButtons title={post.title} slug={post.slug} />
        </div>
        
        <AuthorBio author={post.author} />
        
        <RelatedPosts posts={relatedPosts} />
      </article>
    </>
  );
}