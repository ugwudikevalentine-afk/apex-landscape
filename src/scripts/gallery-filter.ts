export function initGalleryFilter() {
  const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-gallery-filter]');
  const galleryItems = document.querySelectorAll<HTMLElement>('[data-gallery-category]');

  if (filterButtons.length === 0 || galleryItems.length === 0) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selectedCategory = button.getAttribute('data-gallery-filter');

      filterButtons.forEach(btn => btn.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-gallery-category');
        if (selectedCategory === 'all' || itemCategory === selectedCategory) {
          item.hidden = false;
        } else {
          item.hidden = true;
        }
      });
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGalleryFilter);
} else {
  initGalleryFilter();
}
