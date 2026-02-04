import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Use Link for faster navigation
import Layout from '../components/Layout';
import '../assets/css/Blog.css';

const Blog = () => {
  // 1. State to store posts from the Database
  const [dbPosts, setDbPosts] = useState([]);

  // 2. Fetch data from your API when the component mounts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/posts');
        setDbPosts(response.data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };

    fetchPosts();
  }, []);

  // 3. Your existing Static Data (Keep this for the old articles)
  const staticPosts = [
    {
      id: 1,
      slug: "balancing-hobbies-and-coding",
      title: "Balancing Hobbies and Coding: How Hiking and Rock Climbing Help Me Stay Motivated",
      date: "February 18, 2025",
      description: "Thoughts on maintaining energy and focus through outdoor activities and exercise."
    },
    {
      id: 2,
      slug: "5-books-that-shaped-my-coding-journey",
      title: "Reading for Inspiration: 5 Books That Shaped My Coding Journey",
      date: "February 15, 2025",
      description: "A few of my favorite books, both fiction and non-fiction, that keep me motivated."
    },
    {
      id: 3,
      slug: "overcoming-imposter-syndrome",
      title: "Overcoming Imposter Syndrome as a New Developer",
      date: "February 10, 2025",
      description: "Tips and personal reflections on dealing with self-doubt when learning to code."
    },
    {
      id: 4,
      slug: "exploring-responsive-design",
      title: "Exploring the World of Responsive Design",
      date: "February 4, 2025",
      description: "The importance of making websites look great on different devices."
    },
    {
      id: 5,
      slug: "dev-tools-for-productivity",
      title: "My Favorite Dev Tools for Productivity",
      date: "January 29, 2025",
      description: "A quick look at the tools I rely on, from code editors to browser extensions."
    },
    {
      id: 6,
      slug: "understanding-javascript-basics",
      title: "Understanding JavaScript Basics",
      date: "January 28, 2025",
      description: "My adventure into JavaScript's fundamentals—variables, functions, loops, and more."
    },
    {
      id: 7,
      slug: "learning-html-css",
      title: "Learning HTML & CSS: My First Week",
      date: "January 16, 2025",
      description: "A recap of my first steps in web development, from basic tags to styling techniques."
    },
    {
      id: 8,
      slug: "why-i-chose-front-end-web-development",
      title: "Why I Chose Front-End Web Development",
      date: "January 12, 2025",
      description: "The reasons behind my shift to front-end and why this path excites me."
    }
  ];

  return (
    <Layout>
      <main className="main">
        <section className="blog">
          <h1 className="blog__title">My Articles</h1>
          <p className="blog__text">
            Below are all my recent blog posts. Click on any title to read the
            full article.
          </p>

          <div className="blog__articles">
            
            {/* --- SECTION A: RENDER DATABASE POSTS --- */}
            {dbPosts.map((post) => (
              <div key={post.id}>
                {/* IMPORTANT: Database posts use '?id=' 
                   Static posts use '?article=' 
                */}
                <Link to={`/blog-detail.html?id=${post.id}`}>
                  <h3 className="blog__article-title">{post.title}</h3>
                </Link>
                
                <p className="blog__article-date">
                  {/* Format the date nicely */}
                  {new Date(post.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                {/* Map 'summary' from DB to description style */}
                <p className="blog__article-description">{post.summary}</p>
              </div>
            ))}

            {/* --- SECTION B: RENDER STATIC POSTS --- */}
            {staticPosts.map((post) => (
              <div key={post.id}>
                <Link to={`/blog-detail.html?article=${post.slug}`}>
                  <h3 className="blog__article-title">{post.title}</h3>
                </Link>
                <p className="blog__article-date">{post.date}</p>
                <p className="blog__article-description">{post.description}</p>
              </div>
            ))}

          </div>
        </section>
      </main>
    </Layout>
  );
};

export default Blog;