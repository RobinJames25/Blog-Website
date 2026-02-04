import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Layout from '../components/Layout';
// Ensure you import the CSS file where you added the dark mode fix
import '../assets/css/Admin.css'; 

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false); // Toggle between Login/Signup
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Determine Endpoint: /login or /signup
    const endpoint = isSignup ? 'signup' : 'login';
    const url = `http://localhost:5000/api/users/${endpoint}`;

    try {
      // Make the Request
      const res = await axios.post(url, {
        email, 
        password
      });

      // 1. Get Token from response
      const token = res.data.token;
      
      // 2. Save to LocalStorage
      localStorage.setItem('token', token);
      localStorage.setItem('isAdmin', 'true'); // Used for your protected routes

      // 3. Redirect
      alert(isSignup ? "Account Created! Welcome." : "Login Successful!");
      navigate('/admin/dashboard'); // Or /admin/dashboard depending on your router setup

    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || "Authentication failed";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="np-wrapper">
        <div className="np-card" style={{ maxWidth: '450px' }}>
          
          <header className="np-header" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 className="np-title">
              {isSignup ? 'Create Account' : 'Admin Login'}
            </h1>
            <p className="np-subtitle">
              {isSignup ? 'Register to manage your blog' : 'Enter your credentials to access the portal'}
            </p>
          </header>

          <form onSubmit={handleSubmit} className="np-form">
            <div className="np-field">
              <label className="np-label">Email Address</label>
              <input 
                type="email" 
                className="np-input" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@example.com"
              />
            </div>

            <div className="np-field">
              <label className="np-label">Password</label>
              <input 
                type="password" 
                className="np-input" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                minLength={6}
              />
            </div>

            <div className="np-actions" style={{ flexDirection: 'column', gap: '1rem' }}>
              
              {/* Main Submit Button */}
              <button 
                type="submit" 
                className="np-btn-submit" 
                style={{ width: '100%', justifyContent: 'center' }}
                disabled={loading}
              >
                {loading ? 'Processing...' : (isSignup ? 'Sign Up' : 'Login')}
              </button>

              {/* Toggle Text */}
              <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--np-text-muted)' }}>
                {isSignup ? "Already have an account?" : "Don't have an account?"}{' '}
                <span 
                  onClick={() => setIsSignup(!isSignup)} 
                  className="np-toggle-link"
                  style={{ 
                    color: 'var(--np-primary)', 
                    fontWeight: 'bold', 
                    cursor: 'pointer',
                    textDecoration: 'underline'
                  }}
                >
                  {isSignup ? 'Login here' : 'Sign up'}
                </span>
              </p>

            </div>
          </form>

        </div>
      </div>
    </Layout>
  );
};

export default AdminLogin;