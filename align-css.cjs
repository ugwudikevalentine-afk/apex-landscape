const fs = require('fs');
const path = require('path');

console.log('=== ALIGNING ALL CSS SELECTORS WITH COMPONENT MARKUP ===');

const stylesPath = path.join(process.cwd(), 'public', 'styles', 'main.css');

const fullCss = `/* ==========================================================================
   APEX LANDSCAPE ? COMPLETE PRODUCTION STYLESHEET
   ========================================================================== */

/* --- 1. Typography Fonts --- */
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

/* --- 2. CSS Variables & Tokens --- */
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
  --container-narrow: 820px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
}

/* --- 3. CSS Reset & Base Defaults --- */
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

img, svg {
  display: block;
  max-width: 100%;
  height: auto;
}

/* --- 4. Global Typography --- */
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
  margin-bottom: 1rem;
  color: var(--color-text-main);
}

.lead {
  font-size: 1.15rem;
  line-height: 1.6;
  color: var(--color-text-secondary);
  max-width: 65ch;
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
  margin-bottom: 0.5rem;
}

.eyebrow-light {
  color: var(--color-sage);
}

/* --- 5. Layout Containers & Sections --- */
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
  padding-block: clamp(3.5rem, 7vw, 6rem);
}

.section-tight {
  padding-block: clamp(2rem, 4vw, 3.5rem);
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

/* --- 6. Header & Navigation --- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-bg-base);
  border-bottom: 1px solid var(--color-border-subtle);
  padding-inline: 1.5rem;
}

.header-container, .header-inner {
  max-width: var(--container-max);
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4.75rem;
}

.brand-link, .header-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-heading);
  font-size: 1.45rem;
  font-weight: 500;
  color: var(--color-evergreen);
  text-decoration: none;
  letter-spacing: -0.01em;
}

.brand-leaf {
  color: var(--color-clay);
}

.primary-nav, .header-nav {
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

.mobile-menu-btn, .menu-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--color-evergreen);
  cursor: pointer;
  padding: 0.5rem;
  font-size: 1.5rem;
}

@media (max-width: 800px) {
  .mobile-menu-btn, .menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .primary-nav, .header-nav {
    display: none;
    position: fixed;
    top: 4.75rem;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--color-bg-light);
    flex-direction: column;
    align-items: flex-start;
    padding: 2.5rem 1.5rem;
    gap: 2rem;
    z-index: 99;
    border-top: 1px solid var(--color-border-subtle);
  }
  .primary-nav.is-open, .header-nav.is-open {
    display: flex;
  }
  .nav-list {
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    gap: 1.25rem;
  }
  .nav-link {
    font-size: 1.35rem;
    padding-block: 0.4rem;
  }
}

/* --- 7. Hero Banner --- */
.hero {
  position: relative;
  padding-block: clamp(4.5rem, 10vw, 8.5rem);
  background-color: var(--color-evergreen);
  color: var(--color-bg-light);
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 820px;
}

.hero h1 {
  color: var(--color-bg-light);
  margin-bottom: 1.25rem;
}

.hero p {
  color: var(--color-sage);
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  line-height: 1.6;
  margin-bottom: 2rem;
  max-width: 65ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  align-items: center;
}

/* --- 8. Buttons & Actions --- */
.btn, .btn-primary, .btn-secondary, .btn-light {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.75rem;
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

.link-arrow {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-weight: 600;
  color: var(--color-clay);
}
.link-arrow:hover {
  text-decoration: underline;
  color: var(--color-clay-dark);
}

/* --- 9. Form Styles & Security Honeypot --- */
/* CRITICAL: Honeypot must remain completely hidden */
.form-field-honeypot,
.sr-only,
[name="honeypot"],
.honeypot-wrap {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  clip: rect(0, 0, 0, 0) !important;
  white-space: nowrap !important;
  border: 0 !important;
  display: none !important;
}

.estimate-form {
  background-color: #FFFFFF;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  padding: clamp(1.5rem, 4vw, 2.5rem);
  box-shadow: 0 4px 20px rgba(23, 59, 48, 0.04);
}

fieldset {
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-sm);
  padding: 1.5rem;
  margin-bottom: 2rem;
}

legend {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  font-weight: 500;
  color: var(--color-evergreen);
  padding-inline: 0.5rem;
}

.form-group, .form-field {
  margin-bottom: 1.5rem;
}

.form-label, label {
  display: block;
  font-weight: 600;
  font-size: 0.95rem;
  margin-bottom: 0.4rem;
  color: var(--color-evergreen);
}

.form-input, .form-textarea, .form-select, input[type="text"], input[type="email"], input[type="tel"], select, textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  font-family: inherit;
  font-size: 1rem;
  border: 1px solid var(--color-border-field);
  border-radius: var(--radius-sm);
  background-color: #FFFFFF;
  color: var(--color-text-main);
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.form-input:focus, .form-textarea:focus, .form-select:focus, input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: var(--color-evergreen);
  box-shadow: 0 0 0 3px rgba(23, 59, 48, 0.15);
}

.form-input.has-error, .form-textarea.has-error, input.has-error {
  border-color: var(--color-error);
}

.field-error {
  color: var(--color-error);
  font-size: 0.85rem;
  margin-top: 0.35rem;
  font-weight: 600;
}

.field-hint, .form-hint {
  color: var(--color-text-secondary);
  font-size: 0.85rem;
  margin-top: 0.35rem;
}

.error-summary {
  background-color: #FDF2F0;
  border-left: 4px solid var(--color-error);
  padding: 1.25rem 1.5rem;
  border-radius: var(--radius-sm);
  margin-bottom: 2rem;
}

.error-summary-title {
  color: var(--color-error);
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.error-summary-list {
  margin: 0;
  padding-left: 1.25rem;
  color: var(--color-error);
}

.checkbox-group, .services-checkbox-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 0.85rem;
  margin-top: 0.75rem;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-text-main);
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: 1.15rem;
  height: 1.15rem;
  accent-color: var(--color-evergreen);
  cursor: pointer;
}

/* --- 10. Breadcrumbs --- */
.breadcrumbs {
  padding-block: 1rem;
  border-bottom: 1px solid var(--color-border-subtle);
  background-color: var(--color-bg-base);
}

.breadcrumbs-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  font-size: 0.875rem;
}

.breadcrumbs-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-secondary);
}

.breadcrumbs-link {
  color: var(--color-evergreen);
  text-decoration: none;
}
.breadcrumbs-link:hover {
  text-decoration: underline;
  color: var(--color-clay);
}

.breadcrumbs-separator {
  color: var(--color-border-subtle);
  user-select: none;
}

/* --- 11. Notice Component --- */
.notice {
  background-color: var(--color-bg-base);
  border-left: 3px solid var(--color-evergreen);
  padding: 1.25rem 1.5rem;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  margin-block: 1.5rem;
}

.notice-warning {
  border-left-color: var(--color-clay);
}

.notice-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-evergreen);
  margin-bottom: 0.25rem;
}

/* --- 12. Accordion (FAQ) --- */
.accordion {
  border-top: 1px solid var(--color-border-subtle);
  margin-block: 2rem;
}

.accordion-item {
  border-bottom: 1px solid var(--color-border-subtle);
}

.accordion-trigger {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 0;
  background: none;
  border: none;
  font-family: var(--font-heading);
  font-size: 1.15rem;
  color: var(--color-evergreen);
  text-align: left;
  cursor: pointer;
}

.accordion-content {
  padding-bottom: 1.25rem;
  color: var(--color-text-secondary);
  font-size: 0.95rem;
}

/* --- 13. CTA Band --- */
.cta-band {
  background-color: var(--color-evergreen);
  color: var(--color-bg-light);
  padding-block: clamp(3.5rem, 6vw, 5rem);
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
  font-size: 1.1rem;
}

/* --- 14. Grids, Cards & Galleries --- */
.grid {
  display: grid;
  gap: 1.75rem;
}

.grid-3 {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.grid-2 {
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
}

.card {
  background-color: var(--color-bg-light);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  padding: 1.75rem;
  transition: transform 250ms ease, box-shadow 250ms ease;
  display: flex;
  flex-direction: column;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(23, 59, 48, 0.08);
}

.card-title {
  margin-bottom: 0.5rem;
  color: var(--color-evergreen);
}

.card p {
  flex: 1 0 auto;
}

.gallery-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2.5rem;
  justify-content: center;
}

.filter-btn {
  padding: 0.5rem 1.25rem;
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

/* --- 15. Footer --- */
.site-footer {
  background-color: var(--color-evergreen);
  color: var(--color-sage);
  padding-block: clamp(3.5rem, 6vw, 5rem) 2rem;
  border-top: 1px solid rgba(169, 185, 163, 0.2);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 3rem;
}

.footer-brand {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  color: var(--color-bg-light);
  margin-bottom: 0.75rem;
}

.footer-heading {
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-bg-light);
  margin-bottom: 1rem;
}

.footer-links {
  list-style: none;
}

.footer-links li {
  margin-bottom: 0.5rem;
}

.footer-link {
  color: var(--color-sage);
  text-decoration: none;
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

/* --- 16. Skip Link --- */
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

fs.writeFileSync(stylesPath, fullCss, 'utf8');
console.log('? Successfully wrote authoritative styles to public/styles/main.css');

console.log('=== COMPLETE ===');
