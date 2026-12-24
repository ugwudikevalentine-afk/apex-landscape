const fs = require('fs');
const path = require('path');

console.log('=== CONVERTING CLIENT SCRIPTS TO STATIC ASSETS ===');

const publicScriptsDir = path.join(process.cwd(), 'public', 'scripts');
if (!fs.existsSync(publicScriptsDir)) {
  fs.mkdirSync(publicScriptsDir, { recursive: true });
}

// 1. Mobile Menu Script
const mobileMenuJs = `document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.primary-nav');
  if (!btn || !nav) return;

  function toggleMenu(open) {
    const isOpen = open !== undefined ? open : !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  btn.addEventListener('click', () => toggleMenu());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      toggleMenu(false);
      btn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 800 && nav.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });
});`;
fs.writeFileSync(path.join(publicScriptsDir, 'mobile-menu.js'), mobileMenuJs, 'utf8');
console.log('? Created public/scripts/mobile-menu.js');

// 2. Scroll Reveals Script
const scrollRevealsJs = `document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const elements = document.querySelectorAll('.reveal-on-scroll');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach((el) => observer.observe(el));
});`;
fs.writeFileSync(path.join(publicScriptsDir, 'scroll-reveals.js'), scrollRevealsJs, 'utf8');
console.log('? Created public/scripts/scroll-reveals.js');

// 3. Gallery Filter Script
const galleryFilterJs = `document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.gallery-card');
  if (!filterBtns.length || !items.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.getAttribute('data-filter') || 'all';
      items.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});`;
fs.writeFileSync(path.join(publicScriptsDir, 'gallery-filter.js'), galleryFilterJs, 'utf8');
console.log('? Created public/scripts/gallery-filter.js');

// 4. Accordion Script
const accordionJs = `document.addEventListener('DOMContentLoaded', () => {
  const triggers = document.querySelectorAll('.accordion-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const contentId = trigger.getAttribute('aria-controls');
      const content = contentId ? document.getElementById(contentId) : null;
      
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (content) {
        content.hidden = isExpanded;
      }
    });
  });
});`;
fs.writeFileSync(path.join(publicScriptsDir, 'accordion.js'), accordionJs, 'utf8');
console.log('? Created public/scripts/accordion.js');

// 5. Estimate Client Validation Script
const estimateClientJs = `document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.estimate-form');
  if (!form) return;

  form.setAttribute('novalidate', 'true');

  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const checkboxes = form.querySelectorAll('input[name="services"]');
  const errorSummary = document.querySelector('.error-summary');
  const summaryList = document.querySelector('.error-summary-list');

  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_\`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  const phoneRegex = /^[\\d\\s()\\-+.]{7,30}$/;

  function clearErrors() {
    form.querySelectorAll('.field-error').forEach((el) => el.remove());
    form.querySelectorAll('.has-error').forEach((el) => {
      el.classList.remove('has-error');
      el.removeAttribute('aria-invalid');
    });
    if (errorSummary) errorSummary.hidden = true;
    if (summaryList) summaryList.innerHTML = '';
  }

  function addError(inputEl, msg) {
    if (inputEl) {
      inputEl.classList.add('has-error');
      inputEl.setAttribute('aria-invalid', 'true');
      const err = document.createElement('div');
      err.className = 'field-error';
      err.textContent = msg;
      inputEl.parentNode.appendChild(err);
    }
    if (summaryList) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = inputEl ? '#' + inputEl.id : '#services-fieldset';
      a.textContent = msg;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        if (inputEl) inputEl.focus();
      });
      li.appendChild(a);
      summaryList.appendChild(li);
    }
  }

  form.addEventListener('submit', (e) => {
    clearErrors();
    const errors = [];

    if (!fullName || !fullName.value.trim()) {
      errors.push({ el: fullName, msg: 'Full name is required.' });
    }

    if (!email || !email.value.trim()) {
      errors.push({ el: email, msg: 'Email address is required.' });
    } else if (!emailRegex.test(email.value.trim())) {
      errors.push({ el: email, msg: 'Please provide a valid email address.' });
    }

    if (phone && phone.value.trim()) {
      const digits = phone.value.replace(/\\D/g, '');
      if (digits.length < 7 || digits.length > 15 || !phoneRegex.test(phone.value.trim())) {
        errors.push({ el: phone, msg: 'Please provide a valid phone number (7-15 digits).' });
      }
    }

    let checkedCount = 0;
    checkboxes.forEach((cb) => { if (cb.checked) checkedCount++; });
    if (checkedCount === 0) {
      const fs = document.getElementById('services-fieldset') || form.querySelector('.checkbox-group');
      errors.push({ el: fs, msg: 'Please select at least one service of interest.' });
    }

    if (errors.length > 0) {
      e.preventDefault();
      errors.forEach((err) => addError(err.el, err.msg));
      if (errorSummary) {
        errorSummary.hidden = false;
        errorSummary.focus();
        errorSummary.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});`;
fs.writeFileSync(path.join(publicScriptsDir, 'estimate-client.js'), estimateClientJs, 'utf8');
console.log('? Created public/scripts/estimate-client.js');

// 6. Update BaseLayout.astro to use is:inline scripts
const baseLayoutPath = path.join(process.cwd(), 'src', 'components', 'layout', 'BaseLayout.astro');
let baseLayout = fs.readFileSync(baseLayoutPath, 'utf8');
baseLayout = baseLayout.replace(/<script src="[^"]*mobile-menu[^"]*"><\/script>/g, '<script is:inline src="/scripts/mobile-menu.js"></script>');
baseLayout = baseLayout.replace(/<script src="[^"]*scroll-reveals[^"]*"><\/script>/g, '<script is:inline src="/scripts/scroll-reveals.js"></script>');
fs.writeFileSync(baseLayoutPath, baseLayout, 'utf8');
console.log('? Updated BaseLayout.astro with is:inline scripts');

// 7. Strip any bundled <script> tags from all .astro files and replace with is:inline
function cleanScripts(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      cleanScripts(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.astro')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;

      // Replace gallery filter script in inspiration.astro
      if (entry.name === 'inspiration.astro' && content.includes('<script')) {
        content = content.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '<script is:inline src="/scripts/gallery-filter.js"></script>');
        changed = true;
      } else if (entry.name.includes('EstimateForm') || entry.name === 'index.astro' && fullPath.includes('estimate')) {
        if (content.includes('<script')) {
          content = content.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '<script is:inline src="/scripts/estimate-client.js"></script>');
          changed = true;
        }
      } else if (entry.name === 'BaseLayout.astro') {
        // BaseLayout handled above
      } else {
        // For any other component, remove virtual script tag or convert to is:inline if needed
        if (content.includes('<script') && !content.includes('is:inline')) {
          content = content.replace(/<script\b(?![^>]*\bis:inline)[^>]*>[\s\S]*?<\/script>/gi, '');
          changed = true;
        }
      }

      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('? Cleaned virtual script from:', path.relative(process.cwd(), fullPath));
      }
    }
  }
}
cleanScripts(path.join(process.cwd(), 'src'));

// 8. Purge caches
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
      console.log('? Cleared cache:', path.basename(dir));
    } catch(e) {}
  }
}

console.log('=== COMPLETE ===');
