(() => {
  const carousel = document.querySelector('.experience-carousel');
  const toggle = document.querySelector('.experience-scroll-toggle');
  const track = carousel?.querySelector('.experience-grid');
  if (!carousel || !toggle || !track) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;

  const update = () => {
    const distance = Math.max(0, track.offsetWidth - carousel.clientWidth);
    const animate = distance > 1 && !motion.matches;
    carousel.style.setProperty('--drift-distance', `-${distance}px`);
    carousel.style.setProperty('--drift-duration', `${Math.max(16, distance / 18)}s`);
    carousel.classList.toggle('is-animated', animate);
    carousel.classList.toggle('is-paused', paused);
    toggle.hidden = !animate;
  };

  toggle.addEventListener('click', () => {
    paused = !paused;
    carousel.classList.toggle('is-paused', paused);
    toggle.textContent = paused ? 'Resume scrolling' : 'Pause scrolling';
  });
  window.addEventListener('resize', update);
  motion.addEventListener('change', update);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(update);
    observer.observe(carousel);
    observer.observe(track);
  }
  update();
})();
