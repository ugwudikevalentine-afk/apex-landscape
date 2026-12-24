const fs = require('fs');
const path = require('path');

console.log('=== RUNNING ASTRO FIX SCRIPT ===');

// 1. Update astro.config.mjs
const astroConfig = `import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: false }
  }),
  devToolbar: {
    enabled: false
  },
  vite: {
    optimizeDeps: {
      include: ['axobject-query']
    }
  }
});
`;
fs.writeFileSync(path.join(process.cwd(), 'astro.config.mjs'), astroConfig, 'utf8');
console.log('? Updated astro.config.mjs');

// 2. Create public/favicon.svg
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">??</text></svg>`;
fs.writeFileSync(path.join(process.cwd(), 'public', 'favicon.svg'), faviconSvg, 'utf8');
console.log('? Created public/favicon.svg');

// 3. Update BaseLayout.astro with direct CSS imports
const baseLayout = `---
import '../../styles/tokens.css';
import '../../styles/reset.css';
import '../../styles/global.css';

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

    <script src="../../scripts/mobile-menu.ts"></script>
    <script src="../../scripts/scroll-reveals.ts"></script>
  </body>
</html>
`;
fs.writeFileSync(path.join(process.cwd(), 'src', 'components', 'layout', 'BaseLayout.astro'), baseLayout, 'utf8');
console.log('? Updated BaseLayout.astro');

// 4. Scan all pages to ensure no residual SEOHead imports
function cleanPages(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) {
      cleanPages(full);
    } else if (file.endsWith('.astro')) {
      let content = fs.readFileSync(full, 'utf8');
      let changed = false;
      if (content.includes('SEOHead')) {
        content = content.replace(/import SEOHead from [^;]+;?\r?\n?/g, '');
        content = content.replace(/<SEOHead\b[^>]*\/>/g, '');
        content = content.replace(/<SEOHead\b[^>]*>[\s\S]*?<\/SEOHead>/g, '');
        changed = true;
      }
      if (changed) {
        fs.writeFileSync(full, content, 'utf8');
        console.log('? Cleaned SEOHead from:', file);
      }
    }
  }
}
cleanPages(path.join(process.cwd(), 'src', 'pages'));

// 5. Purge all cache directories
const caches = [
  path.join(process.cwd(), '.astro'),
  path.join(process.cwd(), '.vite'),
  path.join(process.cwd(), 'node_modules', '.vite')
];

for (const c of caches) {
  if (fs.existsSync(c)) {
    try {
      fs.rmSync(c, { recursive: true, force: true });
      console.log('? Cleared cache:', path.basename(c));
    } catch(e) {
      console.log('! Cache folder skipped:', c);
    }
  }
}

console.log('=== COMPLETE ===');
