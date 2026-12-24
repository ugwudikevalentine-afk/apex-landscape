const fs = require('fs');
const path = require('path');

console.log('=== DEPLOYING COMPLETE STATIC STYLESHEET ===');

// 1. Ensure public/styles directory exists
const stylesDir = path.join(process.cwd(), 'public', 'styles');
if (!fs.existsSync(stylesDir)) {
  fs.mkdirSync(stylesDir, { recursive: true });
}

// 2. Generate comprehensive static stylesheet
const mainCss = `/* ==========================================================================
   APEX LANDSCAPE ? AUTHORITATIVE STYLESHEET (STATIC)
   ========================================================================== */

/* --- Font Faces --- */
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

/* --- Design Tokens --- */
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
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
}

/* --- CSS Reset --- */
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

img, svg {
  display: block;
  max-width: 100%;
  height: auto;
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
  margin-bottom: 1rem;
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

/* --- Layout & Containers --- */
.container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: 1.5rem;
}

.container-narrow {
  width: 100%;
  max-width: 800px;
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

/* --- Header & Navigation --- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-bg-base);
  border-bottom: 1px solid var(--color-border-subtle);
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
  font-family: var(--font-heading);
  font-size: 1.35rem;
  font-weight: 500;
  color: var(--color-evergreen);
  text-decoration: none;
}

.brand-leaf {
  color: var(--color-clay);
}

.primary-nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-list {
  display: flex;
  align-items: center;
  list-style: none;
  gap: 1.5rem;
}

.nav-link {
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-evergreen);
  text-decoration: none;
  padding: 0.25rem 0;
  position: relative;
  transition: color 150ms ease;
}

.nav-link:hover, .nav-link:focus-visible {
  color: var(--color-clay);
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--color-clay);
  border-radius: 1px;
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
    top: 4.5rem;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--color-bg-light);
    flex-direction: column;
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
    gap: 1rem;
  }
  .nav-link {
    font-size: 1.25rem;
    padding-block: 0.5rem;
  }
}

/* --- Hero Section --- */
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
  max-width: 780px;
}

.hero h1 {
  color: var(--color-bg-light);
  margin-bottom: 1rem;
}

.hero p {
  color: var(--color-sage);
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  line-height: 1.55;
  margin-bottom: 1.5rem;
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
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 150ms ease;
}

.btn-primary {
  background-color: var(--color-clay);
  color: #FFFFFF;
}
.btn-primary:hover, .btn-primary:focus-visible {
  background-color: var(--color-clay-dark);
  color: #FFFFFF;
}

.btn-secondary {
  background-color: transparent;
  color: var(--color-evergreen);
  border-color: var(--color-evergreen);
}
.btn-secondary:hover, .btn-secondary:focus-visible {
  background-color: var(--color-evergreen);
  color: var(--color-bg-light);
}

.btn-light {
  background-color: transparent;
  color: var(--color-bg-light);
  border-color: var(--color-sage);
}
.btn-light:hover, .btn-light:focus-visible {
  background-color: var(--color-sage);
  color: var(--color-evergreen);
}

/* --- Breadcrumbs --- */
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

/* --- Notice Component --- */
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

/* --- Accordion (FAQ) --- */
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

/* --- CTA Band --- */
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
}

.cta-band p {
  color: var(--color-sage);
  margin-bottom: 2rem;
}

/* --- Grids & Cards --- */
.grid {
  display: grid;
  gap: 1.5rem;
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
  padding: 1.5rem;
  transition: transform 250ms ease, box-shadow 250ms ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(23, 59, 48, 0.08);
}

.card-title {
  margin-bottom: 0.5rem;
  color: var(--color-evergreen);
}

/* --- Gallery Filters --- */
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

/* --- Form Styles --- */
.form-group {
  margin-bottom: 1.5rem;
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
  padding: 0.75rem 1rem;
  font-family: inherit;
  font-size: 1rem;
  border: 1px solid var(--color-border-field);
  border-radius: var(--radius-sm);
  background-color: #FFFFFF;
  color: var(--color-text-main);
  transition: border-color 150ms ease;
}

.form-input:focus, .form-textarea:focus, .form-select:focus {
  outline: none;
  border-color: var(--color-evergreen);
  box-shadow: 0 0 0 3px rgba(23, 59, 48, 0.15);
}

.form-input.has-error, .form-textarea.has-error {
  border-color: var(--color-error);
}

.field-error {
  color: var(--color-error);
  font-size: 0.85rem;
  margin-top: 0.35rem;
  font-weight: 500;
}

.field-hint {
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

/* --- Skip Link --- */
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

fs.writeFileSync(path.join(stylesDir, 'main.css'), mainCss, 'utf8');
console.log('? Created public/styles/main.css');

// 3. Update BaseLayout.astro to directly reference /styles/main.css
const baseLayoutPath = path.join(process.cwd(), 'src', 'components', 'layout', 'BaseLayout.astro');
const baseLayoutContent = `---
import Header from '../global/Header.astro';
import Footer from '../global/Footer.astro';

interface Props {
  title: string;
  description?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  canonicalUrl?: string;
  noindex?: boolean;
}

const {
  title,
  description = 'Demonstration residential landscape architecture, stonework, and winter property management for discerning US homeowners.',
  ogType = 'website',
  ogImage = '/images/og-default.jpg',
  canonicalUrl = Astro.url.href,
  noindex = false,
} = Astro.props;

const siteTitle = title === 'Apex Landscape' ? title : \`\${title} | Apex Landscape\`;
const siteUrl = 'https://apex-landscape-demo.vercel.app';
const fullCanonical = canonicalUrl.startsWith('http') ? canonicalUrl : \`\${siteUrl}\${canonicalUrl}\`;

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  'name': 'Apex Landscape',
  'url': siteUrl,
  'description': 'Demonstration website for high-end residential landscaping, stonework, and seasonal property management.',
  'knowsAbout': [
    'Residential Landscape Design',
    'Custom Stone Masonry and Hardscaping',
    'Outdoor Living Environments',
    'Seasonal Snow and Ice Management'
  ]
};
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{siteTitle}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={fullCanonical} />

    {noindex ? (
      <meta name="robots" content="noindex, follow" />
    ) : (
      <meta name="robots" content="index, follow" />
    )}

    <!-- Open Graph -->
    <meta property="og:title" content={siteTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content={ogType} />
    <meta property="og:url" content={fullCanonical} />
    <meta property="og:site_name" content="Apex Landscape" />
    <meta property="og:locale" content="en_US" />

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={siteTitle} />
    <meta name="twitter:description" content={description} />

    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

    <!-- Direct Static Stylesheet -->
    <link rel="stylesheet" href="/styles/main.css" />

    <!-- Schema.org JSON-LD -->
    <script type="application/ld+json" set:html={JSON.stringify(orgSchema)} />

    <!-- Client detection flag -->
    <script is:inline>
      document.documentElement.classList.add('js-enabled');
    </script>
  </head>
  <body class="site-body">
    <a href="#main-content" class="skip-to-content">Skip to main content</a>
    <Header />
    <main id="main-content" class="site-main" tabindex="-1">
      <slot />
    </main>
    <Footer />

    <script is:inline src="/scripts/mobile-menu.js"></script>
    <script is:inline src="/scripts/scroll-reveals.js"></script>
  </body>
</html>
`;
fs.writeFileSync(baseLayoutPath, baseLayoutContent, 'utf8');
console.log('? Updated BaseLayout.astro with <link rel="stylesheet" href="/styles/main.css" />');

console.log('=== COMPLETE ===');
