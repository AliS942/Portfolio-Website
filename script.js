document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('page-enter');

  // Nav scroll state
  const nav = document.querySelector('.site-nav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    }));
  }

  // Mark active nav link
  const current = document.body.dataset.page;
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.dataset.page === current) a.classList.add('active');
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // Skill bar fill on reveal
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const target = bar.dataset.fill || '0';
    const barIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          bar.style.width = target + '%';
          barIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    barIo.observe(bar);
  });

  // Smooth-fade internal navigation
  document.querySelectorAll('a[data-internal]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      e.preventDefault();
      document.body.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      document.body.style.opacity = '0';
      document.body.style.transform = 'translateY(8px)';
      setTimeout(() => { window.location.href = href; }, 320);
    });
  });
});
