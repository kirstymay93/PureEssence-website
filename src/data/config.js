/**
 * PureEssence – Business Configuration
 * ======================================
 * Edit this file to update business info, services, gallery and more.
 * No need to touch any HTML or component files for most changes.
 */

// ─── BUSINESS INFO ────────────────────────────────────────────────────────────
export const business = {
  name: 'PureEssence',
  subtitle: 'Beauty Studio',
  tagline: 'Beauty, confidence & self-care, from the comfort of home.',
  heroSupporting:
    'Your local home-based beauty studio in Longford, Tasmania, offering personalised beauty services designed to help you look and feel your best.',
  aboutText: `PureEssence was created to provide a comfortable, personalised beauty experience where you can take some time for yourself. Based in Longford, Tasmania, PureEssence offers a range of beauty services in a relaxed home studio environment.

Every service is tailored to you — because you deserve to feel your absolute best.`,
  location: {
    suburb: 'Longford',
    state: 'Tasmania',
    country: 'Australia',
    displayText: 'Longford, Tasmania, Australia',
  },
  // Replace placeholders below with real contact details when ready
  contact: {
    phone: null,           // e.g. '+61 4XX XXX XXX'
    email: null,           // e.g. 'hello@pureessence.com.au'
    instagram: null,       // e.g. 'https://www.instagram.com/pureessence'
    facebook: null,        // e.g. 'https://www.facebook.com/pureessence'
    bookingUrl: null,      // external booking platform URL (optional)
  },
  copyright: `© ${new Date().getFullYear()} PureEssence. All rights reserved.`,
};

// ─── SERVICES ─────────────────────────────────────────────────────────────────
// price:    set to null to show "Price coming soon"
// duration: set to null to hide duration
export const serviceCategories = [
  {
    id: 'lashes',
    title: 'Lashes',
    icon: '✦',
    services: [
      { id: 'classic-lashes',   name: 'Classic Eyelash Extensions',  description: 'A natural, lash-by-lash technique that adds length and definition for an everyday glam look.', price: null, duration: null },
      { id: 'hybrid-lashes',    name: 'Hybrid Eyelash Extensions',   description: 'A mix of classic and volume techniques for a textured, full lash look with natural roots.', price: null, duration: null },
      { id: 'volume-lashes',    name: 'Volume Eyelash Extensions',   description: 'Handcrafted fans applied to each natural lash for maximum fullness and drama.', price: null, duration: null },
      { id: 'lash-infills',     name: 'Eyelash Infills',             description: 'Keep your lashes looking fresh with a regular infill maintenance appointment.', price: null, duration: null },
      { id: 'lash-lift',        name: 'Lash Lift',                   description: 'A semi-permanent treatment that lifts and curls your natural lashes for weeks of effortless beauty.', price: null, duration: null },
    ],
  },
  {
    id: 'hair-extensions',
    title: 'Hair Extensions',
    icon: '✦',
    services: [
      { id: 'hair-extensions',       name: 'Hair Extensions',                   description: 'Add length, volume and thickness with professionally applied hair extensions.', price: null, duration: null },
      { id: 'extension-maintenance', name: 'Hair Extension Maintenance',        description: 'Keep your extensions looking and feeling their best with a maintenance appointment.', price: null, duration: null },
      { id: 'extension-consult',     name: 'Hair Extension Consultation',       description: 'Not sure where to start? Book a consultation to discuss the best options for your hair.', price: null, duration: null },
    ],
  },
  {
    id: 'hair',
    title: 'Hair',
    icon: '✦',
    services: [
      { id: 'hair-colouring', name: 'Hair Colouring', description: 'Transform your look with a professional hair colour service tailored to your style and tone.', price: null, duration: null },
      { id: 'hair-dying',     name: 'Hair Dyeing',    description: 'From subtle changes to bold transformations — get the colour you have always wanted.', price: null, duration: null },
      { id: 'hair-styling',   name: 'Hair Styling',   description: 'Expert hair styling for special occasions or everyday elegance.', price: null, duration: null },
    ],
  },
  {
    id: 'tanning',
    title: 'Tanning',
    icon: '✦',
    services: [
      { id: 'spray-tanning',   name: 'Spray Tanning',   description: 'Achieve a flawless, natural-looking tan with a professional spray tan application.', price: null, duration: null },
      { id: 'tanning-services', name: 'Tanning Services', description: 'Enquire about our range of tanning services to find the perfect option for you.', price: null, duration: null },
    ],
  },
  {
    id: 'waxing',
    title: 'Waxing',
    icon: '✦',
    services: [
      { id: 'eyebrow-waxing', name: 'Eyebrow Waxing', description: 'Clean, defined brows that frame your face beautifully.', price: null, duration: null },
      { id: 'facial-waxing',  name: 'Facial Waxing',  description: 'Smooth, hair-free skin with a gentle facial waxing service.', price: null, duration: null },
      { id: 'body-waxing',    name: 'Body Waxing',     description: 'Long-lasting smooth skin with professional body waxing treatments.', price: null, duration: null },
    ],
  },
  {
    id: 'cosmetic-tattoo',
    title: 'Cosmetic Tattoo',
    icon: '✦',
    services: [
      { id: 'cosmetic-tattooing',   name: 'Cosmetic Tattooing',          description: 'Long-lasting cosmetic tattoo services for a polished, effortless look every day.', price: null, duration: null },
      { id: 'eyebrow-tattoo',       name: 'Eyebrow Cosmetic Tattooing',  description: 'Wake up with perfect brows — natural-looking eyebrow cosmetic tattooing tailored to your face shape.', price: null, duration: null },
    ],
  },
];

// ─── GALLERY ──────────────────────────────────────────────────────────────────
// Replace src with your own image paths when ready.
// All images should be placed in /public/images/gallery/
// Recommended size: 800×800px or 800×1000px (portrait)
export const galleryCategories = ['All', 'Lashes', 'Hair', 'Hair Extensions', 'Tanning', 'Cosmetic Tattoo', 'Studio'];

export const galleryItems = [
  // ── Lashes ──
  { id: 1, category: 'Lashes',          src: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&q=80', alt: 'Volume eyelash extensions – PureEssence Beauty Studio, Longford Tasmania' },
  { id: 2, category: 'Lashes',          src: 'https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=800&q=80', alt: 'Classic eyelash extensions close-up – PureEssence' },
  { id: 3, category: 'Lashes',          src: 'https://images.unsplash.com/photo-1560508179-b2c9a3f8e92b?w=800&q=80', alt: 'Hybrid lash extensions – PureEssence Beauty Studio' },
  // ── Hair ──
  { id: 4, category: 'Hair',            src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80', alt: 'Hair colouring service – PureEssence, Longford Tasmania' },
  { id: 5, category: 'Hair',            src: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&q=80', alt: 'Hair styling and colour – PureEssence Beauty Studio' },
  // ── Hair Extensions ──
  { id: 6, category: 'Hair Extensions', src: 'https://images.unsplash.com/photo-1595152772835-219674b2a163?w=800&q=80', alt: 'Hair extensions – length and volume – PureEssence' },
  { id: 7, category: 'Hair Extensions', src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80', alt: 'Hair extension transformation – PureEssence Longford' },
  // ── Tanning ──
  { id: 8, category: 'Tanning',         src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80', alt: 'Spray tanning result – PureEssence Beauty Studio Tasmania' },
  // ── Cosmetic Tattoo ──
  { id: 9, category: 'Cosmetic Tattoo', src: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80', alt: 'Eyebrow cosmetic tattooing – PureEssence Longford Tasmania' },
  // ── Studio ──
  { id: 10, category: 'Studio',         src: 'https://images.unsplash.com/photo-1560066984-138daaa4e671?w=800&q=80', alt: 'PureEssence home beauty studio in Longford, Tasmania' },
  { id: 11, category: 'Studio',         src: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800&q=80', alt: 'Beauty studio setup – PureEssence' },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
// Add real customer reviews here when they are collected.
// Each review: { id, name, rating (1-5), text, service }
export const testimonials = [];
// Example when ready:
// { id: 1, name: 'Sarah M.', rating: 5, text: 'Amazing lashes!', service: 'Volume Eyelash Extensions' }

// ─── NAV LINKS ────────────────────────────────────────────────────────────────
export const navLinks = [
  { href: '#home',       label: 'Home' },
  { href: '#services',   label: 'Services' },
  { href: '#about',      label: 'About' },
  { href: '#gallery',    label: 'Gallery' },
  { href: '#contact',    label: 'Contact' },
];
