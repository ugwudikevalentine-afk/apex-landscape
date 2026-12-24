import { defineConfig } from 'astro/config';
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
