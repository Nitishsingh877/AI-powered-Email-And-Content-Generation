import { useState, useEffect } from 'react';
import { Mail, Sparkles, Send, Eye } from 'lucide-react';
import { emailAPI } from '../services/api';

const EmailCampaigns = () => {
  const [activeTab, setActiveTab] = useState('create');
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [suggestionForm, setSuggestionForm] = useState({
    campaignType: 'promotional',
    targetAudience: '',
    product: ''
  });
  
  const [suggestions, setSuggestions] = useState(null);
  const [campaignForm, setCampaignForm] = useState({
    name: '',
    subject: '',
    content: '',
    template: 'modern'
  });

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const response = await emailAPI.getAllCampaigns();
      setCampaigns(response.data);
    } catch (error) {
      console.error('Error fetching campaigns:', error);
    }
  };

  const handleSuggestionSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await emailAPI.generateSuggestions(suggestionForm);
      setSuggestions(response.data);
      
      // Auto-fill campaign form with suggestions
      const firstSubject = response.data.subjects.split('\n')[0].replace(/^\d+\.\s*/, '');
      setCampaignForm(prev => ({
        ...prev,
        subject: firstSubject,
        content: response.data.content
      }));
    } catch (error) {
      console.error('Error generating suggestions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCampaignSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await emailAPI.createCampaign(campaignForm);
      fetchCampaigns();
      setActiveTab('campaigns');
      setCampaignForm({
        name: '',
        subject: '',
        content: '',
        template: 'modern'
      });
      alert('Campaign created successfully!');
    } catch (error) {
      console.error('Error creating campaign:', error);
    }
  };

  const templates = [
    { id: 'modern', name: 'Modern', preview: 'Clean and minimal design' },
    { id: 'classic', name: 'Classic', preview: 'Traditional email layout' },
    { id: 'newsletter', name: 'Newsletter', preview: 'Perfect for regular updates' }
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          Email Campaign Builder
        </h1>
        <p style={{ color: '#6b7280' }}>
          Create dynamic email campaigns with AI-powered suggestions
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button
          className={`btn ${activeTab === 'create' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('create')}
        >
          <Mail size={18} />
          Create Campaign
        </button>
        <button
          className={`btn ${activeTab === 'campaigns' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('campaigns')}
        >
          <Eye size={18} />
          My Campaigns
        </button>
      </div>

      {activeTab === 'create' && (
        <div className="grid grid-2">
          <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>
              AI Suggestions
            </h2>
            
            <form onSubmit={handleSuggestionSubmit}>
              <div className="form-group">
                <label>Campaign Type</label>
                <select
                  value={suggestionForm.campaignType}
                  onChange={(e) => setSuggestionForm(prev => ({
                    ...prev,
                    campaignType: e.target.value
                  }))}
                  className="form-control"
                >
                  <option value="promotional">Promotional</option>
                  <option value="newsletter">Newsletter</option>
                  <option value="welcome">Welcome Series</option>
                  <option value="abandoned-cart">Abandoned Cart</option>
                </select>
              </div>

              <div className="form-group">
                <label>Target Audience</label>
                <input
                  type="text"
                  value={suggestionForm.targetAudience}
                  onChange={(e) => setSuggestionForm(prev => ({
                    ...prev,
                    targetAudience: e.target.value
                  }))}
                  className="form-control"
                  placeholder="e.g., young professionals, tech enthusiasts"
                  required
                />
              </div>

              <div className="form-group">
                <label>Product/Service</label>
                <input
                  type="text"
                  value={suggestionForm.product}
                  onChange={(e) => setSuggestionForm(prev => ({
                    ...prev,
                    product: e.target.value
                  }))}
                  className="form-control"
                  placeholder="e.g., fitness app, online course"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                <Sparkles size={18} />
                {loading ? 'Generating...' : 'Get AI Suggestions'}
              </button>
            </form>

            {suggestions && (
              <div style={{ marginTop: '2rem', padding: '1rem', background: '#f0f9ff', borderRadius: '8px' }}>
                <h3 style={{ fontWeight: '500', marginBottom: '1rem' }}>Subject Line Suggestions:</h3>
                <div style={{ whiteSpace: 'pre-line', fontSize: '0.875rem', marginBottom: '1rem' }}>
                  {suggestions.subjects}
                </div>
                <h3 style={{ fontWeight: '500', marginBottom: '1rem' }}>Content Preview:</h3>
                <div style={{ whiteSpace: 'pre-line', fontSize: '0.875rem' }}>
                  {suggestions.content.substring(0, 200)}...
                </div>
              </div>
            )}
          </div>

          <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>
              Campaign Details
            </h2>
            
            <form onSubmit={handleCampaignSubmit}>
              <div className="form-group">
                <label>Campaign Name</label>
                <input
                  type="text"
                  value={campaignForm.name}
                  onChange={(e) => setCampaignForm(prev => ({
                    ...prev,
                    name: e.target.value
                  }))}
                  className="form-control"
                  placeholder="Enter campaign name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Subject Line</label>
                <input
                  type="text"
                  value={campaignForm.subject}
                  onChange={(e) => setCampaignForm(prev => ({
                    ...prev,
                    subject: e.target.value
                  }))}
                  className="form-control"
                  placeholder="Enter email subject"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Template</label>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  {templates.map((template) => (
                    <label key={template.id} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      background: campaignForm.template === template.id ? '#eff6ff' : 'white'
                    }}>
                      <input
                        type="radio"
                        name="template"
                        value={template.id}
                        checked={campaignForm.template === template.id}
                        onChange={(e) => setCampaignForm(prev => ({
                          ...prev,
                          template: e.target.value
                        }))}
                        style={{ marginRight: '0.5rem' }}
                      />
                      <div>
                        <div style={{ fontWeight: '500' }}>{template.name}</div>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{template.preview}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Email Content</label>
                <textarea
                  value={campaignForm.content}
                  onChange={(e) => setCampaignForm(prev => ({
                    ...prev,
                    content: e.target.value
                  }))}
                  className="form-control"
                  rows="8"
                  placeholder="Enter email content"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={18} />
                Create Campaign
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'campaigns' && (
        <div className="card">
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>
            My Campaigns
          </h2>
          
          {campaigns.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {campaigns.map((campaign) => (
                <div key={campaign.id} style={{ 
                  padding: '1.5rem', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '8px',
                  background: '#fafafa'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <h3 style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{campaign.name}</h3>
                      <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        Subject: {campaign.subject}
                      </p>
                      <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        Template: {campaign.template} • Status: {campaign.status}
                      </p>
                      <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                        Created: {new Date(campaign.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-secondary">
                        <Eye size={16} />
                        Preview
                      </button>
                      <button className="btn btn-primary">
                        <Send size={16} />
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
              No campaigns created yet. Create your first campaign!
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default EmailCampaigns;