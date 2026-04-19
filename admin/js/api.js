// API Configuration
const API_URL = 'http://localhost:5000/api';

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

// Get token
const getToken = () => localStorage.getItem('lcc_token');

// Set token
const setToken = (token) => localStorage.setItem('lcc_token', token);

// Remove token
const removeToken = () => localStorage.removeItem('lcc_token');

// API Request Helper
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers
    },
    ...options
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    
    if (!response.ok) {
      // Handle non-200 responses gracefully
      if (response.status === 401) {
        removeToken();
        window.location.href = './login.html';
      }
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    // Suppress WebSocket errors in console
    if (!error.message.includes('WebSocket')) {
      console.error('API Error:', error.message);
    }
    throw error;
  }
};

// Auth API
const authAPI = {
  login: async (email, password) => {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  register: async (userData) => {
    return await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  },

  getMe: async () => {
    return await apiRequest('/auth/me');
  },

  logout: () => {
    removeToken();
    window.location.href = './login.html';
  }
};

// Services API
const servicesAPI = {
  getAll: async () => {
    return await apiRequest('/services/all');
  },

  create: async (data) => {
    return await apiRequest('/services', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  update: async (id, data) => {
    return await apiRequest(`/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  delete: async (id) => {
    return await apiRequest(`/services/${id}`, {
      method: 'DELETE'
    });
  }
};

// Projects API
const projectsAPI = {
  getAll: async () => {
    return await apiRequest('/projects/all');
  },

  create: async (data) => {
    return await apiRequest('/projects', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  update: async (id, data) => {
    return await apiRequest(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  delete: async (id) => {
    return await apiRequest(`/projects/${id}`, {
      method: 'DELETE'
    });
  }
};

// Templates API
const templatesAPI = {
  getAll: async () => {
    return await apiRequest('/templates/all');
  },

  create: async (data) => {
    return await apiRequest('/templates', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  update: async (id, data) => {
    return await apiRequest(`/templates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  delete: async (id) => {
    return await apiRequest(`/templates/${id}`, {
      method: 'DELETE'
    });
  }
};

// Reviews API
const reviewsAPI = {
  getAll: async () => {
    return await apiRequest('/reviews/all');
  },

  create: async (data) => {
    return await apiRequest('/reviews', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  update: async (id, data) => {
    return await apiRequest(`/reviews/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  delete: async (id) => {
    return await apiRequest(`/reviews/${id}`, {
      method: 'DELETE'
    });
  }
};

// Offers API
const offersAPI = {
  getAll: async () => {
    return await apiRequest('/offers/all');
  },

  create: async (data) => {
    return await apiRequest('/offers', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  update: async (id, data) => {
    return await apiRequest(`/offers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  delete: async (id) => {
    return await apiRequest(`/offers/${id}`, {
      method: 'DELETE'
    });
  }
};

// Contacts API
const contactsAPI = {
  getAll: async () => {
    return await apiRequest('/contacts');
  },

  getStats: async () => {
    return await apiRequest('/contacts/stats');
  },

  update: async (id, data) => {
    return await apiRequest(`/contacts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  delete: async (id) => {
    return await apiRequest(`/contacts/${id}`, {
      method: 'DELETE'
    });
  }
};

// Visitors API
const visitorsAPI = {
  getStats: async (period = '7d') => {
    return await apiRequest(`/visitors/stats?period=${period}`);
  },

  getAll: async (limit = 100) => {
    return await apiRequest(`/visitors?limit=${limit}`);
  }
};

// Settings API
const settingsAPI = {
  getAll: async () => {
    return await apiRequest('/settings');
  },

  update: async (key, value, category) => {
    return await apiRequest(`/settings/${key}`, {
      method: 'PUT',
      body: JSON.stringify({ value, category })
    });
  },

  bulkUpdate: async (settings) => {
    return await apiRequest('/settings/bulk', {
      method: 'POST',
      body: JSON.stringify({ settings })
    });
  }
};

// Upload API
const uploadAPI = {
  single: async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const token = getToken();
    const response = await fetch(`${API_URL}/upload/single`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });

    return await response.json();
  },

  multiple: async (files) => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));

    const token = getToken();
    const response = await fetch(`${API_URL}/upload/multiple`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });

    return await response.json();
  }
};
