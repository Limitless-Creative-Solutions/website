// Frontend API Client for LCC Website
const API_BASE_URL = 'http://localhost:5000/api'; // Change this to your production API URL

// Initialize API client
let lccAPI = null;

// Suppress WebSocket errors in console
window.addEventListener('error', (event) => {
  if (event.message && event.message.includes('WebSocket')) {
    event.preventDefault();
  }
});

// Suppress unhandled promise rejections for WebSocket
window.addEventListener('unhandledrejection', (event) => {
  if (event.reason && event.reason.message && event.reason.message.includes('WebSocket')) {
    event.preventDefault();
  }
});

class LCCAPIClient {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.isAvailable = false;
    this.checkAvailability();
  }

  async checkAvailability() {
    try {
      const response = await fetch(`${this.baseURL.replace('/api', '')}/api/health`, {
        method: 'GET',
        timeout: 5000
      });
      this.isAvailable = response.ok;
    } catch (error) {
      this.isAvailable = false;
      console.warn('Backend API not available. Running in offline mode.');
    }
  }

  async request(endpoint, options = {}) {
    if (!this.isAvailable) {
      console.warn(`API request to ${endpoint} skipped - backend not available`);
      return { success: false, message: 'Backend API not available', offline: true };
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        ...options
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error:', error);
      return { success: false, message: error.message, offline: true };
    }
  }

  // Services
  async getServices() {
    return await this.request('/services');
  }

  // Projects
  async getProjects(category = null) {
    const query = category ? `?category=${category}` : '';
    return await this.request(`/projects${query}`);
  }

  // Templates
  async getTemplates(category = null) {
    const query = category ? `?category=${category}` : '';
    return await this.request(`/templates${query}`);
  }

  // Reviews
  async getReviews() {
    return await this.request('/reviews');
  }

  // Offers
  async getOffers() {
    return await this.request('/offers');
  }

  // Contact
  async submitContact(data) {
    return await this.request('/contacts', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // Visitor tracking
  async trackVisitor(data) {
    return await this.request('/visitors/track', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // Settings
  async getSettings(category = null) {
    const query = category ? `?category=${category}` : '';
    return await this.request(`/settings${query}`);
  }
}

// Create global instance
const lccAPI = new LCCAPIClient();

// Track page visit on load
window.addEventListener('load', () => {
  // Only track if API is available
  if (lccAPI.isAvailable) {
    lccAPI.trackVisitor({
      page: window.location.pathname,
      referrer: document.referrer,
      device: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
      browser: navigator.userAgent
    }).catch(error => {
      console.warn('Visitor tracking failed:', error);
    });
  }
});
