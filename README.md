# PureEssence Beauty Studio

**Home-based beauty studio — Longford, Tasmania, Australia**

A clean, responsive, SEO-optimised website for PureEssence Beauty Studio built with Vite + Vanilla JS/CSS.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+

### Install dependencies
```bash
npm install
```

### Run locally
```bash
npm run dev
```
Opens at **http://localhost:5173**

### Build for production
```bash
npm run build
```
Output goes into the `dist/` folder.

### Preview production build
```bash
npm run preview
```

---

## 📁 Project Structure

```
PureEssence-website/
├── index.html              # HTML entry + SEO meta tags
├── vite.config.js          # Vite config
├── package.json
├── public/
│   ├── favicon.svg
│   └── images/
│       └── gallery/        # Place your photos here
└── src/
    ├── main.js             # Entry point
    ├── data/
    │   └── config.js       # ⭐ Edit this to update ALL content
    ├── js/
    │   ├── components.js   # HTML builders
    │   └── interactions.js # Nav, gallery, form, animations
    └── styles/
        └── main.css        # All styles
```

---

## ✏️ Editing Content

**Almost everything you need to update is in `src/data/config.js`:**
- Business name, tagline, about text
- Contact details (phone, email, Instagram, Facebook)
- Services and prices (`price: null` shows "Price coming soon")
- Gallery images
- Testimonials

---

## 📋 Placeholders to Replace

| Item | Location |
|---|---|
| Phone number | `src/data/config.js` → `contact.phone` |
| Email address | `src/data/config.js` → `contact.email` |
| Instagram URL | `src/data/config.js` → `contact.instagram` |
| Facebook URL | `src/data/config.js` → `contact.facebook` |
| Gallery photos | `public/images/gallery/` + update `galleryItems` in config.js |
| Owner/studio photos | Update placeholder divs in `src/js/components.js` About section |
| OG share image | `public/images/og-image.jpg` |
| Canonical URL | `index.html` `<link rel="canonical">` |

---

## 🌐 Deployment

### Netlify (recommended)
1. Push to GitHub
2. New site → Import from GitHub
3. Build command: `npm run build` | Publish dir: `dist`

### Vercel
```bash
npx vercel
```

### GitHub Pages
Update `base` in `vite.config.js`:
```js
base: '/PureEssence-website/'
```
Then build and deploy the `dist/` folder.

---

## 📨 Connecting the Enquiry Form

The form currently logs submissions to the console. To connect a real service, edit `src/js/interactions.js` and replace the `console.info` line.

**Formspree (easiest):**
```js
await fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(data),
});
```

**Netlify Forms:** add `netlify` attribute to the `<form>` in components.js.

---

## ✅ Pre-Launch Checklist

- [ ] Replace placeholder photos with real photos
- [ ] Add contact details in `config.js`
- [ ] Set real service prices
- [ ] Connect enquiry form to email service
- [ ] Update canonical URL in `index.html`
- [ ] Test on real mobile devices
- [ ] Add Google Analytics / Plausible
- [ ] Set up Google Business Profile
- [ ] Register custom domain

---

*Built for PureEssence Beauty Studio, Longford, Tasmania*
