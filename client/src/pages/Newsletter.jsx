import React, { useState } from 'react';
import emailjs from '@emailjs/browser'; // Import the new package
import Layout from '../components/Layout';
import '../assets/css/Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); 

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');

    // 1. Validation logic
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      return;
    }

    // 2. Prepare the data for EmailJS
    // These keys (email, message) must match the variables in your EmailJS Template
    const templateParams = {
      name: "New Subscriber",
      email: email,
      message: "Please add this user to the newsletter list."
    };

    // 3. Send the email
    // Replace the placeholders below with your actual keys from the EmailJS dashboard
    emailjs.send(
      'service_jmyj1oy',   // e.g., 'service_gmail'
      'template_vb8if7a',  // e.g., 'template_12345'
      templateParams,
      'AwrSsIb_vK4bTNhk-'    // e.g., 'user_XyZ123...'
    )
    .then((result) => {
        // Success
        console.log(result.text);
        setStatus('success');
        setEmail('');
    }, (error) => {
        // Error
        console.log(error.text);
        setStatus('error');
    });
  };

  return (
    <Layout>
      <main className="main">
        <section className="newsletter">
          <h1 className="newsletter__title">Newsletter</h1>
          <p className="newsletter__text">
            Want to stay updated on my latest articles, coding tutorials, and
            personal adventures? Sign up for my newsletter!
          </p>
          
          <h2 className="newsletter__your-journey">
            I'd love to have you along for the ride!
          </h2>

          <form className="newsletter__form" onSubmit={handleSubmit}>
            <label htmlFor="email" className="newsletter__label">Email Address</label>
            
            <div className="newsletter__email">
              <input 
                type="email" 
                id="email" 
                placeholder="email@example.com" 
                className="newsletter__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'submitting' || status === 'success'}
                style={{ 
                  borderColor: status === 'error' ? 'red' : '',
                  opacity: status === 'submitting' ? 0.7 : 1 
                }}
                required
              />
              
              {status === 'error' && (
                <p className="newsletter__text-error" style={{ color: 'red', marginTop: '10px' }}>
                  Oops! Something went wrong. Please try again.
                </p>
              )}

              {status === 'success' && (
                <p className="newsletter__text-success" style={{ color: 'green', marginTop: '10px' }}>
                  You’re subscribed! Check your inbox for updates.
                </p>
              )}
            </div>

            <input 
              type="submit" 
              value={status === 'submitting' ? 'Signing you up...' : 'Stay updated'} 
              id="newsletter__submit" 
              disabled={status === 'submitting' || status === 'success'}
            />
            
            <p className="newsletter__form-text">
              Unsubscribe anytime. No spam, I promise 🙂
            </p>
          </form>
        </section>
      </main>
    </Layout>
  );
};

export default Newsletter;