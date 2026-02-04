import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
// Import the new CSS file
import '../assets/css/Admin.css';

const ManagePosts = () => {
  const [posts, setPosts] = useState([]);

  // Fetch posts on load
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/posts');
      setPosts(response.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  // DELETE FUNCTION
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this post? This cannot be undone.")) {
      try {
        await axios.delete(`http://localhost:5000/api/posts/${id}`);
        // Remove the deleted post from the list without refreshing
        setPosts(posts.filter(post => post.id !== id));
        alert("Post deleted.");
      } catch (error) {
        alert("Failed to delete post");
      }
    }
  };

  return (
    <Layout>
      {/* Using np-wrapper instead of main to override global styles 
        and provide the gray background 
      */}
      <div className="np-wrapper">
        
        {/* White Card Container */}
        <div className="np-card">
          
          <header className="np-header-flex">
            <h1 className="np-title">Manage Articles</h1>
            <Link to="/admin/create" className="np-btn-create">
              + Create New
            </Link>
          </header>

          <div className="np-table-container">
            <table className="np-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Date Published</th>
                  <th>Slug (URL)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    {/* Title */}
                    <td>
                      <div className="np-post-title">{post.title}</div>
                    </td>
                    
                    {/* Date */}
                    <td>
                      <div className="np-post-date">
                        {new Date(post.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                    </td>

                    {/* Slug */}
                    <td>
                      <span className="np-post-slug">/{post.slug || 'no-slug'}</span>
                    </td>

                    {/* Actions */}
                    <td>
                      <div className="np-actions">
                        <Link to={`/admin/edit/${post.id}`}>
                          <button className="np-btn-icon np-btn-edit">Edit</button>
                        </Link>
                        <button 
                          className="np-btn-icon np-btn-delete" 
                          onClick={() => handleDelete(post.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {posts.length === 0 && (
            <div className="np-empty">
              No posts found. Start writing!
            </div>
          )}

        </div>
      </div>
    </Layout>
  );
};

export default ManagePosts;