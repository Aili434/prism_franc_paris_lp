/* PRISM FRANC PARIS — interactions and gentle motion */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal content softly as it enters the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // A quiet shower of petals; keep the number low for a refined feel.
  const petalLayer = document.querySelector('.petal-layer');
  if (petalLayer && !reduceMotion) {
    const createPetal = () => {
      const petal = document.createElement('span');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${9 + Math.random() * 8}s`;
      petal.style.animationDelay = `${Math.random() * 1.2}s`;
      petal.style.transform = `rotate(${Math.random() * 180}deg)`;
      petalLayer.appendChild(petal);
      window.setTimeout(() => petal.remove(), 19000);
    };
    for (let i = 0; i < 9; i++) {
      window.setTimeout(createPetal, i * 650);
    }
    window.setInterval(createPetal, 1050);
  }

  // Responsive navigation.
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      menuButton.setAttribute('aria-label', expanded ? 'メニューを開く' : 'メニューを閉じる');
      nav.classList.toggle('is-open', !expanded);
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'メニューを開く');
        nav.classList.remove('is-open');
      });
    });
  }
})();
