'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  publishedAt: string;
  readingTime: number;
  featured: boolean;
}

interface PostFormData {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string;
  coverImage: string;
  featured: boolean;
}

const CATEGORIES = [
  'AWS Cloud',
  'AI & ML',
  'Gen AI',
  'Architecture',
  'Security',
  'LLM',
  'Open Source',
  'Emerging Tech',
];

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'users'>('posts');
  const [posts, setPosts] = useState<Post[]>([]);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [formData, setFormData] = useState<PostFormData>({
    title: '',
    excerpt: '',
    content: '',
    category: 'Architecture',
    tags: '',
    coverImage: '',
    featured: false,
  });
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('adminToken');
    const savedUser = localStorage.getItem('adminUser');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (user && token) {
      fetchPosts();
    }
  }, [user, token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && (data.user.role === 'admin' || data.user.role === 'user')) {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminUser', JSON.stringify(data.user));
        setMessage(null);
      } else {
        setMessage({ type: 'error', text: data.error || 'Invalid credentials' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Login failed' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    setPosts([]);
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  };

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      if (res.ok) {
        setPosts(data);
      }
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    const endpoint = editingPost ? `/api/posts?id=${editingPost._id}` : '/api/posts';
    const method = editingPost ? 'PUT' : 'POST';

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage({ type: 'success', text: editingPost ? 'Post updated successfully!' : 'Post created successfully!' });
        setFormData({
          title: '',
          excerpt: '',
          content: '',
          category: 'Architecture',
          tags: '',
          coverImage: '',
          featured: false,
        });
        setEditingPost(null);
        fetchPosts();
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to save post' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Failed to save post' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      tags: post.tags.join(', '),
      coverImage: post.coverImage,
      featured: post.featured,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    setIsLoading(true);
    try {
      const res = await fetch(`/api/posts?id=${id}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (res.ok) {
        setMessage({ type: 'success', text: 'Post deleted successfully!' });
        fetchPosts();
      } else {
        const data = await res.json();
        setMessage({ type: 'error', text: data.error || 'Failed to delete post' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Failed to delete post' });
    } finally {
      setIsLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditingPost(null);
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      category: 'Architecture',
      tags: '',
      coverImage: '',
      featured: false,
    });
  };

  if (!user) {
    return (
      <div className={styles.loginContainer}>
        <form onSubmit={handleLogin} className={styles.loginForm}>
          <h1>Admin Login</h1>
          <p>Sign in to manage posts and users</p>
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={styles.input}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={styles.input}
            />
          </div>
          {message && (
            <p className={`${styles.message} ${styles[message.type]}`}>{message.text}</p>
          )}
          <button type="submit" disabled={isLoading} className={styles.button}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Dashboard</h1>
          <p className={styles.welcome}>Welcome, {user.name}</p>
        </div>
        <div className={styles.headerActions}>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'posts' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('posts')}
        >
          Posts
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'users' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Create Post
        </button>
      </div>

      {message && (
        <div className={`${styles.message} ${styles[message.type]}`}>{message.text}</div>
      )}

      {activeTab === 'posts' && (
        <div className={styles.postList}>
          <h2>All Posts</h2>
          {posts.length === 0 ? (
            <p className={styles.emptyState}>No posts yet</p>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post._id}>
                    <td>{post.title}</td>
                    <td><span className={styles.badge}>{post.category}</span></td>
                    <td>{post.publishedAt}</td>
                    <td>{post.featured ? 'Yes' : 'No'}</td>
                    <td>
                      <div className={styles.actionBtns}>
                        <button onClick={() => handleEdit(post)} className={styles.editBtn}>
                          Edit
                        </button>
                        <button onClick={() => handleDelete(post._id)} className={styles.deleteBtn}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'users' && (
        <div className={styles.formSection}>
          <h2>{editingPost ? 'Edit Post' : 'Create New Post'}</h2>
          
          {editingPost && (
            <button onClick={cancelEdit} className={styles.cancelBtn}>
              Cancel Edit
            </button>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="title">Title</label>
              <input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="excerpt">Excerpt</label>
              <textarea
                id="excerpt"
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                required
                rows={2}
                className={styles.textarea}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="content">Content (Markdown)</label>
              <textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                required
                rows={15}
                className={styles.textarea}
                placeholder="Write your content in Markdown format..."
              />
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className={styles.select}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="tags">Tags (comma separated)</label>
                <input
                  id="tags"
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="AWS, Serverless, Lambda"
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="coverImage">Cover Image URL</label>
              <input
                id="coverImage"
                type="url"
                value={formData.coverImage}
                onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                placeholder="https://example.com/image.jpg"
                className={styles.input}
              />
            </div>

            <div className={styles.checkboxField}>
              <input
                id="featured"
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              />
              <label htmlFor="featured">Mark as featured</label>
            </div>

            <button type="submit" disabled={isLoading} className={styles.button}>
              {isLoading ? 'Saving...' : editingPost ? 'Update Post' : 'Create Post'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}