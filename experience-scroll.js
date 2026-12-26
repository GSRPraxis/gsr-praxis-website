(() => {
  const carousel = document.querySelector('.experience-carousel');
  const toggle = document.querySelector('.experience-scroll-toggle');
  if (!carousel || !toggle) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let hovering = false;
  let focused = false;
  let touching = false;
  let visible = false;
  let position = 0;
  let direction = 1;
  let previousTime = 0;

  const updateControl = () => {
    const overflowing = carousel.scrollWidth > carousel.clientWidth + 1;
    toggle.hidden = !overflowing || motion.matches;
    previousTime = 0;
  };

  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.textContent = paused ? 'Resume scrolling' : 'Pause scrolling';
    previousTime = 0;
  });
  carousel.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') hovering = true; });
  carousel.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') hovering = false; });
  carousel.addEventListener('focusin', () => { focused = true; });
  carousel.addEventListener('focusout', () => { focused = false; });
  carousel.addEventListener('touchstart', () => { touching = true; }, { passive: true });
  carousel.addEventListener('touchend', () => { touching = false; }, { passive: true });
  carousel.addEventListener('touchcancel', () => { touching = false; }, { passive: true });
  window.addEventListener('resize', updateControl);
  motion.addEventListener('change', updateControl);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previousTime = 0;
    }).observe(carousel);
  } else {
    visible = true;
  }
  updateControl();

  const tick = (time) => {
    const end = carousel.scrollWidth - carousel.clientWidth;
    if (!visible || paused || hovering || focused || touching || motion.matches || end <= 1 || document.hidden) {
      position = carousel.scrollLeft;
      previousTime = 0;
    } else {
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;
      position = Math.max(0, Math.min(end, position + direction * elapsed * 0.018));
      if (position >= end) direction = -1;
      if (position <= 0) direction = 1;
      carousel.scrollLeft = position;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
