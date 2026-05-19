/* ============================================================
   Scrum Master Prep — Core JavaScript
   ============================================================ */

// --- Mobile Nav Toggle ---
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.navbar nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }
}

// --- Smooth Scroll for Anchor Links ---
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// --- Collapsible Sections ---
function initCollapsibles() {
  document.querySelectorAll('.collapsible-header').forEach(header => {
    header.addEventListener('click', () => {
      header.classList.toggle('open');
      const body = header.nextElementSibling;
      if (body && body.classList.contains('collapsible-body')) {
        body.style.display = body.style.display === 'none' || body.style.display === '' ? 'block' : 'none';
      }
    });
  });
}

// --- Q&A Accordion ---
function initQA() {
  document.querySelectorAll('.qa-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.qa-item');
      const wasOpen = item.classList.contains('open');
      // Optionally close all others in same list
      // item.closest('.qa-list').querySelectorAll('.qa-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
      else item.classList.remove('open');
    });
  });
}

// --- Back to Top Button ---
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --- Active Nav Highlight ---
function initActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || href === './' + currentPage ||
        (currentPage === '' && href === 'index.html') ||
        (href.includes('/') && href.split('/').pop() === currentPage)) {
      a.classList.add('active');
    }
  });
}

// --- Init Everything on DOM Ready ---
document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  initSmoothScroll();
  initCollapsibles();
  initQA();
  initBackToTop();
  initActiveNav();
});
