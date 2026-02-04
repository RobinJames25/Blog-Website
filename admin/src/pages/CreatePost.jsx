import React, { useState, useRef } from 'react';
import axios from 'axios';
import Layout from '../components/Layout'; 
import '../assets/css/Createpost.css'; 

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState(''); 
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  // --- Auto-generate Slug ---
  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    const generatedSlug = val.toLowerCase().trim()
      .replace(/[\s_]+/g, '-')
      .replace(/[^\w\-]+/g, '')
      .replace(/\-\-+/g, '-');
    setSlug(generatedSlug);
  };

  // --- IMAGE UPLOAD HANDLER ---
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const imageUrl = response.data.url;
      const imageHtml = `\n<img src="${imageUrl}" alt="Image" style="max-width: 100%; border-radius: 8px; margin: 2rem 0; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">\n`;
      setContent(prev => prev + imageHtml);
      alert("Image inserted!");
    } catch (error) {
      alert("Failed to upload image.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const createPost = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/posts', {
        title, slug, summary, content,
      });
      if (response.status === 200) {
        window.location.href = '/admin/manage'; 
      }
    } catch (error) {
      alert("Failed to create post.");
    }
  };

  return (
    <Layout>
      {/* Independent Wrapper. 
         This ignores global site margins/padding and sets its own.
      */}
      <div className="np-wrapper">
        <div className="np-card">
          
          <header className="np-header">
            <h1 className="np-title">New Post</h1>
            <p className="np-subtitle">Create a new article for your blog</p>
          </header>

          <form onSubmit={createPost} className="np-form">
            
            {/* Title */}
            <div className="np-field">
              <label className="np-label">Article Title</label>
              <input 
                type="text" 
                className="np-input" 
                placeholder="Enter title here..." 
                value={title} 
                onChange={handleTitleChange} 
                required 
              />
            </div>

            {/* Slug */}
            <div className="np-field">
              <label className="np-label">URL Slug</label>
              <input 
                type="text" 
                className="np-input" 
                placeholder="url-slug-goes-here" 
                value={slug} 
                onChange={e => setSlug(e.target.value)} 
                required 
              />
            </div>
            
            {/* Summary */}
            <div className="np-field">
              <label className="np-label">Short Summary</label>
              <input 
                type="text" 
                className="np-input" 
                placeholder="Brief description for SEO and previews..." 
                value={summary} 
                onChange={ev => setSummary(ev.target.value)} 
              />
            </div>

            {/* Content Editor */}
            <div className="np-field">
              <label className="np-label">Content (HTML)</label>
              
              {/* Custom Upload Bar */}
              <div className="np-upload-bar">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  onChange={handleImageUpload} 
                  accept="image/*"
                />
                <button 
                  type="button" 
                  className="np-upload-btn" 
                  onClick={() => fileInputRef.current.click()}
                  disabled={uploading}
                >
                  {uploading ? 'Uploading...' : '📷 Insert Image'}
                </button>
                <span className="np-upload-hint">
                  Uploads and appends HTML code to the editor.
                </span>
              </div>

              <textarea 
                className="np-input np-editor" 
                placeholder="<p>Start writing your content...</p>"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>

            {/* Actions */}
            <div className="np-actions">
              <button type="submit" className="np-btn-submit">Publish Article</button>
              <button type="button" className="np-btn-cancel" onClick={() => window.history.back()}>Cancel</button>
            </div>

          </form>
        </div>
      </div>
    </Layout>
  );
};

export default CreatePost;