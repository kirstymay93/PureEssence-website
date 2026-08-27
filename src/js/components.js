/**
 * PureEssence – Component Builders
 * Renders dynamic HTML from the config data
 */

import { business, serviceCategories, galleryCategories, galleryItems, testimonials, navLinks } from '../data/config.js';

// ─── Navigation ───────────────────────────────────────────────────────────────
export function buildNav() {
  const linkItems = navLinks.map(l =>
    `<a href="${l.href}">${l.label}</a>`
  ).join('');

  return `
    <nav id="navbar" role="navigation" aria-label="Main navigation">
      <div class="nav-inner">
        <a href="#home" class="nav-brand" aria-label="${business.name} – Home">
          <span class="nav-brand-name">${business.name.toUpperCase()}</span>
          <span class="nav-brand-sub">${business.subtitle}</span>
        </a>
        <div class="nav-links" role="list">
          ${navLinks.map(l => `<a href="${l.href}" role="listitem">${l.label}</a>`).join('')}
        </div>
        <a href="#contact" class="btn btn-gold nav-book" aria-label="Book an appointment">Book Now</a>
        <button class="nav-hamburger" id="hamburgerBtn" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
    <div class="nav-overlay" id="navOverlay" aria-hidden="true"></div>
    <div class="nav-drawer" id="navDrawer" aria-label="Mobile navigation">
      <div class="nav-links">
        ${navLinks.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
      </div>
      <a href="#contact" class="btn btn-gold">Book an Appointment</a>
    </div>
  `;
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
export function buildHero() {
  return `
    <section id="home" aria-label="Hero">
      <div class="hero-bg" id="heroBg" role="img" aria-label="Beauty studio atmosphere"></div>
      <div class="hero-overlay" aria-hidden="true"></div>
      <div class="hero-content">
        <p class="hero-eyebrow">Welcome to</p>
        <h1 class="hero-title">
          <span class="hero-title-name">${business.name.toUpperCase()}</span>
          <span class="hero-title-sub">${business.subtitle}</span>
        </h1>
        <p class="hero-tagline">${business.tagline}</p>
        <p class="hero-body">${business.heroSupporting}</p>
        <div class="hero-actions">
          <a href="#contact" class="btn btn-gold">Book an Appointment</a>
          <a href="#services" class="btn btn-outline-light">View Services</a>
        </div>
      </div>
      <div class="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <div class="scroll-arrow"></div>
      </div>
    </section>
  `;
}

// ─── Services ─────────────────────────────────────────────────────────────────
export function buildServices() {
  const categories = serviceCategories.map((cat, ci) => {
    const items = cat.services.map(svc => {
      const priceHtml = svc.price
        ? `<span class="service-item-price">$${svc.price}</span>`
        : `<span class="service-item-price coming-soon">Price coming soon</span>`;
      const durationHtml = svc.duration
        ? `<span class="service-item-duration">${svc.duration}</span>`
        : '';
      return `
        <div class="service-item">
          <div class="service-item-top">
            <span class="service-item-name">${svc.name}</span>
            <div class="service-item-meta">
              ${priceHtml}
              ${durationHtml}
            </div>
          </div>
          <p class="service-item-desc">${svc.description}</p>
          <div class="service-item-actions">
            <a href="#contact" class="btn btn-ghost">Book / Enquire</a>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="service-category reveal reveal-delay-${(ci % 4) + 1}">
        <div class="service-category-header">
          <span class="service-category-icon" aria-hidden="true">${cat.icon}</span>
          <h3 class="service-category-title">${cat.title}</h3>
        </div>
        <div class="service-items" role="list" aria-label="${cat.title} services">
          ${items}
        </div>
      </div>
    `;
  }).join('');

  return `
    <section id="services" aria-labelledby="services-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">What We Offer</span>
          <h2 id="services-heading">Our Services</h2>
          <div class="gold-rule" aria-hidden="true"></div>
          <p>From lashes to cosmetic tattooing, every service is tailored to help you look and feel your absolute best.</p>
        </div>
        <div class="services-grid">
          ${categories}
        </div>
      </div>
    </section>
  `;
}

// ─── About ────────────────────────────────────────────────────────────────────
export function buildAbout() {
  const paragraphs = business.aboutText
    .split('\n\n')
    .filter(p => p.trim())
    .map(p => `<p>${p.trim()}</p>`)
    .join('');

  return `
    <section id="about" aria-labelledby="about-heading">
      <div class="container">
        <div class="about-inner">
          <div class="about-images reveal">
            <div class="about-img-wrap">
              <!-- Replace with your own studio or owner photo -->
              <div class="about-placeholder" role="img" aria-label="Owner photo placeholder – replace with your own photo">
                <span class="about-placeholder-icon" aria-hidden="true">🌿</span>
                <span>Owner photo coming soon</span>
                <span style="font-size:0.7rem;opacity:0.7">Replace src in /public/images/</span>
              </div>
            </div>
            <div class="about-img-wrap">
              <!-- Replace with your studio photo -->
              <div class="about-placeholder" role="img" aria-label="Studio photo placeholder – replace with your own photo">
                <span class="about-placeholder-icon" aria-hidden="true">✨</span>
                <span>Studio photo coming soon</span>
                <span style="font-size:0.7rem;opacity:0.7">Replace src in /public/images/</span>
              </div>
            </div>
          </div>
          <div class="about-text">
            <span class="section-label reveal">Our Story</span>
            <h2 id="about-heading" class="reveal reveal-delay-1">A Studio Created For You</h2>
            <div class="reveal reveal-delay-2">
              ${paragraphs}
            </div>
            <div class="about-features reveal reveal-delay-3">
              <span class="about-feature"><span class="about-feature-dot" aria-hidden="true"></span>Home-based studio</span>
              <span class="about-feature"><span class="about-feature-dot" aria-hidden="true"></span>Longford, Tasmania</span>
              <span class="about-feature"><span class="about-feature-dot" aria-hidden="true"></span>Personalised service</span>
              <span class="about-feature"><span class="about-feature-dot" aria-hidden="true"></span>Relaxed environment</span>
            </div>
            <a href="#contact" class="btn btn-primary reveal reveal-delay-4">Book an Appointment</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
export function buildGallery() {
  const filterBtns = galleryCategories.map(cat =>
    `<button class="gallery-filter-btn${cat === 'All' ? ' active' : ''}"
      data-category="${cat}"
      aria-pressed="${cat === 'All' ? 'true' : 'false'}"
    >${cat}</button>`
  ).join('');

  const items = galleryItems.map(item =>
    `<div class="gallery-item reveal" data-category="${item.category}" role="button" tabindex="0"
        data-src="${item.src}" data-alt="${item.alt}" aria-label="View ${item.alt}">
      <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async">
      <div class="gallery-item-overlay" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
        </svg>
      </div>
    </div>`
  ).join('');

  return `
    <section id="gallery" aria-labelledby="gallery-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">Our Work</span>
          <h2 id="gallery-heading">Gallery</h2>
          <div class="gold-rule" aria-hidden="true"></div>
          <p>Browse our work — all gallery images will be replaced with real client photos.</p>
        </div>
        <div class="gallery-filter" role="group" aria-label="Filter gallery by category">
          ${filterBtns}
        </div>
        <div class="gallery-grid" id="galleryGrid" aria-label="Gallery images">
          ${items}
        </div>
      </div>

      <!-- Lightbox -->
      <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
        <button class="lightbox-close" id="lightboxClose" aria-label="Close image viewer">&#x2715;</button>
        <button class="lightbox-prev" id="lightboxPrev" aria-label="Previous image">&#8592;</button>
        <img class="lightbox-img" id="lightboxImg" src="" alt="" loading="lazy">
        <button class="lightbox-next" id="lightboxNext" aria-label="Next image">&#8594;</button>
        <p class="lightbox-caption" id="lightboxCaption"></p>
      </div>
    </section>
  `;
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
export function buildTestimonials() {
  const inner = testimonials.length === 0
    ? `<div class="testimonials-placeholder">
        <p>"Customer reviews coming soon."</p>
       </div>`
    : `<div class="testimonials-grid">
        ${testimonials.map(t => `
          <div class="testimonial-card reveal">
            <div class="testimonial-stars" aria-label="${t.rating} out of 5 stars">
              ${'★'.repeat(t.rating)}${'☆'.repeat(5 - t.rating)}
            </div>
            <p class="testimonial-text">"${t.text}"</p>
            <div class="testimonial-author">${t.name}</div>
            ${t.service ? `<div class="testimonial-service">${t.service}</div>` : ''}
          </div>
        `).join('')}
       </div>`;

  return `
    <section id="testimonials" aria-labelledby="testimonials-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">Kind Words</span>
          <h2 id="testimonials-heading">What Our Clients Say</h2>
          <div class="gold-rule" aria-hidden="true"></div>
        </div>
        ${inner}
      </div>
    </section>
  `;
}

// ─── Contact ──────────────────────────────────────────────────────────────────
export function buildContact() {
  const { contact } = business;

  const phoneMethod = `
    <${contact.phone ? `a href="tel:${contact.phone}"` : 'div'} class="contact-method" ${contact.phone ? '' : 'aria-label="Phone number coming soon"'}>
      <span class="contact-method-icon" aria-hidden="true">📞</span>
      <div class="contact-method-body">
        <div class="contact-method-label">Phone</div>
        <div class="contact-method-value${contact.phone ? '' : ' placeholder'}">${contact.phone || 'Coming soon'}</div>
      </div>
    </${contact.phone ? 'a' : 'div'}>`;

  const emailMethod = `
    <${contact.email ? `a href="mailto:${contact.email}"` : 'div'} class="contact-method" ${contact.email ? '' : 'aria-label="Email address coming soon"'}>
      <span class="contact-method-icon" aria-hidden="true">✉️</span>
      <div class="contact-method-body">
        <div class="contact-method-label">Email</div>
        <div class="contact-method-value${contact.email ? '' : ' placeholder'}">${contact.email || 'Coming soon'}</div>
      </div>
    </${contact.email ? 'a' : 'div'}>`;

  const instaMethod = `
    <${contact.instagram ? `a href="${contact.instagram}" target="_blank" rel="noopener noreferrer"` : 'div'} class="contact-method" ${contact.instagram ? '' : 'aria-label="Instagram coming soon"'}>
      <span class="contact-method-icon" aria-hidden="true">📸</span>
      <div class="contact-method-body">
        <div class="contact-method-label">Instagram</div>
        <div class="contact-method-value${contact.instagram ? '' : ' placeholder'}">${contact.instagram ? '@pureessence' : 'Coming soon'}</div>
      </div>
    </${contact.instagram ? 'a' : 'div'}>`;

  const fbMethod = `
    <${contact.facebook ? `a href="${contact.facebook}" target="_blank" rel="noopener noreferrer"` : 'div'} class="contact-method" ${contact.facebook ? '' : 'aria-label="Facebook coming soon"'}>
      <span class="contact-method-icon" aria-hidden="true">👍</span>
      <div class="contact-method-body">
        <div class="contact-method-label">Facebook</div>
        <div class="contact-method-value${contact.facebook ? '' : ' placeholder'}">${contact.facebook ? 'PureEssence' : 'Coming soon'}</div>
      </div>
    </${contact.facebook ? 'a' : 'div'}>`;

  // Build service options from config
  const serviceOptions = serviceCategories.map(cat =>
    `<optgroup label="${cat.title}">
      ${cat.services.map(s => `<option value="${s.name}">${s.name}</option>`).join('')}
    </optgroup>`
  ).join('');

  return `
    <section id="contact" aria-labelledby="contact-heading">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">Get In Touch</span>
          <h2 id="contact-heading">Ready to Book?</h2>
          <div class="gold-rule" aria-hidden="true"></div>
          <p>Get in touch with PureEssence to enquire about your appointment.</p>
        </div>
        <div class="contact-inner">
          <div class="contact-info reveal">
            <h2>Let's Talk</h2>
            <p>We'd love to hear from you. Reach out via any of the methods below, or use the enquiry form to get started.</p>
            <div class="contact-methods">
              ${phoneMethod}
              ${emailMethod}
              ${instaMethod}
              ${fbMethod}
            </div>
          </div>
          <div class="reveal reveal-delay-2">
            <form class="enquiry-form" id="enquiryForm" novalidate aria-label="Appointment enquiry form">
              <div class="form-grid">
                <div class="form-field" id="field-name">
                  <label for="inputName">Name <span class="required" aria-hidden="true">*</span></label>
                  <input type="text" id="inputName" name="name" placeholder="Your full name" autocomplete="name" required>
                  <span class="form-error" id="err-name" role="alert">Please enter your name.</span>
                </div>
                <div class="form-field" id="field-phone">
                  <label for="inputPhone">Phone <span class="required" aria-hidden="true">*</span></label>
                  <input type="tel" id="inputPhone" name="phone" placeholder="04XX XXX XXX" autocomplete="tel" required>
                  <span class="form-error" id="err-phone" role="alert">Please enter a valid phone number.</span>
                </div>
                <div class="form-field" id="field-email">
                  <label for="inputEmail">Email <span class="required" aria-hidden="true">*</span></label>
                  <input type="email" id="inputEmail" name="email" placeholder="you@email.com" autocomplete="email" required>
                  <span class="form-error" id="err-email" role="alert">Please enter a valid email address.</span>
                </div>
                <div class="form-field" id="field-service">
                  <label for="inputService">Service <span class="required" aria-hidden="true">*</span></label>
                  <select id="inputService" name="service" required>
                    <option value="" disabled selected>Select a service…</option>
                    ${serviceOptions}
                    <option value="Other / Not sure">Other / Not sure</option>
                  </select>
                  <span class="form-error" id="err-service" role="alert">Please select a service.</span>
                </div>
                <div class="form-field" id="field-date">
                  <label for="inputDate">Preferred Date</label>
                  <input type="date" id="inputDate" name="preferred_date" autocomplete="off">
                </div>
                <div class="form-field" id="field-time">
                  <label for="inputTime">Preferred Time</label>
                  <input type="time" id="inputTime" name="preferred_time" autocomplete="off">
                </div>
                <div class="form-field full" id="field-message">
                  <label for="inputMessage">Message</label>
                  <textarea id="inputMessage" name="message" placeholder="Any questions, special requests or extra details…"></textarea>
                </div>
              </div>
              <div style="margin-top:24px; display:flex; flex-direction:column; gap:12px; align-items:stretch;">
                <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center; padding:16px;">
                  Send Enquiry
                </button>
                <p class="form-notice">
                  This form sends an enquiry only — your appointment is not automatically confirmed.<br>
                  We'll be in touch to confirm availability.
                </p>
              </div>
              <div class="form-success" id="formSuccess" role="status" aria-live="polite">
                <div class="form-success-icon" aria-hidden="true">✨</div>
                <h3>Enquiry Sent!</h3>
                <p>Thank you for reaching out. We'll be in touch soon to confirm your appointment details.</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ─── Location ─────────────────────────────────────────────────────────────────
export function buildLocation() {
  const { location } = business;
  return `
    <section id="location" aria-label="Location">
      <div class="container">
        <div class="location-inner">
          <div class="location-pin" aria-hidden="true">📍</div>
          <div class="location-text reveal">
            <h3>${business.name}</h3>
            <p>${location.suburb}, ${location.state}, ${location.country}</p>
            <p style="margin-top:6px; font-size:0.82rem;">Home-based beauty studio — address provided upon booking.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ─── Footer ───────────────────────────────────────────────────────────────────
export function buildFooter() {
  const { contact } = business;
  const navItems = navLinks.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('');

  const instaSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`;
  const fbSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`;

  return `
    <footer>
      <div class="container">
        <div class="footer-inner">
          <div class="footer-brand">
            <span class="footer-brand-name">${business.name.toUpperCase()}</span>
            <span class="footer-brand-sub">${business.subtitle}</span>
            <p>${business.tagline}</p>
            <p style="margin-top:8px;">${business.location.suburb}, ${business.location.state}</p>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>${navItems}</ul>
          </div>
          <div class="footer-col">
            <h4>Follow Us</h4>
            <div class="footer-social">
              ${contact.instagram
                ? `<a href="${contact.instagram}" target="_blank" rel="noopener noreferrer" class="footer-social-link">${instaSvg} Instagram</a>`
                : `<span class="footer-social-link" style="opacity:.4">${instaSvg} Instagram coming soon</span>`
              }
              ${contact.facebook
                ? `<a href="${contact.facebook}" target="_blank" rel="noopener noreferrer" class="footer-social-link">${fbSvg} Facebook</a>`
                : `<span class="footer-social-link" style="opacity:.4">${fbSvg} Facebook coming soon</span>`
              }
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${business.copyright}</span>
          <span>Longford, Tasmania, Australia</span>
        </div>
      </div>
    </footer>
  `;
}
