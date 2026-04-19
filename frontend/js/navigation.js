// Navigation System for LCC
const PAGES = {
  HOME: '/home-page.html',
  ADMIN_LOGIN: '/admin/login.html',
  ADMIN_DASHBOARD: '/admin/dashboard.html',
  SOFTWARE: '/frontend/pages/software.html',
  WEB_DESIGN: '/frontend/pages/web-design.html',
  MOBILE: '/frontend/pages/mobile.html',
  MARKETING: '/frontend/pages/marketing.html',
  CLOUD: '/frontend/pages/cloud.html',
  TEMPLATES: '/frontend/pages/templates.html'
};

// Navigation helper
function navigate(page) {
  window.location.href = page;
}

// Get current page
function getCurrentPage() {
  return window.location.pathname;
}

// Check if user is logged in
function isLoggedIn() {
  return !!localStorage.getItem('lcc_token');
}

// Redirect to login if not authenticated
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = PAGES.ADMIN_LOGIN;
  }
}

// Redirect to home if already logged in
function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = PAGES.ADMIN_DASHBOARD;
  }
}
