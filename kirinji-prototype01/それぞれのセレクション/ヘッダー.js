(() => {
  const header = document.getElementById('js-header');
  const drawer = document.getElementById('js-drawer');
  const openButtons = document.querySelectorAll('.m-hamburger');
  const closeButton = document.querySelector('.m-drawer__close');

  // スクロール位置のしきい値（px）
  const SCROLL_THRESHOLD = 80;

  const updateHeaderState = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  // 初期チェック & スクロール監視
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // ドロワー開閉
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

  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });
})();