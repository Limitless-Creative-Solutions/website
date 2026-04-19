// Check authentication
if (!getToken()) {
  window.location.href = './login.html';
}

// Initialize admin panel
document.addEventListener('DOMContentLoaded', async () => {
  await loadUserInfo();
  await loadDashboard();
});

// Load user info
async function loadUserInfo() {
  try {
    const response = await authAPI.getMe();
    if (response.success) {
      document.getElementById('userEmail').textContent = response.user.email;
    }
  } catch (error) {
    console.error('Failed to load user info:', error);
    authAPI.logout();
  }
}

// Show section
function showSection(section) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(el => el.classList.add('hidden'));
  
  // Remove active class from all nav items
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  
  // Show selected section
  document.getElementById(`${section}-section`).classList.remove('hidden');
  
  // Add active class to clicked nav item
  event.target.closest('.nav-item').classList.add('active');
  
  // Load section data
  switch(section) {
    case 'dashboard':
      loadDashboard();
      break;
    case 'services':
      loadServices();
      break;
    case 'projects':
      loadProjects();
      break;
    case 'templates':
      loadTemplates();
      break;
    case 'reviews':
      loadReviews();
      break;
    case 'offers':
      loadOffers();
      break;
    case 'contacts':
      loadContacts();
      break;
    case 'visitors':
      loadVisitors();
      break;
    case 'settings':
      loadSettings();
      break;
  }
}

// Toggle sidebar (mobile)
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('mobile-open');
}

// Logout
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    authAPI.logout();
  }
}

// Load Dashboard
async function loadDashboard() {
  try {
    // Load stats
    const [visitors, projects, contacts, reviews] = await Promise.all([
      visitorsAPI.getStats('7d'),
      projectsAPI.getAll(),
      contactsAPI.getStats(),
      reviewsAPI.getAll()
    ]);

    document.getElementById('stat-visitors').textContent = visitors.data.totalVisitors;
    document.getElementById('stat-projects').textContent = projects.count;
    document.getElementById('stat-messages').textContent = contacts.data.new;
    document.getElementById('stat-reviews').textContent = reviews.count;

    // Load recent activity
    const contactsData = await contactsAPI.getAll();
    const recentActivity = document.getElementById('recent-activity');
    
    if (contactsData.data.length > 0) {
      recentActivity.innerHTML = contactsData.data.slice(0, 5).map(contact => `
        <div class="flex items-center justify-between py-3 border-b border-white/10">
          <div>
            <p class="font-semibold">${contact.name}</p>
            <p class="text-sm text-gray-400">${contact.email}</p>
          </div>
          <span class="badge badge-${contact.status === 'new' ? 'warning' : 'info'}">${contact.status}</span>
        </div>
      `).join('');
    } else {
      recentActivity.innerHTML = '<p class="text-gray-400">No recent activity</p>';
    }
  } catch (error) {
    console.error('Failed to load dashboard:', error);
    showToast('Failed to load dashboard data', 'error');
  }
}

// Load Services
async function loadServices() {
  try {
    const response = await servicesAPI.getAll();
    const tbody = document.getElementById('services-table');
    
    if (response.data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-gray-400">No services found</td></tr>';
      return;
    }

    tbody.innerHTML = response.data.map(service => `
      <tr>
        <td><span class="text-2xl">${service.icon}</span></td>
        <td>${service.title}</td>
        <td><span class="badge badge-info">${service.category}</span></td>
        <td><span class="badge badge-${service.isVisible ? 'success' : 'danger'}">${service.isVisible ? 'Yes' : 'No'}</span></td>
        <td>
          <button class="btn-secondary text-sm px-3 py-1" onclick="editService('${service._id}')">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn-danger text-sm px-3 py-1 ml-2" onclick="deleteService('${service._id}')">
            <i class="fas fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Failed to load services:', error);
    showToast('Failed to load services', 'error');
  }
}

// Load Projects
async function loadProjects() {
  try {
    const response = await projectsAPI.getAll();
    const tbody = document.getElementById('projects-table');
    
    if (response.data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-gray-400">No projects found</td></tr>';
      return;
    }

    tbody.innerHTML = response.data.map(project => `
      <tr>
        <td>${project.title}</td>
        <td><span class="badge badge-info">${project.category}</span></td>
        <td>${project.client || 'N/A'}</td>
        <td><span class="badge badge-${project.isVisible ? 'success' : 'danger'}">${project.isVisible ? 'Visible' : 'Hidden'}</span></td>
        <td>
          <button class="btn-secondary text-sm px-3 py-1" onclick="editProject('${project._id}')">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn-danger text-sm px-3 py-1 ml-2" onclick="deleteProject('${project._id}')">
            <i class="fas fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Failed to load projects:', error);
    showToast('Failed to load projects', 'error');
  }
}

// Load Templates
async function loadTemplates() {
  try {
    const response = await templatesAPI.getAll();
    const tbody = document.getElementById('templates-table');
    
    if (response.data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-gray-400">No templates found</td></tr>';
      return;
    }

    tbody.innerHTML = response.data.map(template => `
      <tr>
        <td>${template.name}</td>
        <td><span class="badge badge-info">${template.category}</span></td>
        <td>$${template.price}</td>
        <td>${template.downloads}</td>
        <td>
          <button class="btn-secondary text-sm px-3 py-1" onclick="editTemplate('${template._id}')">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn-danger text-sm px-3 py-1 ml-2" onclick="deleteTemplate('${template._id}')">
            <i class="fas fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Failed to load templates:', error);
    showToast('Failed to load templates', 'error');
  }
}

// Load Reviews
async function loadReviews() {
  try {
    const response = await reviewsAPI.getAll();
    const tbody = document.getElementById('reviews-table');
    
    if (response.data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-gray-400">No reviews found</td></tr>';
      return;
    }

    tbody.innerHTML = response.data.map(review => `
      <tr>
        <td>${review.clientName}</td>
        <td>${'⭐'.repeat(review.rating)}</td>
        <td>${review.review.substring(0, 50)}...</td>
        <td><span class="badge badge-${review.isVisible ? 'success' : 'danger'}">${review.isVisible ? 'Yes' : 'No'}</span></td>
        <td>
          <button class="btn-secondary text-sm px-3 py-1" onclick="editReview('${review._id}')">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn-danger text-sm px-3 py-1 ml-2" onclick="deleteReview('${review._id}')">
            <i class="fas fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Failed to load reviews:', error);
    showToast('Failed to load reviews', 'error');
  }
}

// Load Offers
async function loadOffers() {
  try {
    const response = await offersAPI.getAll();
    const tbody = document.getElementById('offers-table');
    
    if (response.data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-gray-400">No offers found</td></tr>';
      return;
    }

    tbody.innerHTML = response.data.map(offer => `
      <tr>
        <td>${offer.title}</td>
        <td>${offer.discount}%</td>
        <td>${offer.validUntil ? new Date(offer.validUntil).toLocaleDateString() : 'No expiry'}</td>
        <td><span class="badge badge-${offer.isActive ? 'success' : 'danger'}">${offer.isActive ? 'Active' : 'Inactive'}</span></td>
        <td>
          <button class="btn-secondary text-sm px-3 py-1" onclick="editOffer('${offer._id}')">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn-danger text-sm px-3 py-1 ml-2" onclick="deleteOffer('${offer._id}')">
            <i class="fas fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Failed to load offers:', error);
    showToast('Failed to load offers', 'error');
  }
}

// Load Contacts
async function loadContacts() {
  try {
    const response = await contactsAPI.getAll();
    const tbody = document.getElementById('contacts-table');
    
    if (response.data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center text-gray-400">No messages found</td></tr>';
      return;
    }

    tbody.innerHTML = response.data.map(contact => `
      <tr>
        <td>${contact.name}</td>
        <td>${contact.email}</td>
        <td>${contact.message.substring(0, 50)}...</td>
        <td><span class="badge badge-${contact.status === 'new' ? 'warning' : 'info'}">${contact.status}</span></td>
        <td>${new Date(contact.createdAt).toLocaleDateString()}</td>
        <td>
          <button class="btn-secondary text-sm px-3 py-1" onclick="viewContact('${contact._id}')">
            <i class="fas fa-eye"></i>
          </button>
          <button class="btn-danger text-sm px-3 py-1 ml-2" onclick="deleteContact('${contact._id}')">
            <i class="fas fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Failed to load contacts:', error);
    showToast('Failed to load contacts', 'error');
  }
}

// Load Visitors
async function loadVisitors() {
  try {
    const [stats24h, stats7d, stats30d] = await Promise.all([
      visitorsAPI.getStats('24h'),
      visitorsAPI.getStats('7d'),
      visitorsAPI.getStats('30d')
    ]);

    document.getElementById('visitors-24h').textContent = stats24h.data.totalVisitors;
    document.getElementById('visitors-7d').textContent = stats7d.data.totalVisitors;
    document.getElementById('visitors-30d').textContent = stats30d.data.totalVisitors;

    const topPages = document.getElementById('top-pages');
    if (stats7d.data.topPages.length > 0) {
      topPages.innerHTML = stats7d.data.topPages.map(page => `
        <div class="flex items-center justify-between py-3 border-b border-white/10">
          <span>${page._id}</span>
          <span class="badge badge-info">${page.count} visits</span>
        </div>
      `).join('');
    } else {
      topPages.innerHTML = '<p class="text-gray-400">No data available</p>';
    }
  } catch (error) {
    console.error('Failed to load visitors:', error);
    showToast('Failed to load analytics', 'error');
  }
}

// Load Settings
async function loadSettings() {
  try {
    const response = await settingsAPI.getAll();
    
    if (response.data.primaryColor) {
      document.getElementById('primary-color').value = response.data.primaryColor;
    }
    if (response.data.secondaryColor) {
      document.getElementById('secondary-color').value = response.data.secondaryColor;
    }
    if (response.data.heroTitle) {
      document.getElementById('hero-title').value = response.data.heroTitle;
    }
    if (response.data.heroSubtitle) {
      document.getElementById('hero-subtitle').value = response.data.heroSubtitle;
    }
  } catch (error) {
    console.error('Failed to load settings:', error);
  }
}

// Save Theme Settings
async function saveThemeSettings() {
  try {
    const primaryColor = document.getElementById('primary-color').value;
    const secondaryColor = document.getElementById('secondary-color').value;

    await settingsAPI.bulkUpdate({
      primaryColor,
      secondaryColor
    });

    showToast('Theme settings saved successfully', 'success');
  } catch (error) {
    console.error('Failed to save theme settings:', error);
    showToast('Failed to save theme settings', 'error');
  }
}

// Save Homepage Settings
async function saveHomepageSettings() {
  try {
    const heroTitle = document.getElementById('hero-title').value;
    const heroSubtitle = document.getElementById('hero-subtitle').value;

    await settingsAPI.bulkUpdate({
      heroTitle,
      heroSubtitle
    });

    showToast('Homepage settings saved successfully', 'success');
  } catch (error) {
    console.error('Failed to save homepage settings:', error);
    showToast('Failed to save homepage settings', 'error');
  }
}

// Toast notification
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `fixed top-4 right-4 px-6 py-4 rounded-lg shadow-lg z-50 ${
    type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500'
  }`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Modal functions (simplified - full implementation would be more complex)
function openServiceModal() {
  showToast('Service modal - Implementation in progress', 'info');
}

function openProjectModal() {
  showToast('Project modal - Implementation in progress', 'info');
}

function openTemplateModal() {
  showToast('Template modal - Implementation in progress', 'info');
}

function openReviewModal() {
  showToast('Review modal - Implementation in progress', 'info');
}

function openOfferModal() {
  showToast('Offer modal - Implementation in progress', 'info');
}

// Delete functions
async function deleteService(id) {
  if (confirm('Are you sure you want to delete this service?')) {
    try {
      await servicesAPI.delete(id);
      showToast('Service deleted successfully', 'success');
      loadServices();
    } catch (error) {
      showToast('Failed to delete service', 'error');
    }
  }
}

async function deleteProject(id) {
  if (confirm('Are you sure you want to delete this project?')) {
    try {
      await projectsAPI.delete(id);
      showToast('Project deleted successfully', 'success');
      loadProjects();
    } catch (error) {
      showToast('Failed to delete project', 'error');
    }
  }
}

async function deleteTemplate(id) {
  if (confirm('Are you sure you want to delete this template?')) {
    try {
      await templatesAPI.delete(id);
      showToast('Template deleted successfully', 'success');
      loadTemplates();
    } catch (error) {
      showToast('Failed to delete template', 'error');
    }
  }
}

async function deleteReview(id) {
  if (confirm('Are you sure you want to delete this review?')) {
    try {
      await reviewsAPI.delete(id);
      showToast('Review deleted successfully', 'success');
      loadReviews();
    } catch (error) {
      showToast('Failed to delete review', 'error');
    }
  }
}

async function deleteOffer(id) {
  if (confirm('Are you sure you want to delete this offer?')) {
    try {
      await offersAPI.delete(id);
      showToast('Offer deleted successfully', 'success');
      loadOffers();
    } catch (error) {
      showToast('Failed to delete offer', 'error');
    }
  }
}

async function deleteContact(id) {
  if (confirm('Are you sure you want to delete this message?')) {
    try {
      await contactsAPI.delete(id);
      showToast('Message deleted successfully', 'success');
      loadContacts();
    } catch (error) {
      showToast('Failed to delete message', 'error');
    }
  }
}
