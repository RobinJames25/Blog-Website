import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import Layout from '../components/Layout';
import { blogPosts as staticPosts } from '../data/blogPosts'; // Import static data
import '../assets/css/Blogdetail.css';

const BlogDetail = () => {
  const [searchParams] = useSearchParams();
  
  // 1. Grab both possible parameters
  const dbId = searchParams.get('id');       // For new DB posts
  const staticSlug = searchParams.get('article'); // For old static posts

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setError(false);
      setPost(null);

      try {
        // CASE A: It's a Database Post (has ?id=...)
        if (dbId) {
          const response = await axios.get(`http://localhost:5000/api/posts/${dbId}`);
          setPost(response.data);
        } 
        // CASE B: It's a Static Post (has ?article=...)
        else if (staticSlug) {
          const found = staticPosts.find((p) => p.id === staticSlug || p.slug === staticSlug);
          if (found) {
            setPost(found);
          } else {
            setError(true);
          }
        } 
        // CASE C: No valid ID provided
        else {
          setError(true);
        }
      } catch (err) {
        console.error("Error fetching post:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
    window.scrollTo(0, 0);
  }, [dbId, staticSlug]);

  // --- 1. LOADING STATE ---
  if (loading) {
    return (
      <Layout>
        <main className="main">
          <div style={{ padding: '6rem 2rem', textAlign: 'center' }}>
            <p style={{ fontSize: '1.8rem', color: 'var(--text-body)' }}>Loading article...</p>
          </div>
        </main>
      </Layout>
    );
  }

  // --- 2. NOT FOUND STATE ---
  if (error || !post) {
    return (
      <Layout>
        <main className="main">
          <article className="blog-detail">
            <header className="blog-detail__header">
              <h1 className="blog-detail__title">Article not found 😕</h1>
              <p className="blog-detail__date">The URL might be incorrect or the article has been removed.</p>
            </header>

            <div className="article-content">
              <p>
                We couldn't find the post you were looking for. It may have been moved, deleted, 
                or the link you followed might be broken.
              </p>
              <div className="article-callout">
                <strong>Tip:</strong> Double-check the URL or use the button below to browse our latest posts.
              </div>
            </div>

            <footer className="blog-detail__footer">
               <div className="article-divider"></div>
               <Link to="/blog" className="back-link">← Back to all articles</Link>
            </footer>
          </article>
        </main>
      </Layout>
    );
  }

  // --- 3. SUCCESS STATE (Show Article) ---
  
  // Format the date based on source (DB uses createdAt, Static uses date string)
  const dateString = post.createdAt 
    ? new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : post.date;

  return (
    <Layout>
      <main className="main">
        <article className="blog-detail">
          
          <header className="blog-detail__header">
            <Link to="/blog" className="back-link">← Back to articles</Link>
            <h1 className="blog-detail__title">{post.title}</h1>
            <p className="blog-detail__date">Published on {dateString}</p>
          </header>
          
          <div 
            className="article-content"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />

          <footer className="blog-detail__footer">
             <div className="article-divider"></div>
             <p>Thanks for reading! If you enjoyed this, check out my other posts.</p>
             <Link to="/blog" className="back-link">View all articles</Link>
          </footer>

        </article>
      </main>
    </Layout>
  );
};

export default BlogDetail;