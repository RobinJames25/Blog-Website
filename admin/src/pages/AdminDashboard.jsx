import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import '../assets/css/Admin.css';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  return (
    <Layout>
      <div className="np-wrapper">
        <div className="np-card">
          
          <header className="np-header-flex">
            <div>
              <h1 className="np-title">Admin Portal</h1>
              <p className="np-subtitle">Welcome back, Admin</p>
            </div>
            <button onClick={handleLogout} className="np-btn-cancel" style={{border: '1px solid #dee2e6'}}>
              Log Out
            </button>
          </header>

          <div className="np-dashboard-grid">
            
            {/* 1. Link to Manage Posts */}
            <Link to="/admin/manage" className="np-dashboard-card">
              <span className="np-icon-large">📂</span>
              <div className="np-card-title">Manage Articles</div>
              <div className="np-card-desc">View, edit, or delete existing blog posts.</div>
            </Link>

            {/* 2. Link to Create New */}
            <Link to="/admin/create" className="np-dashboard-card">
              <span className="np-icon-large">✍️</span>
              <div className="np-card-title">Create New</div>
              <div className="np-card-desc">Write and publish a new article.</div>
            </Link>

            {/* 3. Link to Home (Live Site) */}
            <Link to="/" className="np-dashboard-card">
              <span className="np-icon-large">🏠</span>
              <div className="np-card-title">View Live Site</div>
              <div className="np-card-desc">See how the blog looks to visitors.</div>
            </Link>

          </div>

        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;