function initMobileMenu() {
  const trigger = document.getElementById('mobile-menu-trigger');
  const drawer = document.getElementById('mobile-nav-drawer');

  if (!trigger || !drawer) return;

  function toggleMenu(isOpen: boolean) {
    trigger?.setAttribute('aria-expanded', String(isOpen));
    if (drawer) {
      drawer.hidden = !isOpen;
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  trigger.addEventListener('click', () => {
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    toggleMenu(!isExpanded);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false);
      trigger.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 800 && trigger.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMobileMenu);
} else {
  initMobileMenu();
}
