document.addEventListener('DOMContentLoaded', () => {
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
});