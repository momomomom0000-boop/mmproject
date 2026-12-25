(() => {
  const header = document.getElementById('js-header');
  const drawer = document.getElementById('js-drawer');
  const openButtons = document.querySelectorAll('.m-hamburger');
  const closeButton = document.querySelector('.m-drawer__close');

  if (!header || !drawer) return;

  const SCROLL_THRESHOLD = 80;

  const updateHeaderState = () => {
    header.classList.toggle('is-scrolled', window.scrollY > SCROLL_THRESHOLD);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  const toggleDrawer = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    openButtons.forEach((btn) => btn.setAttribute('aria-expanded', String(open)));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => toggleDrawer(true));
  });

  if (closeButton) {
    closeButton.addEventListener('click', () => toggleDrawer(false));
  }

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });
})();