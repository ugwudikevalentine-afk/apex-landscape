const fs = require('fs');
const path = require('path');

console.log('=== APPLYING FINAL PRODUCTION POLISH ===');

// 1. UPDATE SVG FAVICON (public/favicon.svg)
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#B87557" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`;
fs.writeFileSync(path.join(process.cwd(), 'public', 'favicon.svg'), faviconSvg, 'utf8');
console.log('? Created public/favicon.svg');

// 2. UPDATE HEADER WITH CLEAN SVG ICON (src/components/global/Header.astro)
const headerContent = `---
const currentPath = Astro.url.pathname;
---
<header class="site-header">
  <div class="header-inner">
    <a href="/" class="brand-link" aria-label="Apex Landscape Home">
      <svg class="brand-leaf-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B87557" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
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
console.log('? Updated Header.astro with vector leaf icon');

// 3. UPDATE FOOTER WITH FULL SEMANTIC LINKS (src/components/global/Footer.astro)
const footerContent = `---
const currentYear = new Date().getFullYear();
---
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand-col">
        <a href="/" class="footer-brand" style="display:inline-flex; align-items:center; gap:0.5rem; text-decoration:none;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A9B9A3" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
          <span>Apex Landscape</span>
        </a>
        <p style="color: var(--color-sage); margin-top: 0.75rem; max-width: 32ch; font-size: 0.95rem; line-height: 1.55;">
          Demonstration residential landscape architecture, stonework, and seasonal property management.
        </p>
      </div>

      <div>
        <h3 class="footer-heading">Services</h3>
        <ul class="footer-links">
          <li><a href="/services/landscaping" class="footer-link">Estate Landscaping</a></li>
          <li><a href="/services/hardscaping" class="footer-link">Custom Stonework</a></li>
          <li><a href="/services/snow-removal" class="footer-link">Winter Snow Care</a></li>
          <li><a href="/services" class="footer-link">All Services</a></li>
        </ul>
      </div>

      <div>
        <h3 class="footer-heading">Company</h3>
        <ul class="footer-links">
          <li><a href="/about" class="footer-link">About Our Practice</a></li>
          <li><a href="/inspiration" class="footer-link">Inspiration Gallery</a></li>
          <li><a href="/estimate" class="footer-link">Request Estimate</a></li>
          <li><a href="/privacy" class="footer-link">Privacy Policy</a></li>
        </ul>
      </div>

      <div>
        <h3 class="footer-heading">Project Status</h3>
        <p style="color: var(--color-sage); font-size: 0.9rem; line-height: 1.55; margin-bottom: 0.75rem;">
          This is an engineering demonstration website showcasing modern full-stack web standards, accessibility, and conversion architecture.
        </p>
        <span class="eyebrow" style="color: var(--color-sage); font-size: 0.75rem;">Status: Demo Mode Active</span>
      </div>
    </div>

    <div class="footer-bottom">
      <div>&copy; {currentYear} Apex Landscape (Demonstration Project). All rights reserved.</div>
      <div>Demonstration website. Inactive business identity.</div>
    </div>
  </div>
</footer>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'components', 'global', 'Footer.astro'), footerContent, 'utf8');
console.log('? Updated Footer.astro');

// 4. POLISH SERVICE DETAIL PAGES (Landscaping, Hardscaping, Snow Removal)
const landscapingContent = `---
import BaseLayout from '../../components/layout/BaseLayout.astro';
---
<BaseLayout title="Residential Landscaping & Garden Design" description="Architectural planting plans, perennial borders, and soil rejuvenation for residential grounds.">
  <div class="breadcrumbs">
    <div class="container">
      <ul class="breadcrumbs-list">
        <li><a href="/" class="breadcrumbs-link">Home</a></li>
        <li class="breadcrumbs-separator">/</li>
        <li><a href="/services" class="breadcrumbs-link">Services</a></li>
        <li class="breadcrumbs-separator">/</li>
        <li class="breadcrumbs-item" aria-current="page">Landscaping & Garden Design</li>
      </ul>
    </div>
  </div>

  <section class="section bg-light-ivory">
    <div class="container-narrow">
      <span class="eyebrow">Service Discipline 01</span>
      <h1>Residential Landscaping & Garden Design</h1>
      <p class="lead">Thoughtful planting plans, perennial borders, hedge boundaries, and soil management tailored to your local micro-climate.</p>

      <h2>Our Horticultural Methodology</h2>
      <p>A flourishing landscape starts beneath the surface. We conduct thorough soil composition and sun trajectory assessments before selecting plant varieties, ensuring deep root establishment and resilience across changing seasons.</p>

      <div class="grid grid-2" style="margin-block: 2.5rem;">
        <div class="card">
          <h3 class="card-title">Native & Perennial Borders</h3>
          <p>Layered floral and foliage compositions that provide continuous color, pollinator support, and low water demand.</p>
        </div>
        <div class="card">
          <h3 class="card-title">Privacy Screening & Hedging</h3>
          <p>Architectural evergreen borders, hornbeams, and structured boxwood hedging for natural boundary definition.</p>
        </div>
      </div>

      <h2>Frequently Asked Questions</h2>
      <div class="accordion">
        <div class="accordion-item">
          <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-1">
            <span>What is the typical timeline for a garden installation?</span>
            <span aria-hidden="true">+</span>
          </button>
          <div id="faq-1" class="accordion-content" hidden>
            <p>Most residential garden installations span 2 to 4 weeks depending on site grading, soil preparation, and planting scale. We provide an exact project schedule during consultation.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-2">
            <span>How do you select plants for specific soil types?</span>
            <span aria-hidden="true">+</span>
          </button>
          <div id="faq-2" class="accordion-content" hidden>
            <p>We test soil pH, drainage rate, and sun exposure before recommending species. Native and climate-adapted selections are prioritized for long-term health.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="container cta-inner">
      <h2>Plan Your Garden Transformation</h2>
      <p>Schedule a consultation to discuss your planting goals and receive an itemized estimate.</p>
      <a href="/estimate" class="btn btn-primary">Request an Estimate</a>
    </div>
  </section>

  <script is:inline src="/scripts/accordion.js"></script>
</BaseLayout>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', 'services', 'landscaping.astro'), landscapingContent, 'utf8');
console.log('? Updated landscaping.astro');

const hardscapingContent = `---
import BaseLayout from '../../components/layout/BaseLayout.astro';
---
<BaseLayout title="Custom Hardscaping & Stonework" description="Natural flagstone terraces, retaining walls, steps, and outdoor living masonry.">
  <div class="breadcrumbs">
    <div class="container">
      <ul class="breadcrumbs-list">
        <li><a href="/" class="breadcrumbs-link">Home</a></li>
        <li class="breadcrumbs-separator">/</li>
        <li><a href="/services" class="breadcrumbs-link">Services</a></li>
        <li class="breadcrumbs-separator">/</li>
        <li class="breadcrumbs-item" aria-current="page">Custom Hardscaping & Stonework</li>
      </ul>
    </div>
  </div>

  <section class="section bg-light-ivory">
    <div class="container-narrow">
      <span class="eyebrow">Service Discipline 02</span>
      <h1>Custom Hardscaping & Stonework</h1>
      <p class="lead">Structural stone terraces, retaining walls, outdoor kitchens, walkways, and masonry engineered on frost-durable gravel base systems.</p>

      <h2>Engineered for Frost Durability</h2>
      <p>True stonework longevity relies on structural base depth and water management. Our masonry installations feature geotextile separation, compacted crushed aggregate bases, and concealed sub-surface drainage to prevent shifting and frost heave.</p>

      <div class="grid grid-2" style="margin-block: 2.5rem;">
        <div class="card">
          <h3 class="card-title">Flagstone & Paver Patios</h3>
          <p>Hand-dressed thermal bluestone, granite, and permeable paver surfaces set with polymeric or mortared joints.</p>
        </div>
        <div class="card">
          <h3 class="card-title">Structural Retaining Walls</h3>
          <p>Engineered fieldstone and dry-stack limestone retaining systems designed for slope stabilization and grade transitions.</p>
        </div>
      </div>

      <h2>Frequently Asked Questions</h2>
      <div class="accordion">
        <div class="accordion-item">
          <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-h1">
            <span>What base depth do you excavate for stone patios?</span>
            <span aria-hidden="true">+</span>
          </button>
          <div id="faq-h1" class="accordion-content" hidden>
            <p>We excavate 8 to 12 inches for pedestrian patios and 12 to 18 inches for driveways, backfilling with crushed angular stone compacted in mechanical lifts.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-h2">
            <span>Do you provide natural stone samples prior to construction?</span>
            <span aria-hidden="true">+</span>
          </button>
          <div id="faq-h2" class="accordion-content" hidden>
            <p>Yes. We bring physical stone samples (bluestone, limestone, fieldstone, granite) to your site so you can view textures and colors under your property's natural lighting.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="container cta-inner">
      <h2>Build an Enduring Stone Environment</h2>
      <p>Connect with our team to explore stonework concepts and receive a comprehensive project estimate.</p>
      <a href="/estimate" class="btn btn-primary">Request an Estimate</a>
    </div>
  </section>

  <script is:inline src="/scripts/accordion.js"></script>
</BaseLayout>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', 'services', 'hardscaping.astro'), hardscapingContent, 'utf8');
console.log('? Updated hardscaping.astro');

const snowRemovalContent = `---
import BaseLayout from '../../components/layout/BaseLayout.astro';
---
<BaseLayout title="Winter Property Care & Snow Management" description="Scheduled residential snow clearance for private lanes, driveways, and pedestrian access.">
  <div class="breadcrumbs">
    <div class="container">
      <ul class="breadcrumbs-list">
        <li><a href="/" class="breadcrumbs-link">Home</a></li>
        <li class="breadcrumbs-separator">/</li>
        <li><a href="/services" class="breadcrumbs-link">Services</a></li>
        <li class="breadcrumbs-separator">/</li>
        <li class="breadcrumbs-item" aria-current="page">Winter Property Care</li>
      </ul>
    </div>
  </div>

  <section class="section bg-light-ivory">
    <div class="container-narrow">
      <span class="eyebrow">Service Discipline 03</span>
      <h1>Winter Property Care & Snow Management</h1>
      <p class="lead">Seasonal clearing for private driveways, access lanes, and pedestrian steps, paired with surface-safe de-icing treatments.</p>

      <h2>Seasonal Service Scope & Protocols</h2>
      <p>Our seasonal winter contracts provide scheduled snow management for residential properties. We pre-stake driveway edges in autumn, utilize non-abrasive poly-blade equipment to protect stone surfaces, and apply pet-safe melting compounds.</p>

      <div class="grid grid-2" style="margin-block: 2.5rem;">
        <div class="card">
          <h3 class="card-title">Driveway & Lane Clearance</h3>
          <p>Scheduled mechanical clearing for residential access lanes, turning circles, and garage aprons.</p>
        </div>
        <div class="card">
          <h3 class="card-title">Walkway & Step Stewardship</h3>
          <p>Hand-clearing and calcium chloride application for delicate flagstone entryways, steps, and porch landings.</p>
        </div>
      </div>

      <h2>Frequently Asked Questions</h2>
      <div class="accordion">
        <div class="accordion-item">
          <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-s1">
            <span>How are stone surfaces protected during plowing?</span>
            <span aria-hidden="true">+</span>
          </button>
          <div id="faq-s1" class="accordion-content" hidden>
            <p>We equip all blades with polyurethane edges to prevent scratching on natural stone and decorative paver surfaces.</p>
          </div>
        </div>
        <div class="accordion-item">
          <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-s2">
            <span>What de-icing agents are utilized?</span>
            <span aria-hidden="true">+</span>
          </button>
          <div id="faq-s2" class="accordion-content" hidden>
            <p>We use premium calcium chloride and magnesium blends that are gentle on masonry mortar, safe for adjacent turf, and friendly for household pets.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="container cta-inner">
      <h2>Secure Winter Property Stewardship</h2>
      <p>Reserve seasonal winter coverage for your residential driveway and walkways.</p>
      <a href="/estimate" class="btn btn-primary">Request an Estimate</a>
    </div>
  </section>

  <script is:inline src="/scripts/accordion.js"></script>
</BaseLayout>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', 'services', 'snow-removal.astro'), snowRemovalContent, 'utf8');
console.log('? Updated snow-removal.astro');

// 5. UPDATE PRIVACY POLICY (src/pages/privacy.astro)
const privacyContent = `---
import BaseLayout from '../components/layout/BaseLayout.astro';
---
<BaseLayout title="Privacy Policy" description="Information regarding data collection, demonstration mode, and transmission standards.">
  <section class="section bg-light-ivory">
    <div class="container-narrow">
      <span class="eyebrow">Data Transparency</span>
      <h1>Privacy Policy</h1>
      <p class="lead">Apex Landscape is committed to respecting your privacy and handling demonstration inquiries with complete transparency.</p>

      <h2>1. Demonstration Mode Notice</h2>
      <p>Apex Landscape respects your privacy. Form information is not sold. In configured mode, details are shared with Resend only as necessary to process your estimate request. In demonstration mode, information is not transmitted.</p>

      <h2>2. Information Collection</h2>
      <p>When you fill out our estimate request form, you provide your name, email address, and optional project parameters. In active demonstration mode, this information remains strictly client-side and is not recorded to any persistent database.</p>

      <h2>3. Analytics & Third-Party Trackers</h2>
      <p>This website employs zero commercial trackers, advertising pixels, or third-party behavioral analytics. All typography files (Fraunces and Manrope) are self-hosted directly from our server origin.</p>

      <h2>4. Inquiries & Contact</h2>
      <p>If you have questions regarding this technical demonstration, please visit the <a href="/about" style="text-decoration: underline; color: var(--color-clay);">About Page</a> or submit an estimate consultation request.</p>
    </div>
  </section>
</BaseLayout>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', 'privacy.astro'), privacyContent, 'utf8');
console.log('? Updated privacy.astro');

console.log('=== COMPLETE ===');
