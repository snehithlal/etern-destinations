// Fade content in as it scrolls into view. Content stays visible without JavaScript
// or when the visitor prefers reduced motion.
const selector = [
  '.intro-top', '.intro-grid > *', '.feature-image', '.feature-copy', '.section-heading',
  '.moment-grid', '.explore-photo', '.explore-copy', '.cta-inner', '.page-heading ~ .wide-photo',
  '.facts-grid > article', '.faq-list', '.gallery-grid figure', '.contact-layout > *', '.travel-note',
].join(',');

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach((entry, order) => {
      const element = entry.target as HTMLElement;
      element.style.transitionDelay = `${order * 90}ms`;
      element.classList.add('is-visible');
      observer.unobserve(element);
      // Drop the helper classes afterwards so hover and press transitions behave normally.
      element.addEventListener('transitionend', function done(event) {
        if (event.target !== element) return;
        element.classList.remove('reveal', 'is-visible');
        element.style.transitionDelay = '';
        element.removeEventListener('transitionend', done);
      });
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll<HTMLElement>(selector).forEach(element => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add('reveal');
    observer.observe(element);
  });
}
