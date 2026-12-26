const menuButton = document.querySelector('.menu-toggle');
const profileFlipCard = document.querySelector('.profile-flip-card');
if (profileFlipCard) {
  profileFlipCard.addEventListener('click', () => {
    const flipped = profileFlipCard.classList.toggle('is-flipped');
    profileFlipCard.setAttribute('aria-pressed', String(flipped));
  });
  profileFlipCard.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      profileFlipCard.classList.remove('is-flipped');
      profileFlipCard.setAttribute('aria-pressed', 'false');
    }
  });
}
const navigation = document.querySelector('.primary-nav');
const siteHeader = document.querySelector('.site-header');

if (siteHeader && document.body.classList.contains('landing-page')) {
  const desktopQuery = window.matchMedia('(min-width: 801px)');
  const updateHeaderMenu = () => {
    const condensed = desktopQuery.matches && window.scrollY > 120;
    siteHeader.classList.toggle('compact-menu', condensed);
    if (!condensed && menuButton && navigation) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('open');
    }
  };
  window.addEventListener('scroll', updateHeaderMenu, { passive: true });
  desktopQuery.addEventListener('change', updateHeaderMenu);
  updateHeaderMenu();
}

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.querySelector('.sr-only').textContent = isOpen ? 'Open navigation' : 'Close navigation';
    navigation.classList.toggle('open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('open');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

if (document.body.classList.contains('landing-page')) {
  const profilePanelGroup = document.querySelector('#about .profile-diag-panels');
  if (profilePanelGroup) {
    const profilePanels = [...profilePanelGroup.querySelectorAll('.profile-diag-panel')];
    let pinnedPanel = null;
    profilePanelGroup.classList.add('js-active');

    const showProfilePanel = (panel) => {
      profilePanels.forEach((item) => item.classList.toggle('js-hover', item === panel));
    };

    profilePanels.forEach((panel) => {
      panel.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'touch' && !pinnedPanel) showProfilePanel(panel);
      });
      panel.addEventListener('focus', () => showProfilePanel(panel));
      panel.addEventListener('click', () => {
        pinnedPanel = pinnedPanel === panel ? null : panel;
        profilePanels.forEach((item) => item.setAttribute('aria-pressed', String(item === pinnedPanel)));
        showProfilePanel(pinnedPanel);
      });
      panel.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          panel.click();
        }
      });
    });

    profilePanelGroup.addEventListener('pointerleave', () => showProfilePanel(pinnedPanel));
    profilePanelGroup.addEventListener('focusout', (event) => {
      if (!profilePanelGroup.contains(event.relatedTarget)) showProfilePanel(pinnedPanel);
    });
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reducedMotion) {
    document.documentElement.classList.add('motion-ready');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -28px 0px' });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

}
