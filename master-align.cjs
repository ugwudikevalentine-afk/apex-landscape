const fs = require('fs');
const path = require('path');

console.log('=== MASTER ALIGNMENT: CSS & COMPONENT MARKUP ===');

// ============================================================================
// 1. AUTHORITATIVE STYLESHEET (public/styles/main.css)
// ============================================================================
const cssContent = `/* ==========================================================================
   APEX LANDSCAPE ? PRODUCTION MASTER STYLESHEET
   ========================================================================== */

/* --- Fonts --- */
@font-face {
  font-family: 'Fraunces';
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url('/fonts/fraunces-300.woff2') format('woff2');
}
@font-face {
  font-family: 'Fraunces';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('/fonts/fraunces-400.woff2') format('woff2');
}
@font-face {
  font-family: 'Fraunces';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url('/fonts/fraunces-500.woff2') format('woff2');
}

@font-face {
  font-family: 'Manrope';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('/fonts/manrope-400.woff2') format('woff2');
}
@font-face {
  font-family: 'Manrope';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url('/fonts/manrope-500.woff2') format('woff2');
}
@font-face {
  font-family: 'Manrope';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url('/fonts/manrope-600.woff2') format('woff2');
}
@font-face {
  font-family: 'Manrope';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url('/fonts/manrope-700.woff2') format('woff2');
}

/* --- Tokens --- */
:root {
  --color-evergreen: #173B30;
  --color-evergreen-deep: #0F2821;
  --color-bg-base: #F7F4EC;
  --color-bg-light: #FDFAF3;
  --color-sage: #A9B9A3;
  --color-sage-dark: #3D5A38;
  --color-clay: #B87557;
  --color-clay-dark: #8C472A;
  --color-border-subtle: #DDD8CD;
  --color-border-field: #958C7C;
  --color-text-main: #0F2821;
  --color-text-secondary: #4A5D53;
  --color-error: #9C3D2E;
  --color-success: #2E5E43;

  --font-heading: 'Fraunces', Georgia, serif;
  --font-body: 'Manrope', system-ui, -apple-system, sans-serif;

  --container-max: 1200px;
  --container-narrow: 800px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
}

/* --- Reset & Base --- */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-family: var(--font-body);
  font-size: 17px;
  line-height: 1.55;
  color: var(--color-text-main);
  background-color: var(--color-bg-light);
  -webkit-font-smoothing: antialiased;
}

body {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-main {
  flex: 1 0 auto;
}

a {
  color: var(--color-evergreen);
  text-decoration: none;
  transition: color 150ms ease;
}

a:hover, a:focus-visible {
  color: var(--color-clay);
}

/* --- Typography --- */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 400;
  line-height: 1.2;
  color: var(--color-evergreen);
  margin-bottom: 1rem;
}

h1 { font-size: clamp(2.25rem, 5vw, 3.5rem); letter-spacing: -0.02em; }
h2 { font-size: clamp(1.75rem, 3.5vw, 2.5rem); letter-spacing: -0.015em; }
h3 { font-size: clamp(1.25rem, 2.5vw, 1.75rem); }
h4 { font-size: 1.2rem; font-family: var(--font-body); font-weight: 600; }

p {
  margin-bottom: 1.25rem;
  color: var(--color-text-main);
}

.lead {
  font-size: 1.18rem;
  line-height: 1.6;
  color: var(--color-text-secondary);
  max-width: 65ch;
  margin-bottom: 2rem;
}

.sublead {
  font-size: 1.05rem;
  color: var(--color-text-secondary);
  max-width: 60ch;
}

.eyebrow {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 0.825rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-clay);
  margin-bottom: 0.75rem;
}

.eyebrow-light {
  color: var(--color-sage);
}

/* --- Containers & Sections --- */
.container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: 1.5rem;
}

.container-narrow {
  width: 100%;
  max-width: var(--container-narrow);
  margin-inline: auto;
  padding-inline: 1.5rem;
}

.section {
  padding-block: clamp(4rem, 7vw, 6.5rem);
}

.section-tight {
  padding-block: clamp(2.5rem, 4vw, 4rem);
}

.section-header {
  margin-bottom: clamp(2.5rem, 5vw, 3.5rem);
}

.bg-ivory { background-color: var(--color-bg-base); }
.bg-light-ivory { background-color: var(--color-bg-light); }
.bg-evergreen {
  background-color: var(--color-evergreen);
  color: var(--color-bg-light);
}
.bg-evergreen h1, .bg-evergreen h2, .bg-evergreen h3, .bg-evergreen p {
  color: var(--color-bg-light);
}
.bg-evergreen .lead, .bg-evergreen .sublead {
  color: var(--color-sage);
}

/* --- Header & Navigation --- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-bg-base);
  border-bottom: 1px solid var(--color-border-subtle);
  box-shadow: 0 2px 10px rgba(23, 59, 48, 0.04);
}

.header-inner {
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4.75rem;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-heading);
  font-size: 1.45rem;
  font-weight: 500;
  color: var(--color-evergreen);
  text-decoration: none;
  letter-spacing: -0.01em;
}

.brand-leaf {
  color: var(--color-clay);
  font-size: 1.25rem;
}

.primary-nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-list {
  display: flex;
  align-items: center;
  list-style: none;
  gap: 1.75rem;
  margin: 0;
  padding: 0;
}

.nav-link {
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-evergreen);
  text-decoration: none;
  padding: 0.25rem 0;
  position: relative;
}

.nav-link:hover, .nav-link:focus-visible {
  color: var(--color-clay);
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--color-clay);
  border-radius: 1px;
}

.nav-cta {
  padding: 0.65rem 1.35rem;
  font-size: 0.9rem;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: var(--color-evergreen);
  cursor: pointer;
  padding: 0.5rem;
  margin-right: -0.5rem;
}

@media (max-width: 800px) {
  .mobile-menu-btn {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .primary-nav {
    display: none;
    position: fixed;
    top: 4.75rem;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--color-bg-light);
    flex-direction: column;
    align-items: flex-start;
    padding: 2rem 1.5rem;
    gap: 1.5rem;
    z-index: 99;
    border-top: 1px solid var(--color-border-subtle);
  }
  .primary-nav.is-open {
    display: flex;
  }
  .nav-list {
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    gap: 1.25rem;
  }
  .nav-link {
    font-size: 1.25rem;
    padding-block: 0.4rem;
  }
}

/* --- Hero Banner --- */
.hero {
  position: relative;
  padding-block: clamp(5rem, 10vw, 8.5rem);
  background-color: var(--color-evergreen) !important;
  color: var(--color-bg-light) !important;
}

.hero h1 {
  color: var(--color-bg-light) !important;
  margin-bottom: 1.25rem;
}

.hero p {
  color: var(--color-sage) !important;
  font-size: clamp(1.15rem, 2vw, 1.35rem);
  line-height: 1.6;
  margin-bottom: 2.25rem;
  max-width: 65ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  align-items: center;
}

/* --- Buttons --- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.85rem;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 150ms ease;
  line-height: 1.2;
}

.btn-primary {
  background-color: var(--color-clay) !important;
  color: #FFFFFF !important;
  border-color: var(--color-clay) !important;
}
.btn-primary:hover, .btn-primary:focus-visible {
  background-color: var(--color-clay-dark) !important;
  border-color: var(--color-clay-dark) !important;
  color: #FFFFFF !important;
}

.btn-secondary {
  background-color: transparent !important;
  color: var(--color-evergreen) !important;
  border-color: var(--color-evergreen) !important;
}
.btn-secondary:hover, .btn-secondary:focus-visible {
  background-color: var(--color-evergreen) !important;
  color: var(--color-bg-light) !important;
}

.btn-light {
  background-color: transparent !important;
  color: var(--color-bg-light) !important;
  border-color: var(--color-sage) !important;
}
.btn-light:hover, .btn-light:focus-visible {
  background-color: var(--color-sage) !important;
  color: var(--color-evergreen) !important;
}

.btn-block {
  width: 100%;
}

.link-arrow {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  color: var(--color-clay);
  margin-top: auto;
}
.link-arrow:hover {
  text-decoration: underline;
  color: var(--color-clay-dark);
}

/* --- Grids & Cards --- */
.grid {
  display: grid;
  gap: 2rem;
}

.grid-3 {
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}

.grid-2 {
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
}

.card {
  background-color: #FFFFFF;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  padding: 2.25rem;
  transition: transform 250ms ease, box-shadow 250ms ease;
  display: flex;
  flex-direction: column;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(23, 59, 48, 0.08);
}

.card-badge {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-clay);
  margin-bottom: 0.75rem;
}

.card-title {
  margin-bottom: 0.75rem;
  color: var(--color-evergreen);
}

.card p {
  color: var(--color-text-secondary);
  margin-bottom: 1.5rem;
  flex: 1 0 auto;
}

/* --- Service Big Cards --- */
.service-big-card {
  background-color: #FFFFFF;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  padding: clamp(2rem, 5vw, 3rem);
  margin-bottom: 2rem;
}

.service-big-num {
  font-family: var(--font-heading);
  font-size: 2rem;
  color: var(--color-clay);
  margin-bottom: 0.5rem;
}

.service-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;
}

/* --- Gallery Filters --- */
.gallery-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 2.5rem;
  justify-content: center;
}

.filter-btn {
  padding: 0.6rem 1.4rem;
  border-radius: 9999px;
  background-color: var(--color-bg-base);
  border: 1px solid var(--color-border-subtle);
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: all 150ms ease;
}

.filter-btn:hover, .filter-btn.active {
  background-color: var(--color-evergreen);
  color: #FFFFFF;
  border-color: var(--color-evergreen);
}

.gallery-visual-placeholder {
  height: 180px;
  background: linear-gradient(135deg, rgba(23, 59, 48, 0.08), rgba(184, 117, 87, 0.1));
  border-radius: var(--radius-sm);
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
}

/* --- Estimate Form & Security Honeypot --- */
.honeypot-field {
  display: none !important;
  visibility: hidden !important;
  position: absolute !important;
  left: -9999px !important;
}

.estimate-form {
  background-color: #FFFFFF;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  padding: clamp(1.75rem, 4vw, 3rem);
  box-shadow: 0 4px 24px rgba(23, 59, 48, 0.04);
}

fieldset {
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-sm);
  padding: 1.75rem;
  margin-bottom: 2rem;
  background-color: #FAFAF7;
}

legend {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  font-weight: 500;
  color: var(--color-evergreen);
  padding-inline: 0.6rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-label {
  display: block;
  font-weight: 600;
  font-size: 0.95rem;
  margin-bottom: 0.4rem;
  color: var(--color-evergreen);
}

.form-input, .form-textarea, .form-select {
  width: 100%;
  padding: 0.8rem 1rem;
  font-family: inherit;
  font-size: 1rem;
  border: 1px solid var(--color-border-field);
  border-radius: var(--radius-sm);
  background-color: #FFFFFF;
  color: var(--color-text-main);
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.form-input:focus, .form-textarea:focus, .form-select:focus {
  outline: none;
  border-color: var(--color-evergreen);
  box-shadow: 0 0 0 3px rgba(23, 59, 48, 0.15);
}

.checkbox-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.85rem;
  margin-top: 0.75rem;
}

.checkbox-card {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.75rem 1rem;
  background-color: #FFFFFF;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 0.95rem;
}

.checkbox-card:hover {
  border-color: var(--color-evergreen);
}

.checkbox-card input[type="checkbox"] {
  width: 1.15rem;
  height: 1.15rem;
  accent-color: var(--color-evergreen);
}

.field-error {
  color: var(--color-error);
  font-size: 0.85rem;
  margin-top: 0.35rem;
  font-weight: 600;
}

.field-hint {
  color: var(--color-text-secondary);
  font-size: 0.85rem;
  margin-top: 0.35rem;
}

/* --- Notice --- */
.notice {
  background-color: var(--color-bg-base);
  border-left: 4px solid var(--color-evergreen);
  padding: 1.25rem 1.5rem;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  margin-block: 2rem;
}

.notice-warning {
  border-left-color: var(--color-clay);
}

.notice-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-evergreen);
  margin-bottom: 0.35rem;
}

/* --- CTA Band --- */
.cta-band {
  background-color: var(--color-evergreen);
  color: var(--color-bg-light);
  padding-block: clamp(4rem, 7vw, 6rem);
  text-align: center;
}

.cta-inner {
  max-width: 680px;
  margin-inline: auto;
}

.cta-band h2 {
  color: var(--color-bg-light);
  margin-bottom: 1rem;
}

.cta-band p {
  color: var(--color-sage);
  margin-bottom: 2rem;
  font-size: 1.15rem;
}

/* --- Footer --- */
.site-footer {
  background-color: var(--color-evergreen);
  color: var(--color-sage);
  padding-block: clamp(3.5rem, 6vw, 5rem) 2rem;
  border-top: 1px solid rgba(169, 185, 163, 0.2);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  gap: 2.5rem;
  margin-bottom: 3.5rem;
}

.footer-brand {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  color: var(--color-bg-light);
  margin-bottom: 0.75rem;
}

.footer-heading {
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-bg-light);
  margin-bottom: 1.25rem;
}

.footer-links {
  list-style: none;
}

.footer-links li {
  margin-bottom: 0.65rem;
}

.footer-link {
  color: var(--color-sage);
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 150ms ease;
}

.footer-link:hover, .footer-link:focus-visible {
  color: var(--color-bg-light);
}

.footer-bottom {
  border-top: 1px solid rgba(169, 185, 163, 0.15);
  padding-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.85rem;
}

@media (max-width: 800px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.skip-to-content {
  position: absolute;
  top: -100px;
  left: 1rem;
  background: var(--color-evergreen);
  color: #FFFFFF;
  padding: 0.75rem 1.5rem;
  z-index: 999;
  text-decoration: none;
  font-weight: 600;
  border-radius: var(--radius-sm);
}

.skip-to-content:focus {
  top: 1rem;
}
`;
fs.writeFileSync(path.join(process.cwd(), 'public', 'styles', 'main.css'), cssContent, 'utf8');
console.log('? Wrote master styles to public/styles/main.css');

// ============================================================================
// 2. HEADER COMPONENT (src/components/global/Header.astro)
// ============================================================================
const headerContent = `---
const currentPath = Astro.url.pathname;
---
<header class="site-header">
  <div class="header-inner">
    <a href="/" class="brand-link" aria-label="Apex Landscape Home">
      <span class="brand-leaf" aria-hidden="true">??</span>
      <span>Apex Landscape</span>
    </a>

    <button class="mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="primary-nav">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
    </button>

    <nav id="primary-nav" class="primary-nav" aria-label="Main navigation">
      <ul class="nav-list">
        <li>
          <a href="/services" class:list={['nav-link', { active: currentPath.startsWith('/services') }]}>Services</a>
        </li>
        <li>
          <a href="/inspiration" class:list={['nav-link', { active: currentPath.startsWith('/inspiration') }]}>Inspiration</a>
        </li>
        <li>
          <a href="/about" class:list={['nav-link', { active: currentPath.startsWith('/about') }]}>About</a>
        </li>
      </ul>
      <a href="/estimate" class="btn btn-primary nav-cta">Request Estimate</a>
    </nav>
  </div>
</header>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'components', 'global', 'Header.astro'), headerContent, 'utf8');
console.log('? Updated Header.astro');

// ============================================================================
// 3. HOMEPAGE (src/pages/index.astro)
// ============================================================================
const homeContent = `---
import BaseLayout from '../components/layout/BaseLayout.astro';
---

<BaseLayout title="Apex Landscape" description="Demonstration residential landscape architecture, stonework, and winter property management for discerning US homeowners.">
  <!-- Hero Section -->
  <section class="hero bg-evergreen">
    <div class="container">
      <div class="hero-content">
        <span class="eyebrow eyebrow-light">Crafted Residential Outdoor Living</span>
        <h1>Landscapes Designed for Generations, Built for Every Season.</h1>
        <p>From custom masonry and private garden architecture to winter property care, we provide comprehensive, site-specific stewardship for residential grounds.</p>
        <div class="hero-actions">
          <a href="/estimate" class="btn btn-primary">Request an Estimate</a>
          <a href="/services" class="btn btn-light">Explore Services</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Stewardship Overview -->
  <section class="section bg-light-ivory">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Year-Round Stewardship</span>
        <h2>A Balanced Approach Across the Seasons</h2>
        <p class="lead">Outdoor spaces evolve continuously. Our integrated service model balances spring plantings, summer vibrancy, autumn transitions, and winter protection.</p>
      </div>

      <div class="grid grid-3">
        <div class="card">
          <div class="card-badge">Spring & Summer</div>
          <h3 class="card-title">Estate Landscaping & Garden Design</h3>
          <p>Native and perennial plant selections, custom turf management, irrigation calibration, and layered privacy screening tailored to your soil and sun exposure.</p>
          <a href="/services/landscaping" class="link-arrow">Explore Landscaping &rarr;</a>
        </div>

        <div class="card">
          <div class="card-badge">All Seasons</div>
          <h3 class="card-title">Custom Stonework & Hardscaping</h3>
          <p>Natural flagstone terraces, retaining walls, structural steps, and fire features built with deep aggregate bases engineered for frost durability.</p>
          <a href="/services/hardscaping" class="link-arrow">Explore Hardscaping &rarr;</a>
        </div>

        <div class="card">
          <div class="card-badge">Winter Season</div>
          <h3 class="card-title">Winter Property Care & Snow Management</h3>
          <p>Scheduled winter clearance for private lanes, driveways, and pedestrian access, coupled with preventative de-icing and spring thaw mitigation.</p>
          <a href="/services/snow-removal" class="link-arrow">Explore Winter Care &rarr;</a>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Band -->
  <section class="cta-band">
    <div class="container cta-inner">
      <h2>Ready to Discuss Your Property?</h2>
      <p>Share your project goals and receive a clear, detailed estimate tailored to your residential site.</p>
      <a href="/estimate" class="btn btn-primary">Request an Estimate</a>
    </div>
  </section>
</BaseLayout>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', 'index.astro'), homeContent, 'utf8');
console.log('? Updated src/pages/index.astro');

// ============================================================================
// 4. SERVICES HUB (src/pages/services/index.astro)
// ============================================================================
const servicesContent = `---
import BaseLayout from '../../components/layout/BaseLayout.astro';
---

<BaseLayout title="Residential Services" description="Comprehensive residential landscaping, stone masonry, and seasonal property management.">
  <section class="section bg-light-ivory">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Full-Service Property Care</span>
        <h1>Residential Services Tailored to Your Property</h1>
        <p class="lead">We provide specialized outdoor care grouped into three core disciplines. Each service is executed with architectural rigor and environmental integrity.</p>
      </div>

      <div class="service-big-card">
        <div class="service-big-num">01</div>
        <h2>Residential Landscaping & Garden Design</h2>
        <p>Architectural planting plans, perennial borders, hedge boundaries, soil rejuvenation, and customized irrigation systems built for sustained plant health.</p>
        <div class="service-actions">
          <a href="/services/landscaping" class="btn btn-secondary">View Landscaping Scope</a>
          <a href="/estimate" class="btn btn-primary">Request Estimate</a>
        </div>
      </div>

      <div class="service-big-card">
        <div class="service-big-num">02</div>
        <h2>Custom Hardscaping & Stonework</h2>
        <p>Natural flagstone patios, structural retaining walls, outdoor kitchens, walkways, and masonry steps engineered with frost-resistant gravel base systems.</p>
        <div class="service-actions">
          <a href="/services/hardscaping" class="btn btn-secondary">View Hardscaping Scope</a>
          <a href="/estimate" class="btn btn-primary">Request Estimate</a>
        </div>
      </div>

      <div class="service-big-card">
        <div class="service-big-num">03</div>
        <h2>Winter Property Care & Snow Management</h2>
        <p>Contract-based residential winter service providing scheduled clearing for driveways, private access lanes, and pedestrian walkways throughout freezing weather.</p>
        <div class="service-actions">
          <a href="/services/snow-removal" class="btn btn-secondary">View Winter Care Scope</a>
          <a href="/estimate" class="btn btn-primary">Request Estimate</a>
        </div>
      </div>
    </div>
  </section>
</BaseLayout>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', 'services', 'index.astro'), servicesContent, 'utf8');
console.log('? Updated src/pages/services/index.astro');

// ============================================================================
// 5. INSPIRATION GALLERY (src/pages/inspiration.astro)
// ============================================================================
const inspirationContent = `---
import BaseLayout from '../components/layout/BaseLayout.astro';

const projects = [
  {
    title: 'Terraced Flagstone Garden Patio',
    category: 'hardscaping',
    desc: 'Multi-level bluestone patio featuring mortared fieldstone retaining walls and integrated perimeter boxwood plantings.',
    icon: '???'
  },
  {
    title: 'Layered Native Perennial Border',
    category: 'landscaping',
    desc: 'Sun-drenched border with ornamental grasses, purple coneflower, and structured evergreen privacy hedging.',
    icon: '??'
  },
  {
    title: 'Granite Courtyard & Private Driveway',
    category: 'hardscaping',
    desc: 'Permeable Belgian block paver apron connecting to a hand-laid thermal granite motor court.',
    icon: '??'
  },
  {
    title: 'Woodland Shade Canopy Garden',
    category: 'landscaping',
    desc: 'Curated native fern and hosta micro-climate beneath mature oak canopy with natural moss rock edging.',
    icon: '??'
  },
  {
    title: 'Winter Lane Clearance & Ice Stewardship',
    category: 'winter-care',
    desc: 'Proactive residential driveway staking, rubber-edge snow clearing, and pet-friendly calcium chloride treatment.',
    icon: '??'
  },
  {
    title: 'Natural Gas Masonry Fire Feature',
    category: 'hardscaping',
    desc: 'Built-in ashlar limestone fire circle with circular flagstone seating ledge engineered for autumn gatherings.',
    icon: '??'
  }
];
---

<BaseLayout title="Inspiration Gallery" description="Curated examples of residential landscape architecture, stonework, and property management.">
  <section class="section bg-light-ivory">
    <div class="container">
      <div class="section-header" style="text-align: center; max-width: 750px; margin-inline: auto;">
        <span class="eyebrow">Design Concepts & Ideation</span>
        <h1>Inspiration for Your Property</h1>
        <p class="lead" style="margin-inline: auto;">Browse curated examples of outdoor living architecture, planting styles, and stone masonry details to spark ideas for your residential grounds.</p>
      </div>

      <div class="gallery-filters">
        <button class="filter-btn active" data-filter="all" aria-pressed="true">All Concepts</button>
        <button class="filter-btn" data-filter="landscaping" aria-pressed="false">Landscaping</button>
        <button class="filter-btn" data-filter="hardscaping" aria-pressed="false">Hardscaping</button>
        <button class="filter-btn" data-filter="winter-care" aria-pressed="false">Winter Care</button>
      </div>

      <div class="grid grid-3 gallery-grid">
        {projects.map((p) => (
          <div class="card gallery-card" data-category={p.category}>
            <div class="gallery-visual-placeholder">{p.icon}</div>
            <div class="card-badge">{p.category.replace('-', ' ')}</div>
            <h3 class="card-title">{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  <script is:inline src="/scripts/gallery-filter.js"></script>
</BaseLayout>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', 'inspiration.astro'), inspirationContent, 'utf8');
console.log('? Updated src/pages/inspiration.astro');

// ============================================================================
// 6. ABOUT PAGE (src/pages/about.astro)
// ============================================================================
const aboutContent = `---
import BaseLayout from '../components/layout/BaseLayout.astro';
---

<BaseLayout title="About Our Practice" description="Our approach to residential landscape architecture, stonework, and transparent stewardship.">
  <section class="section bg-light-ivory">
    <div class="container-narrow">
      <span class="eyebrow">Our Philosophy</span>
      <h1>Craft, Stewardship & Enduring Landscapes</h1>
      <p class="lead">We believe residential outdoor spaces should be built with architectural integrity, rooted in regional ecology, and maintained with thoughtful precision.</p>

      <h2>Site-Specific Design Standards</h2>
      <p>Every piece of land possesses unique solar orientation, soil chemistry, and drainage topography. Rather than imposing generic templates, our practice begins by observing and collaborating with the existing natural conditions of your property.</p>
      <p>From sourcing frost-durable regional stone to selecting drought-tolerant native perennials, we prioritize materials and techniques that gain character over decades rather than requiring premature replacement.</p>

      <div class="notice">
        <div class="notice-title">Demonstration Website Notice</div>
        <p style="margin-bottom: 0;">Apex Landscape is an engineering demonstration showcasing modern full-stack web standards, resilient accessibility, and honest digital business practices. In accordance with strict ethical guidelines, no customer testimonials or completed project histories are fabricated.</p>
      </div>

      <h2>Ethical & Transparent Stewardship</h2>
      <p>High-end landscaping requires clear communication and honest craftsmanship. We provide itemized, transparent specifications so homeowners understand exactly what is being built beneath the soil as well as above it.</p>
    </div>
  </section>
</BaseLayout>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', 'about.astro'), aboutContent, 'utf8');
console.log('? Updated src/pages/about.astro');

// ============================================================================
// 7. ESTIMATE PAGE & FORM (src/pages/estimate/index.astro)
// ============================================================================
const estimateContent = `---
export const prerender = false;

import BaseLayout from '../../components/layout/BaseLayout.astro';
import { generateTimestampToken } from '../../lib/crypto';

let token = '';
try {
  token = generateTimestampToken();
} catch (e) {
  token = \`\${Date.now()}.demo_token\`;
}
---

<BaseLayout title="Request an Estimate" description="Share your project goals and request a clear, comprehensive residential landscape estimate.">
  <section class="section bg-light-ivory">
    <div class="container-narrow">
      <div class="section-header">
        <span class="eyebrow">Transparent Project Scoping</span>
        <h1>Request Your Property Estimate</h1>
        <p class="lead">Share your project details, timeline, and property goals. We will review your site information and follow up with a clear consultation plan.</p>
      </div>

      <div class="notice notice-warning">
        <div class="notice-title">Demonstration Mode</div>
        <p style="margin-bottom: 0;">This form operates in honest demonstration mode. Client-side validation is active, but submitted inquiries are not transmitted to an external inbox.</p>
      </div>

      <div class="error-summary" hidden tabindex="-1">
        <div class="error-summary-title">Please correct the following errors:</div>
        <ul class="error-summary-list"></ul>
      </div>

      <form class="estimate-form" method="POST" action="/estimate">
        <!-- Anti-Abuse Honeypot (Strictly Hidden) -->
        <div class="honeypot-field" style="display:none!important;visibility:hidden!important;position:absolute!important;left:-9999px!important;" aria-hidden="true">
          <label for="honeypot">Leave this field blank</label>
          <input type="text" id="honeypot" name="honeypot" tabindex="-1" autocomplete="off" />
        </div>

        <input type="hidden" name="timestamp" value={token} />

        <fieldset>
          <legend>1. Your Contact Information</legend>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="fullName">Full Name *</label>
              <input class="form-input" type="text" id="fullName" name="fullName" placeholder="e.g. Eleanor Vance" required />
            </div>

            <div class="form-group">
              <label class="form-label" for="email">Email Address *</label>
              <input class="form-input" type="email" id="email" name="email" placeholder="e.g. eleanor@example.com" required />
            </div>
          </div>

          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" for="phone">Phone Number (Optional)</label>
            <input class="form-input" type="tel" id="phone" name="phone" placeholder="(555) 000-0000" />
            <div class="field-hint">Optional. Provide if you prefer a phone consultation.</div>
          </div>
        </fieldset>

        <fieldset>
          <legend>2. Property & Services</legend>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="propertyType">Property Type (Optional)</label>
              <select class="form-select" id="propertyType" name="propertyType">
                <option value="">Select property type...</option>
                <option value="single-family">Single-Family Residence</option>
                <option value="estate">Private Estate / Acreage</option>
                <option value="hoa">HOA / Community Common</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="areaNeighborhood">Neighborhood / Area (Optional)</label>
              <input class="form-input" type="text" id="areaNeighborhood" name="areaNeighborhood" placeholder="e.g. Highland Park" />
            </div>
          </div>

          <div class="form-group" style="margin-bottom: 0;" id="services-fieldset">
            <span class="form-label">Services of Interest * (Select at least one)</span>
            <div class="checkbox-grid">
              <label class="checkbox-card">
                <input type="checkbox" name="services" value="landscaping" />
                <span>Landscape Architecture</span>
              </label>
              <label class="checkbox-card">
                <input type="checkbox" name="services" value="hardscaping" />
                <span>Stonework & Patios</span>
              </label>
              <label class="checkbox-card">
                <input type="checkbox" name="services" value="snow-removal" />
                <span>Winter Snow Clearance</span>
              </label>
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>3. Project Scope</legend>
          <div class="form-group">
            <label class="form-label" for="projectDescription">Project Details (Optional)</label>
            <textarea class="form-textarea" id="projectDescription" name="projectDescription" rows="4" placeholder="Describe your site goals, property dimensions, or current challenges..."></textarea>
          </div>

          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" for="timeline">Desired Timeline (Optional)</label>
            <select class="form-select" id="timeline" name="timeline">
              <option value="">Select timeline...</option>
              <option value="immediate">Immediate / Next 30 Days</option>
              <option value="this-season">This Coming Season</option>
              <option value="planning">Long-Range Planning</option>
            </select>
          </div>
        </fieldset>

        <button type="submit" class="btn btn-primary btn-block" style="padding: 1.1rem; font-size: 1.05rem;">
          Submit Estimate Request
        </button>
      </form>
    </div>
  </section>

  <script is:inline src="/scripts/estimate-client.js"></script>
</BaseLayout>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', 'estimate', 'index.astro'), estimateContent, 'utf8');
console.log('? Updated src/pages/estimate/index.astro');

console.log('=== COMPLETE ===');
