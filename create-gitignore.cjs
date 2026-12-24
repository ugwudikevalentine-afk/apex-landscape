const fs = require('fs');
const path = require('path');

const gitignoreContent = `# Build output
dist/
.astro/
.vercel/

# Dependencies
node_modules/

# Environment variables
.env
.env.*
!.env.example

# Temporary and cache files
.vite/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# OS files
.DS_Store
Thumbs.db
*.log
`;

fs.writeFileSync(path.join(process.cwd(), '.gitignore'), gitignoreContent, 'utf8');
console.log('? Created clean .gitignore');
