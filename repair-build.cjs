const fs = require('fs');
const path = require('path');

console.log('=== REPAIRING BUILD FOR WINDOWS VIRTUAL STYLES ===');

// 1. Ensure global.css contains all styling for pages and components
const globalCss = `/* ==========================================================================
   APEX LANDSCAPE ? GLOBAL & COMPONENT STYLES
   ========================================================================== */

/* Layout & Typography Defaults */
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
h4 { font-size: 1.25rem; font-family: var(--font-body, 'Manrope', sans-serif); font-weight: 600; }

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

/* Container */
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

/* Sections */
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

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-bg-base, #F7F4EC);
  border-block-end: 1px solid var(--color-border-subtle, #DDD8CD);
  transition: box-shadow var(--duration-fast, 150ms) ease;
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

/* Hero Section */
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

/* Buttons */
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

/* Grids & Cards */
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

/* Notice Component */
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

/* Form Styles */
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

/* Footer */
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

/* Accessibility Skip Link */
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
fs.writeFileSync(path.join(process.cwd(), 'src', 'styles', 'global.css'), globalCss, 'utf8');
console.log('? Consolidated global.css');

// 2. Strip any scoped <style> tags from all pages in src/pages to eliminate Vite virtual module collisions
function stripPageStyles(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) {
      stripPageStyles(full);
    } else if (file.endsWith('.astro')) {
      let content = fs.readFileSync(full, 'utf8');
      if (content.includes('<style')) {
        content = content.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
        fs.writeFileSync(full, content, 'utf8');
        console.log('? Cleaned virtual style block from:', path.relative(process.cwd(), full));
      }
    }
  }
}
stripPageStyles(path.join(process.cwd(), 'src', 'pages'));

// 3. Clear all build caches
const caches = [
  path.join(process.cwd(), '.astro'),
  path.join(process.cwd(), '.vite'),
  path.join(process.cwd(), 'dist'),
  path.join(process.cwd(), 'node_modules', '.vite')
];

for (const c of caches) {
  if (fs.existsSync(c)) {
    try {
      fs.rmSync(c, { recursive: true, force: true });
      console.log('? Purged:', path.basename(c));
    } catch(e) {}
  }
}

console.log('=== COMPLETE ===');
