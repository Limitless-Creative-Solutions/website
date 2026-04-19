/**
 * LCC Digital Marketing Page Script
 * Handles: loader, mobile menu, language toggle, smooth scroll, form interactions
 */

/* ── Loader ── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => { loader.style.display = 'none'; }, 800);
  }, 1600);
});

/* ── Mobile Menu ── */
function toggleMobileMenu() {
  const collapse = document.getElementById('navbarNav');
  if (collapse) collapse.classList.toggle('open');
}

/* ── Language Toggle ── */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.language-toggle').forEach(toggle => {
    toggle.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        // Reset buttons in this toggle group
        toggle.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const lang = btn.dataset.lang;
        // Find nearest section wrapper
        const section = btn.closest('section') || document.body;

        // Toggle content visibility for "about" section
        const enEl = section.querySelector('#english-content');
        const siEl = section.querySelector('#sinhala-content');
        if (enEl && siEl) {
          enEl.style.display = lang === 'english' ? 'block' : 'none';
          siEl.style.display = lang === 'sinhala' ? 'block' : 'none';
        }

        // Toggle SEO content
        const seoEn = section.querySelector('#seo-english-content');
        const seoSi = section.querySelector('#seo-sinhala-content');
        if (seoEn && seoSi) {
          seoEn.style.display = lang === 'english' ? 'block' : 'none';
          seoSi.style.display = lang === 'sinhala' ? 'block' : 'none';
        }
      });
    });
  });

  /* ── Package CTA buttons ── */
  document.querySelectorAll('.btn-package').forEach(btn => {
    btn.addEventListener('click', () => {
      const pkgName = btn.closest('.package-card')?.querySelector('.package-name')?.textContent || 'Package';
      const pkgPrice = btn.closest('.package-card')?.querySelector('.package-price')?.textContent?.replace(/\s+/g, ' ').trim() || '';
      const msg = encodeURIComponent(`Hi LCC! I'm interested in your ${pkgName} plan (${pkgPrice}/month). Please send me more details.`);
      window.open(`https://wa.me/94753472687?text=${msg}`, '_blank');
    });
  });

  /* ── Contact buttons ── */
  const phoneBtn = document.getElementById('phone-btn');
  const waBtn = document.getElementById('whatsapp-btn');
  const emailBtn = document.getElementById('email-btn');

  if (phoneBtn) phoneBtn.addEventListener('click', () => window.location.href = 'tel:+94753472687');
  if (waBtn) waBtn.addEventListener('click', () => window.open('https://wa.me/94753472687', '_blank'));
  if (emailBtn) emailBtn.addEventListener('click', () => window.location.href = 'mailto:lcc.official.club@gmail.com');

  /* ── "Get Started Today" CTA ── */
  document.querySelectorAll('.btn-primary').forEach(btn => {
    if (btn.textContent.includes('Get Started')) {
      btn.addEventListener('click', () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      });
    }
  });

  /* ── Scroll animations ── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.service-card, .package-card, .glass-card, .benefit-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

/* ── Smooth scroll for nav links ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu
      const nav = document.getElementById('navbarNav');
      if (nav) nav.classList.remove('open');
    }
  });
});

console.log('%c🚀 LCC Digital Marketing page loaded', 'color:#3B82F6;font-weight:bold;font-size:14px;');
