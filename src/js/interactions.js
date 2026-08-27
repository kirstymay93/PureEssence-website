/**
 * PureEssence – Interactive Behaviours
 * Navigation, gallery lightbox, form validation, scroll reveals, FAB
 */

import { galleryItems, galleryCategories } from '../data/config.js';

// ─── Navigation ────────────────────────────────────────────────────────────────
export function initNav() {
  const navbar   = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburgerBtn');
  const drawer   = document.getElementById('navDrawer');
  const overlay  = document.getElementById('navOverlay');
  const allLinks = document.querySelectorAll('.nav-drawer a, .nav-links a');

  // Sticky class on scroll
  const onScroll = () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Open / close mobile drawer
  const openDrawer = () => {
    drawer.classList.add('open');
    overlay.classList.add('active');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const closeDrawer = () => {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () =>
    drawer.classList.contains('open') ? closeDrawer() : openDrawer()
  );
  overlay.addEventListener('click', closeDrawer);

  // Close on link click
  allLinks.forEach(link => link.addEventListener('click', closeDrawer));

  // Close on Escape
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  // Active section highlight
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const highlightActiveLink = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', highlightActiveLink, { passive: true });
  highlightActiveLink();
}

// ─── Hero background ───────────────────────────────────────────────────────────
export function initHero() {
  const bg = document.getElementById('heroBg');
  if (bg) {
    // Trigger the zoom-out animation once
    requestAnimationFrame(() => bg.classList.add('loaded'));
  }
}

// ─── Gallery ───────────────────────────────────────────────────────────────────
export function initGallery() {
  const grid    = document.getElementById('galleryGrid');
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const lightbox   = document.getElementById('lightbox');
  const lbImg      = document.getElementById('lightboxImg');
  const lbCaption  = document.getElementById('lightboxCaption');
  const lbClose    = document.getElementById('lightboxClose');
  const lbPrev     = document.getElementById('lightboxPrev');
  const lbNext     = document.getElementById('lightboxNext');

  if (!grid) return;

  // ── Filtering ──
  let currentCategory = 'All';
  const items = Array.from(grid.querySelectorAll('.gallery-item'));

  const filterGallery = category => {
    currentCategory = category;
    filterBtns.forEach(btn => {
      const active = btn.dataset.category === category;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    items.forEach(item => {
      const show = category === 'All' || item.dataset.category === category;
      item.style.display = show ? '' : 'none';
    });
  };

  filterBtns.forEach(btn =>
    btn.addEventListener('click', () => filterGallery(btn.dataset.category))
  );

  // ── Lightbox ──
  let activeItems = [];
  let currentIdx  = 0;

  const getActiveItems = () =>
    items.filter(i => i.style.display !== 'none');

  const openLightbox = item => {
    activeItems = getActiveItems();
    currentIdx  = activeItems.indexOf(item);
    showLightboxItem(currentIdx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  const showLightboxItem = idx => {
    const el = activeItems[idx];
    if (!el) return;
    lbImg.src  = el.dataset.src;
    lbImg.alt  = el.dataset.alt;
    lbCaption.textContent = el.dataset.alt;
    currentIdx = idx;
    lbPrev.style.visibility = idx === 0 ? 'hidden' : 'visible';
    lbNext.style.visibility = idx === activeItems.length - 1 ? 'hidden' : 'visible';
  };

  items.forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(item); } });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  lbPrev.addEventListener('click', e => { e.stopPropagation(); showLightboxItem(currentIdx - 1); });
  lbNext.addEventListener('click', e => { e.stopPropagation(); showLightboxItem(currentIdx + 1); });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  showLightboxItem(currentIdx - 1);
    if (e.key === 'ArrowRight') showLightboxItem(currentIdx + 1);
  });
}

// ─── Form Validation ───────────────────────────────────────────────────────────
export function initForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  const successEl = document.getElementById('formSuccess');

  const rules = {
    name:    { el: () => document.getElementById('inputName'),    validate: v => v.trim().length >= 2,    errId: 'err-name',    fieldId: 'field-name' },
    phone:   { el: () => document.getElementById('inputPhone'),   validate: v => /^[\d\s\+\(\)\-]{6,}$/.test(v.trim()), errId: 'err-phone',   fieldId: 'field-phone' },
    email:   { el: () => document.getElementById('inputEmail'),   validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), errId: 'err-email', fieldId: 'field-email' },
    service: { el: () => document.getElementById('inputService'), validate: v => v !== '',                errId: 'err-service', fieldId: 'field-service' },
  };

  const setFieldState = (rule, valid) => {
    const field = document.getElementById(rule.fieldId);
    const input = rule.el();
    if (!field || !input) return;
    if (valid) {
      field.classList.remove('has-error');
      input.classList.remove('invalid');
    } else {
      field.classList.add('has-error');
      input.classList.add('invalid');
    }
  };

  // Live validation on blur
  Object.values(rules).forEach(rule => {
    const el = rule.el();
    if (el) el.addEventListener('blur', () => setFieldState(rule, rule.validate(el.value)));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let isValid = true;

    Object.values(rules).forEach(rule => {
      const el = rule.el();
      if (!el) return;
      const valid = rule.validate(el.value);
      setFieldState(rule, valid);
      if (!valid) isValid = false;
    });

    if (!isValid) {
      // Scroll first error into view
      const firstErr = form.querySelector('.has-error');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Collect form data (hook up to backend / email service here)
    const data = {
      name:           document.getElementById('inputName').value.trim(),
      phone:          document.getElementById('inputPhone').value.trim(),
      email:          document.getElementById('inputEmail').value.trim(),
      service:        document.getElementById('inputService').value,
      preferred_date: document.getElementById('inputDate').value,
      preferred_time: document.getElementById('inputTime').value,
      message:        document.getElementById('inputMessage').value.trim(),
    };

    // TODO: Connect to your chosen form service before going live.
    // Options: Formspree, EmailJS, Netlify Forms, or a custom API endpoint.
    // Example (Formspree):
    //   await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //     body: JSON.stringify(data),
    //   });
    void data; // remove this line once the form service is connected

    // Show success state
    form.querySelectorAll('.form-grid, button[type="submit"], .form-notice').forEach(el => {
      el.style.display = 'none';
    });
    successEl.classList.add('visible');
    successEl.focus();
  });
}

// ─── Scroll Reveal ─────────────────────────────────────────────────────────────
export function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  els.forEach(el => observer.observe(el));
}

// ─── Floating Action Button ────────────────────────────────────────────────────
export function initFAB() {
  const fab = document.querySelector('.fab');
  if (!fab) return;
  const heroSection = document.getElementById('home');
  const onScroll = () => {
    const heroBottom = heroSection ? heroSection.offsetTop + heroSection.offsetHeight : 400;
    fab.classList.toggle('visible', window.scrollY > heroBottom - 100);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ─── Smooth anchor scroll ─────────────────────────────────────────────────────
export function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '72', 10
      );
      window.scrollTo({ top: target.offsetTop - navHeight, behavior: 'smooth' });
    });
  });
}
