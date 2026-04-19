/**
 * LCC Shared Utilities
 * Used across all LCC pages for consistent UX
 */

window.LCC = window.LCC || {};

/* ── Toast Notifications ────────────────────────────── */
LCC.Toast = {
  _show(msg, type) {
    // Remove existing toasts
    document.querySelectorAll('.lcc-toast').forEach(t => t.remove());

    const colors = {
      success: { bg: 'rgba(16,185,129,0.95)', icon: '✅' },
      error:   { bg: 'rgba(239,68,68,0.95)',   icon: '❌' },
      info:    { bg: 'rgba(59,130,246,0.95)',   icon: 'ℹ️' },
      warn:    { bg: 'rgba(245,158,11,0.95)',   icon: '⚠️' },
    };
    const { bg, icon } = colors[type] || colors.info;

    const el = document.createElement('div');
    el.className = 'lcc-toast';
    el.style.cssText = `
      position:fixed; bottom:2rem; right:2rem; z-index:999999;
      background:${bg}; color:#fff; padding:1rem 1.5rem;
      border-radius:16px; font-size:0.95rem; font-weight:500;
      box-shadow:0 20px 60px rgba(0,0,0,0.4);
      backdrop-filter:blur(12px);
      border:1px solid rgba(255,255,255,0.2);
      display:flex; align-items:center; gap:0.75rem;
      animation:toastIn 0.35s cubic-bezier(0.34,1.56,0.64,1);
      max-width:360px;
    `;
    el.innerHTML = `<span style="font-size:1.25rem">${icon}</span><span>${msg}</span>`;

    if (!document.getElementById('lcc-toast-style')) {
      const s = document.createElement('style');
      s.id = 'lcc-toast-style';
      s.textContent = `
        @keyframes toastIn { from { opacity:0; transform:translateY(20px) scale(0.9); } to { opacity:1; transform:none; } }
        @keyframes toastOut { to { opacity:0; transform:translateY(20px) scale(0.9); } }
      `;
      document.head.appendChild(s);
    }

    document.body.appendChild(el);
    setTimeout(() => {
      el.style.animation = 'toastOut 0.3s ease forwards';
      setTimeout(() => el.remove(), 300);
    }, 3500);
  },
  success(msg) { this._show(msg, 'success'); },
  error(msg)   { this._show(msg, 'error');   },
  info(msg)    { this._show(msg, 'info');     },
  warn(msg)    { this._show(msg, 'warn');     },
};

/* ── Validation ─────────────────────────────────────── */
LCC.Validation = {
  email(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  },
  phone(val) {
    return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(val.trim());
  },
  required(val) {
    return val && val.trim().length > 0;
  },
};

/* ── Loading State ──────────────────────────────────── */
LCC.Utils = {
  setLoading(btn, loading) {
    if (!btn) return;
    if (loading) {
      btn._origText = btn.innerHTML;
      btn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:0.5rem"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation:spin 0.8s linear infinite"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>Sending...</span>';
      btn.disabled = true;
      if (!document.getElementById('spin-style')) {
        const s = document.createElement('style');
        s.id = 'spin-style';
        s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
        document.head.appendChild(s);
      }
    } else {
      btn.innerHTML = btn._origText || 'SEND MESSAGE';
      btn.disabled = false;
    }
  },
};

/* ── API Client ─────────────────────────────────────── */
LCC.api = {
  baseURL: 'http://localhost:5000/api',

  async _request(method, path, body) {
    try {
      const res = await fetch(this.baseURL + path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      return await res.json();
    } catch {
      // Backend offline — simulate success for demo
      return {
        success: true,
        message: '✅ Message received! We\'ll reach you within 24 hours via WhatsApp or email.',
      };
    }
  },

  contact(data) {
    return this._request('POST', '/contact', data);
  },
};

/* ── Smooth Scroll Helper ───────────────────────────── */
LCC.scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

console.log('%c🚀 LCC Utils loaded', 'color:#3B82F6;font-weight:bold');
