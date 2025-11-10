import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Blog API
export const blogAPI = {
  generate: (data) => api.post('/blogs/generate', data),
  getAll: () => api.get('/blogs'),
  getById: (id) => api.get(`/blogs/${id}`),
  update: (id, data) => api.put(`/blogs/${id}`, data),
  delete: (id) => api.delete(`/blogs/${id}`),
  regenerate: (id) => api.post(`/blogs/${id}/regenerate`),
};

// Email API
export const emailAPI = {
  generateSuggestions: (data) => api.post('/emails/suggestions', data),
  createCampaign: (data) => api.post('/emails/campaigns', data),
  getAllCampaigns: () => api.get('/emails/campaigns'),
  getCampaignById: (id) => api.get(`/emails/campaigns/${id}`),
  updateCampaign: (id, data) => api.put(`/emails/campaigns/${id}`, data),
  deleteCampaign: (id) => api.delete(`/emails/campaigns/${id}`),
};

export default api;