import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Mail, TrendingUp, Users } from 'lucide-react';
import { blogAPI, emailAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBlogs: 0,
    totalCampaigns: 0,
    drafts: 0,
    published: 0
  });
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [recentCampaigns, setRecentCampaigns] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [blogsResponse, campaignsResponse] = await Promise.all([
        blogAPI.getAll(),
        emailAPI.getAllCampaigns()
      ]);

      const blogs = blogsResponse.data;
      const campaigns = campaignsResponse.data;

      setStats({
        totalBlogs: blogs.length,
        totalCampaigns: campaigns.length,
        drafts: blogs.filter(b => b.status === 'draft').length,
        published: blogs.filter(b => b.status === 'published').length
      });

      setRecentBlogs(blogs.slice(0, 5));
      setRecentCampaigns(campaigns.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="stat-card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
        <Icon size={32} color={color} />
      </div>
      <div className="stat-number" style={{ color }}>{value}</div>
      <div className="stat-label">{title}</div>
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          Welcome to ContentGenie
        </h1>
        <p style={{ color: '#6b7280' }}>
          AI-powered content creation and personalization platform
        </p>
      </div>

      <div className="stats-grid">
        <StatCard
          icon={FileText}
          title="Total Blogs"
          value={stats.totalBlogs}
          color="#3b82f6"
        />
        <StatCard
          icon={Mail}
          title="Email Campaigns"
          value={stats.totalCampaigns}
          color="#10b981"
        />
        <StatCard
          icon={TrendingUp}
          title="Published"
          value={stats.published}
          color="#f59e0b"
        />
        <StatCard
          icon={Users}
          title="Drafts"
          value={stats.drafts}
          color="#ef4444"
        />
      </div>

      <div className="grid grid-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Recent Blogs</h2>
            <Link to="/blogs" className="btn btn-secondary">View All</Link>
          </div>
          {recentBlogs.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {recentBlogs.map((blog) => (
                <div key={blog.id} style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                  <h3 style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{blog.title}</h3>
                  <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                    {blog.topic} • {blog.status}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
              No blogs created yet. <Link to="/blogs">Create your first blog</Link>
            </p>
          )}
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Recent Campaigns</h2>
            <Link to="/emails" className="btn btn-secondary">View All</Link>
          </div>
          {recentCampaigns.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {recentCampaigns.map((campaign) => (
                <div key={campaign.id} style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                  <h3 style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{campaign.name}</h3>
                  <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                    {campaign.subject} • {campaign.status}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
              No campaigns created yet. <Link to="/emails">Create your first campaign</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;