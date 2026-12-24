const fs = require('fs');
const path = require('path');

console.log('=== CONSOLIDATING ALL STYLES INTO STATIC CSS ===');

// 1. Comprehensive global & component stylesheet
const comprehensiveCss = `/* ==========================================================================
   APEX LANDSCAPE ? COMPLETE GLOBAL & COMPONENT STYLES
   ========================================================================== */

/* --- Layout & Base Defaults --- */
html {
  font-family: var(--font-body, 'Manrope', system-ui, sans-serif);
  font-size: var(--text-base, 17px);
  line-height: var(--leading-normal, 1.55);
  color: var(--color-text-main, #0F2821);
  background-color: var(--color-bg-light, #FDFAF3);
  text-rendering: optimizeLegibility;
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

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading, 'Fraunces', Georgia, serif);
  font-weight: 400;
  line-height: var(--leading-tight, 1.2);
  color: var(--color-evergreen, #173B30);
  margin-block-end: var(--space-4, 1rem);
}

h1 { font-size: clamp(2.25rem, 5vw, 3.5rem); letter-spacing: -0.02em; }
h2 { font-size: clamp(1.75rem, 3.5vw, 2.5rem); letter-spacing: -0.015em; }
h3 { font-size: clamp(1.25rem, 2.5vw, 1.75rem); }
h4 { font-size: 1.2rem; font-family: var(--font-body, 'Manrope', sans-serif); font-weight: 600; }

p {
  margin-block-end: var(--space-4, 1rem);
  color: var(--color-text-main, #0F2821);
}

.lead {
  font-size: 1.15rem;
  line-height: 1.6;
  color: var(--color-text-secondary, #4A5D53);
  max-width: 65ch;
}

.sublead {
  font-size: 1.05rem;
  color: var(--color-text-secondary, #4A5D53);
  max-width: 60ch;
}

.eyebrow {
  display: inline-block;
  font-family: var(--font-body, 'Manrope', sans-serif);
  font-size: 0.825rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-clay, #B87557);
  margin-block-end: var(--space-2, 0.5rem);
}

.eyebrow-light {
  color: var(--color-sage, #A9B9A3);
}

/* --- Containers & Sections --- */
.container {
  width: 100%;
  max-width: var(--container-max, 1200px);
  margin-inline: auto;
  padding-inline: var(--space-6, 1.5rem);
}

.container-narrow {
  width: 100%;
  max-width: 800px;
  margin-inline: auto;
  padding-inline: var(--space-6, 1.5rem);
}

.section {
  padding-block: clamp(3.5rem, 7vw, 6rem);
}

.section-tight {
  padding-block: clamp(2rem, 4vw, 3.5rem);
}

.bg-ivory { background-color: var(--color-bg-base, #F7F4EC); }
.bg-light-ivory { background-color: var(--color-bg-light, #FDFAF3); }
.bg-evergreen {
  background-color: var(--color-evergreen, #173B30);
  color: var(--color-bg-light, #FDFAF3);
}
.bg-evergreen h1, .bg-evergreen h2, .bg-evergreen h3, .bg-evergreen p {
  color: var(--color-bg-light, #FDFAF3);
}
.bg-evergreen .lead, .bg-evergreen .sublead {
  color: var(--color-sage, #A9B9A3);
}

/* --- Header & Navigation --- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-bg-base, #F7F4EC);
  border-block-end: 1px solid var(--color-border-subtle, #DDD8CD);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4.5rem;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-heading, 'Fraunces', serif);
  font-size: 1.35rem;
  font-weight: 500;
  color: var(--color-evergreen, #173B30);
  text-decoration: none;
  letter-spacing: -0.01em;
}

.brand-leaf {
  color: var(--color-clay, #B87557);
}

.primary-nav {
  display: flex;
  align-items: center;
  gap: var(--space-6, 1.5rem);
}

.nav-list {
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: var(--space-6, 1.5rem);
}

.nav-link {
  font-family: var(--font-body, 'Manrope', sans-serif);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-evergreen, #173B30);
  text-decoration: none;
  padding: 0.25rem 0;
  position: relative;
  transition: color var(--duration-fast, 150ms) ease;
}

.nav-link:hover, .nav-link:focus-visible {
  color: var(--color-clay, #B87557);
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--color-clay, #B87557);
  border-radius: 1px;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: var(--color-evergreen, #173B30);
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
    top: 4.5rem;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--color-bg-light, #FDFAF3);
    flex-direction: column;
    padding: 2rem 1.5rem;
    gap: 1.5rem;
    z-index: 99;
    border-top: 1px solid var(--color-border-subtle, #DDD8CD);
  }
  .primary-nav.is-open {
    display: flex;
  }
  .nav-list {
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    gap: 1rem;
  }
  .nav-link {
    font-size: 1.25rem;
    padding-block: 0.5rem;
  }
}

/* --- Hero Banner --- */
.hero {
  position: relative;
  padding-block: clamp(4.5rem, 10vw, 8.5rem);
  background-color: var(--color-evergreen, #173B30);
  color: var(--color-bg-light, #FDFAF3);
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 780px;
}

.hero h1 {
  color: var(--color-bg-light, #FDFAF3);
  margin-block-end: var(--space-4, 1rem);
}

.hero p {
  color: var(--color-sage, #A9B9A3);
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  line-height: 1.55;
  margin-block-end: var(--space-6, 1.5rem);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
}

/* --- Buttons --- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.75rem;
  font-family: var(--font-body, 'Manrope', sans-serif);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: var(--radius-sm, 4px);
  cursor: pointer;
  border: 1px solid transparent;
  transition: all var(--duration-fast, 150ms) ease;
}

.btn-primary {
  background-color: var(--color-clay, #B87557);
  color: #FFFFFF;
}
.btn-primary:hover, .btn-primary:focus-visible {
  background-color: var(--color-clay-dark, #8C472A);
  color: #FFFFFF;
}

.btn-secondary {
  background-color: transparent;
  color: var(--color-evergreen, #173B30);
  border-color: var(--color-evergreen, #173B30);
}
.btn-secondary:hover, .btn-secondary:focus-visible {
  background-color: var(--color-evergreen, #173B30);
  color: var(--color-bg-light, #FDFAF3);
}

.btn-light {
  background-color: transparent;
  color: var(--color-bg-light, #FDFAF3);
  border-color: var(--color-sage, #A9B9A3);
}
.btn-light:hover, .btn-light:focus-visible {
  background-color: var(--color-sage, #A9B9A3);
  color: var(--color-evergreen, #173B30);
}

/* --- Breadcrumbs --- */
.breadcrumbs {
  padding-block: 1rem;
  border-block-end: 1px solid var(--color-border-subtle, #DDD8CD);
  background-color: var(--color-bg-base, #F7F4EC);
}

.breadcrumbs-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 0.875rem;
}

.breadcrumbs-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-secondary, #4A5D53);
}

.breadcrumbs-link {
  color: var(--color-evergreen, #173B30);
  text-decoration: none;
}
.breadcrumbs-link:hover {
  text-decoration: underline;
  color: var(--color-clay, #B87557);
}

.breadcrumbs-separator {
  color: var(--color-border-subtle, #DDD8CD);
  user-select: none;
}

/* --- Notice Component --- */
.notice {
  background-color: var(--color-bg-base, #F7F4EC);
  border-left: 3px solid var(--color-evergreen, #173B30);
  padding: 1.25rem 1.5rem;
  border-radius: 0 var(--radius-sm, 4px) var(--radius-sm, 4px) 0;
  margin-block: 1.5rem;
}

.notice-warning {
  border-left-color: var(--color-clay, #B87557);
}

.notice-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-evergreen, #173B30);
  margin-block-end: 0.25rem;
}

/* --- Accordion (FAQ) --- */
.accordion {
  border-block-start: 1px solid var(--color-border-subtle, #DDD8CD);
  margin-block: 2rem;
}

.accordion-item {
  border-block-end: 1px solid var(--color-border-subtle, #DDD8CD);
}

.accordion-trigger {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 0;
  background: none;
  border: none;
  font-family: var(--font-heading, 'Fraunces', serif);
  font-size: 1.15rem;
  color: var(--color-evergreen, #173B30);
  text-align: left;
  cursor: pointer;
}

.accordion-content {
  padding-block-end: 1.25rem;
  color: var(--color-text-secondary, #4A5D53);
  font-size: 0.95rem;
}

/* --- CTA Band --- */
.cta-band {
  background-color: var(--color-evergreen, #173B30);
  color: var(--color-bg-light, #FDFAF3);
  padding-block: clamp(3.5rem, 6vw, 5rem);
  text-align: center;
}

.cta-inner {
  max-width: 680px;
  margin-inline: auto;
}

.cta-band h2 {
  color: var(--color-bg-light, #FDFAF3);
}

.cta-band p {
  color: var(--color-sage, #A9B9A3);
  margin-block-end: 2rem;
}

/* --- Grids & Cards --- */
.grid {
  display: grid;
  gap: var(--space-6, 1.5rem);
}

.grid-3 {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.grid-2 {
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
}

.card {
  background-color: var(--color-bg-light, #FDFAF3);
  border: 1px solid var(--color-border-subtle, #DDD8CD);
  border-radius: var(--radius-md, 8px);
  padding: var(--space-6, 1.5rem);
  transition: transform var(--duration-base, 250ms) ease, box-shadow var(--duration-base, 250ms) ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(23, 59, 48, 0.08);
}

.card-title {
  margin-block-end: 0.5rem;
  color: var(--color-evergreen, #173B30);
}

/* --- Gallery Filters --- */
.gallery-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-block-end: 2.5rem;
  justify-content: center;
}

.filter-btn {
  padding: 0.5rem 1.25rem;
  border-radius: 9999px;
  background-color: var(--color-bg-base, #F7F4EC);
  border: 1px solid var(--color-border-subtle, #DDD8CD);
  font-family: var(--font-body, 'Manrope', sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-secondary, #4A5D53);
  cursor: pointer;
  transition: all var(--duration-fast, 150ms) ease;
}

.filter-btn:hover, .filter-btn.active {
  background-color: var(--color-evergreen, #173B30);
  color: #FFFFFF;
  border-color: var(--color-evergreen, #173B30);
}

/* --- Form Styles --- */
.form-group {
  margin-block-end: 1.5rem;
}

.form-label {
  display: block;
  font-weight: 600;
  font-size: 0.95rem;
  margin-block-end: 0.4rem;
  color: var(--color-evergreen, #173B30);
}

.form-input, .form-textarea, .form-select {
  width: 100%;
  padding: 0.75rem 1rem;
  font-family: inherit;
  font-size: 1rem;
  border: 1px solid #958C7C;
  border-radius: var(--radius-sm, 4px);
  background-color: #FFFFFF;
  color: var(--color-text-main, #0F2821);
  transition: border-color var(--duration-fast, 150ms) ease;
}

.form-input:focus, .form-textarea:focus, .form-select:focus {
  outline: none;
  border-color: var(--color-evergreen, #173B30);
  box-shadow: 0 0 0 3px rgba(23, 59, 48, 0.15);
}

.form-input.has-error, .form-textarea.has-error {
  border-color: #9C3D2E;
}

.field-error {
  color: #9C3D2E;
  font-size: 0.85rem;
  margin-top: 0.35rem;
  font-weight: 500;
}

.field-hint {
  color: var(--color-text-secondary, #4A5D53);
  font-size: 0.85rem;
  margin-top: 0.35rem;
}

.error-summary {
  background-color: #FDF2F0;
  border-left: 4px solid #9C3D2E;
  padding: 1.25rem 1.5rem;
  border-radius: var(--radius-sm, 4px);
  margin-block-end: 2rem;
}

.error-summary-title {
  color: #9C3D2E;
  font-weight: 700;
  margin-block-end: 0.5rem;
}

.error-summary-list {
  margin: 0;
  padding-left: 1.25rem;
  color: #9C3D2E;
}

.checkbox-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.95rem;
  cursor: pointer;
}

/* --- Footer --- */
.site-footer {
  background-color: var(--color-evergreen, #173B30);
  color: var(--color-sage, #A9B9A3);
  padding-block: clamp(3.5rem, 6vw, 5rem) 2rem;
  border-block-start: 1px solid rgba(169, 185, 163, 0.2);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  gap: var(--space-8, 2rem);
  margin-block-end: 3rem;
}

.footer-brand {
  font-family: var(--font-heading, 'Fraunces', serif);
  font-size: 1.5rem;
  color: var(--color-bg-light, #FDFAF3);
  margin-block-end: 0.75rem;
}

.footer-heading {
  font-family: var(--font-body, 'Manrope', sans-serif);
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-bg-light, #FDFAF3);
  margin-block-end: 1rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-block-end: 0.5rem;
}

.footer-link {
  color: var(--color-sage, #A9B9A3);
  text-decoration: none;
  transition: color var(--duration-fast, 150ms) ease;
}

.footer-link:hover, .footer-link:focus-visible {
  color: var(--color-bg-light, #FDFAF3);
}

.footer-bottom {
  border-block-start: 1px solid rgba(169, 185, 163, 0.15);
  padding-block-start: 2rem;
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

/* --- Accessibility Skip Link --- */
.skip-to-content {
  position: absolute;
  top: -100px;
  left: 1rem;
  background: var(--color-evergreen, #173B30);
  color: #FFFFFF;
  padding: 0.75rem 1.5rem;
  z-index: 999;
  text-decoration: none;
  font-weight: 600;
  border-radius: var(--radius-sm, 4px);
}

.skip-to-content:focus {
  top: 1rem;
}
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'styles', 'global.css'), comprehensiveCss, 'utf8');
console.log('? Wrote comprehensive static CSS to src/styles/global.css');

// 2. Recursively strip <style> blocks from ALL .astro files across src/
function cleanAstroStyles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      cleanAstroStyles(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.astro')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('<style')) {
        content = content.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('? Cleaned virtual style from:', path.relative(process.cwd(), fullPath));
      }
    }
  }
}
cleanAstroStyles(path.join(process.cwd(), 'src'));

// 3. Clear all caches
const cacheDirs = [
  path.join(process.cwd(), '.astro'),
  path.join(process.cwd(), '.vite'),
  path.join(process.cwd(), 'dist'),
  path.join(process.cwd(), 'node_modules', '.vite')
];

for (const dir of cacheDirs) {
  if (fs.existsSync(dir)) {
    try {
      fs.rmSync(dir, { recursive: true, force: true });
      console.log('? Purged cache:', path.basename(dir));
    } catch(e) {}
  }
}

console.log('=== COMPLETE ===');
