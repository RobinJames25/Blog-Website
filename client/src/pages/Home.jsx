import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // 1. Import Link
import Layout from '../components/Layout';
import '../assets/css/Homepage.css';
import xLogo from '../assets/logo-x.svg';
import gitHubLogo from '../assets/logo-github.svg';
import linkedinLogo from '../assets/logo-linkedin.svg';
import frontendMentorLogo from '../assets/logo-frontend-mentor.svg';

const Home = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/posts')
      .then(response => {
        setPosts(response.data);
      })
      .catch(err => console.error(err));
  }, []);
  return (
    <Layout>
      <main className="main">
        <section className="intro">
          <h1 className="intro__title">Hi, I'm Paulina 👋</h1>
          <p className="intro__text">
            I'm on a journey to become a front-end web developer. I love building
            little projects, trying out new coding techniques, and sharing what I
            learn along the way.
          </p>
          <p className="intro__text">
            I started this blog to document my progress, keep myself accountable,
            and hopefully inspire anyone else who's learning to code. Welcome to
            my corner of the internet, and thanks for stopping by!
          </p>
          
          <ul className="intro__list">
            <li className="intro__item">
              <a href="#X" className="intro__item-link">
                <img src={xLogo} alt="My X/Twitter page" className="intro__social" />
              </a>
            </li>
            <li className="intro__item">
              <a href="#GitHub" className="intro__item-link">
                <img src={gitHubLogo} alt="My GitHub page" className="intro__social" />
              </a>
            </li>
            <li className="intro__item">
              <a href="#Linkedin" className="intro__item-link">
                <img src={linkedinLogo} alt="My Linkedin page" className="intro__social" />
              </a>
            </li>
            <li className="intro__item">
              <a href="#FrontendMentor" className="intro__item-link">
                <img src={frontendMentorLogo} alt="My Frontend Mentor page" className="intro__social" />
              </a>
            </li>
          </ul>
        </section>

        <section className="articles">
          <h2 className="articles__title">Latest Articles</h2>
          <div className="articles__latest">
            
           {posts.length > 0 ? (
              posts.map(post => (
                <div key={post.id}>
                  {/* We link using the Database ID now */}
                  <Link to={`/blog-detail.html?id=${post.id}`}>
                    <h3 className="articles__article-title">{post.title}</h3>
                  </Link>
                  <p className="articles__article-date">
                    {/* Format the Sequelize date string */}
                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                  {/* Optional: Show summary if you added it to model */}
                  <p className="articles__article-summary">{post.summary}</p>
                </div>
              ))
            ) : (
              <p>No articles found. Go to <Link to="/create">/create</Link> to write one!</p>
            )}

          </div>

          <p className="articles__text">
            <Link to="/blog" className="articles__link">View all articles</Link>
          </p>
        </section>
      </main>
    </Layout>
  );
};

export default Home;