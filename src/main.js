/**
 * PureEssence – Main Entry Point
 * Assembles and mounts all sections, then initialises interactions.
 */

import './styles/main.css';
import {
  buildNav,
  buildHero,
  buildServices,
  buildAbout,
  buildGallery,
  buildTestimonials,
  buildContact,
  buildLocation,
  buildFooter,
} from './js/components.js';
import {
  initNav,
  initHero,
  initGallery,
  initForm,
  initScrollReveal,
  initFAB,
  initSmoothScroll,
} from './js/interactions.js';

// ─── Build DOM ─────────────────────────────────────────────────────────────────
const app = document.getElementById('app');
if (!app) throw new Error('Root #app element not found');

app.innerHTML = [
  buildNav(),
  buildHero(),
  buildServices(),
  buildAbout(),
  buildGallery(),
  buildTestimonials(),
  buildContact(),
  buildLocation(),
  buildFooter(),
  // Floating book button
  `<div class="fab" aria-label="Floating book button">
    <a href="#contact" class="btn btn-gold">Book an Appointment</a>
   </div>`,
].join('');

// ─── Initialise behaviours ─────────────────────────────────────────────────────
initNav();
initHero();
initGallery();
initForm();
initScrollReveal();
initFAB();
initSmoothScroll();
