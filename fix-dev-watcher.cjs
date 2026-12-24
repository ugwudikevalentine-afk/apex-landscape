const fs = require('fs');
const path = require('path');

console.log('=== CONFIGURING VITE WATCHER & CLEANING BUILD ARTIFACTS ===');

// 1. Update astro.config.mjs with watcher ignore rules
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
    server: {
      watch: {
        ignored: ['**/.vercel/**', '**/dist/**', '**/.astro/**']
      }
    }
  }
});
`;
fs.writeFileSync(path.join(process.cwd(), 'astro.config.mjs'), astroConfig, 'utf8');
console.log('? Updated astro.config.mjs with watcher ignores');

// 2. Remove .vercel and dist folders from local dev directory
const dirsToRemove = [
  path.join(process.cwd(), '.vercel'),
  path.join(process.cwd(), 'dist'),
  path.join(process.cwd(), '.astro')
];

for (const d of dirsToRemove) {
  if (fs.existsSync(d)) {
    try {
      fs.rmSync(d, { recursive: true, force: true });
      console.log('? Cleaned:', path.basename(d));
    } catch (e) {
      console.log('! Could not delete', d, e.message);
    }
  }
}

console.log('=== READY ===');
