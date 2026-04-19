import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Services
export const getServices = async () => {
  try {
    const response = await api.get('/services');
    return response.data;
  } catch (error) {
    console.error('Get services error:', error);
    throw error;
  }
};

// Projects
export const getProjects = async (params = {}) => {
  try {
    const response = await api.get('/projects', { params });
    return response.data;
  } catch (error) {
    console.error('Get projects error:', error);
    throw error;
  }
};

export const getProject = async (id) => {
  try {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  } catch (error) {
    console.error('Get project error:', error);
    throw error;
  }
};

// Blog
export const getBlogPosts = async (params = {}) => {
  try {
    const response = await api.get('/blog', { params });
    return response.data;
  } catch (error) {
    console.error('Get blog posts error:', error);
    throw error;
  }
};

export const getBlogPost = async (slug) => {
  try {
    const response = await api.get(`/blog/${slug}`);
    return response.data;
  } catch (error) {
    console.error('Get blog post error:', error);
    throw error;
  }
};

// Messages
export const submitMessage = async (data) => {
  try {
    const response = await api.post('/messages', data);
    return response.data;
  } catch (error) {
    console.error('Submit message error:', error);
    throw error;
  }
};

// Visitor tracking
export const trackVisitor = async (data) => {
  try {
    const response = await api.post('/stats/track', data);
    return response.data;
  } catch (error) {
    console.error('Track visitor error:', error);
    throw error;
  }
};

export default api;
