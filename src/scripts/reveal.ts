// Unveil photographs and lift content as it scrolls into view. Everything stays visible
// without JavaScript or when the visitor prefers reduced motion.
const selector = [
  '.section h2', '.gallery-intro', '.gallery-head', '.coming-soon', '.stay-card', '.photo', '.chapter header',
  '.amenity-group', '.ask', '.location-inner', '.place-card', '.cta-inner', '.stay-contact',
].join(',');

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, order) => {
      const element = entry.target as HTMLElement;
      element.style.setProperty('--delay', `${Math.min(order, 5) * 90}ms`);
      element.classList.add('is-visible');
      observer.unobserve(element);
      // Remove the helper classes once finished so hover effects behave normally.
      setTimeout(() => {
        element.classList.remove('reveal', 'is-visible');
        element.style.removeProperty('--delay');
      }, 1600);
    });
  }, { rootMargin: '0px 0px -6% 0px' });

  document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add('reveal');
    observer.observe(element);
  });
}

// Cross-fading photographs at the top of a stay page, with a pause button.
document.querySelectorAll<HTMLElement>('[data-reel]').forEach((reel) => {
  const frames = Array.from(reel.querySelectorAll<HTMLElement>('.reel-frame'));
  const button = reel.querySelector<HTMLButtonElement>('.reel-toggle');
  const label = reel.querySelector<HTMLElement>('.reel-label');
  if (frames.length < 2 || !button) return;
  let current = 0;
  let timer: number | undefined;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function step() {
    const next = (current + 1) % frames.length;
    const image = frames[next].querySelector('img')!;
    image.loading = 'eager';
    if (!image.complete) return;
    frames[current].classList.remove('is-current');
    frames[current].setAttribute('aria-hidden', 'true');
    frames[next].classList.add('is-current');
    frames[next].removeAttribute('aria-hidden');
    if (label) label.textContent = frames[next].dataset.label || '';
    current = next;
  }
  function play(on: boolean) {
    clearInterval(timer);
    timer = on ? window.setInterval(() => { if (!document.hidden) step(); }, 3800) : undefined;
    reel.classList.toggle('is-playing', on);
    button!.setAttribute('aria-label', on ? 'Pause slideshow' : 'Play slideshow');
  }
  frames[1].querySelector('img')!.loading = 'eager';
  button.hidden = false;
  button.addEventListener('click', () => play(timer === undefined));
  play(!reduced);
});
