// Custom cursor
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx - 6 + 'px';
    cursor.style.top = my - 6 + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx - 18 + 'px';
    cursorRing.style.top = ry - 18 + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      cursorRing.style.transform = 'scale(1.5)';
      cursorRing.style.borderColor = 'rgba(124,106,247,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursorRing.style.transform = 'scale(1)';
      cursorRing.style.borderColor = 'rgba(124,106,247,0.5)';
    });
  });

  // Keyboard navigation
  const sections = ['home', 'about', 'projects', 'skills', 'contact'];
  const keys = { '1': 'home', '2': 'about', '3': 'projects', '4': 'skills', '5': 'contact' };

  document.addEventListener('keydown', e => {
    if (['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (keys[e.key]) {
      const id = keys[e.key];
      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
      // Animate the kbd key
      const navEl = document.querySelector(`[data-key="${e.key}"] .kbd`);
      if (navEl) {
        navEl.classList.add('kbd-press');
        setTimeout(() => navEl.classList.remove('kbd-press'), 300);
      }
      // Flash the nav link
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      const link = document.getElementById('nav-' + id);
      if (link) { link.classList.add('active'); setTimeout(() => link.classList.remove('active'), 800); }
    }
    if (e.key === 'Escape') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // Hide hint after first use
    document.getElementById('kbdHint').classList.add('hidden');
  });

  // Auto-hide hint after 6 sec
  setTimeout(() => {
    document.getElementById('kbdHint').classList.add('hidden');
  }, 6000);

  // Typed text effect
  const phrases = [
    "Building systems that scale.",
    "Turning algorithms into products.",
    "CS student. Caffeine enjoyer.",
    "Open source contributor.",
    "Debugging life, one commit at a time."
  ];
  let pIdx = 0, cIdx = 0, deleting = false;
  const el = document.getElementById('typed-text');

  function type() {
    const phrase = phrases[pIdx];
    if (!deleting) {
      el.innerHTML = phrase.slice(0, ++cIdx) + '<span class="typed-cursor"></span>';
      if (cIdx === phrase.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      el.innerHTML = phrase.slice(0, --cIdx) + '<span class="typed-cursor"></span>';
      if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
    }
    setTimeout(type, deleting ? 40 : 75);
  }
  type();

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.15 });
  reveals.forEach(r => observer.observe(r));

  // Skill bars on scroll
  const bars = document.querySelectorAll('.skill-bar-fill');
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        barObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  bars.forEach(b => barObserver.observe(b));

  // Active nav on scroll
  const sectionEls = sections.map(s => document.getElementById(s));
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    sectionEls.forEach((sec, i) => {
      if (!sec) return;
      if (scrollPos >= sec.offsetTop && scrollPos < (sectionEls[i+1]?.offsetTop || Infinity)) {
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        document.getElementById('nav-' + sections[i])?.classList.add('active');
      }
    });
  });