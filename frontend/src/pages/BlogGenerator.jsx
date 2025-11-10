import { useState, useEffect } from 'react';
import { FileText, RefreshCw, Save, Eye } from 'lucide-react';
import { blogAPI } from '../services/api';

const BlogGenerator = () => {
  const [formData, setFormData] = useState({
    topic: '',
    tone: 'professional',
    keywords: '',
    length: 500
  });
  const [generatedBlog, setGeneratedBlog] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('generate');

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await blogAPI.getAll();
      setBlogs(response.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const keywords = formData.keywords.split(',').map(k => k.trim()).filter(k => k);
      const response = await blogAPI.generate({
        ...formData,
        keywords
      });
      
      setGeneratedBlog(response.data);
      setActiveTab('preview');
      fetchBlogs();
    } catch (error) {
      console.error('Error generating blog:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!generatedBlog) return;
    
    try {
      await blogAPI.update(generatedBlog.id, {
        ...generatedBlog,
        status: 'published'
      });
      fetchBlogs();
      alert('Blog saved successfully!');
    } catch (error) {
      console.error('Error saving blog:', error);
    }
  };

  const handleRegenerate = async (blogId) => {
    setLoading(true);
    try {
      const response = await blogAPI.regenerate(blogId);
      setGeneratedBlog(response.data);
      setActiveTab('preview');
      fetchBlogs();
    } catch (error) {
      console.error('Error regenerating blog:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          AI Blog Generator
        </h1>
        <p style={{ color: '#6b7280' }}>
          Generate SEO-optimized blog posts with AI
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button
          className={`btn ${activeTab === 'generate' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('generate')}
        >
          <FileText size={18} />
          Generate
        </button>
        <button
          className={`btn ${activeTab === 'preview' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('preview')}
          disabled={!generatedBlog}
        >
          <Eye size={18} />
          Preview
        </button>
        <button
          className={`btn ${activeTab === 'library' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('library')}
        >
          Library
        </button>
      </div>

      {activeTab === 'generate' && (
        <div className="card">
          <form onSubmit={handleGenerate}>
            <div className="grid grid-2">
              <div className="form-group">
                <label>Topic</label>
                <input
                  type="text"
                  name="topic"
                  value={formData.topic}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter blog topic"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Tone</label>
                <select
                  name="tone"
                  value={formData.tone}
                  onChange={handleInputChange}
                  className="form-control"
                >
                  <option value="professional">Professional</option>
                  <option value="casual">Casual</option>
                  <option value="friendly">Friendly</option>
                  <option value="authoritative">Authoritative</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Keywords (comma-separated)</label>
              <input
                type="text"
                name="keywords"
                value={formData.keywords}
                onChange={handleInputChange}
                className="form-control"
                placeholder="SEO, content marketing, blog writing"
              />
            </div>

            <div className="form-group">
              <label>Target Length (words)</label>
              <input
                type="number"
                name="length"
                value={formData.length}
                onChange={handleInputChange}
                className="form-control"
                min="100"
                max="2000"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <FileText size={18} />
                  Generate Blog
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {activeTab === 'preview' && generatedBlog && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>{generatedBlog.title}</h2>
            <button onClick={handleSave} className="btn btn-primary">
              <Save size={18} />
              Save Blog
            </button>
          </div>
          
          <div className="preview-panel">
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
              {generatedBlog.content}
            </div>
          </div>
          
          <div style={{ marginTop: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
            <p><strong>Topic:</strong> {generatedBlog.topic}</p>
            <p><strong>Tone:</strong> {generatedBlog.tone}</p>
            <p><strong>Keywords:</strong> {generatedBlog.keywords?.join(', ')}</p>
            <p><strong>Length:</strong> {generatedBlog.length} words</p>
          </div>
        </div>
      )}

      {activeTab === 'library' && (
        <div className="card">
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>
            Blog Library
          </h2>
          
          {blogs.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {blogs.map((blog) => (
                <div key={blog.id} style={{ 
                  padding: '1.5rem', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '8px',
                  background: '#fafafa'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <h3 style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{blog.title}</h3>
                      <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        {blog.topic} • {blog.tone} • {blog.status}
                      </p>
                      <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                        Created: {new Date(blog.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRegenerate(blog.id)}
                      className="btn btn-secondary"
                      disabled={loading}
                    >
                      <RefreshCw size={16} />
                      Regenerate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
              No blogs generated yet. Create your first blog!
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default BlogGenerator;