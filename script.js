/* ================================================
   ORIGEM — script.js
   GSAP animations + interactive features
   ================================================ */

gsap.registerPlugin(ScrollTrigger);

/* ─── HERO ENTRANCE ─────────────────────────────── */
(function heroEntrance() {
  const tl = gsap.timeline({ delay: 0.2 });

  // Parallax hero image
  gsap.to('.hero__img', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    }
  });

  tl.to('.hero__pretitle', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' })
    .to('.hero__title',    { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, '-=0.4')
    .to('.hero__sub',      { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
    .to('.hero__actions',  { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.4');
})();

/* ─── NAV SCROLL EFFECT ─────────────────────────── */
(function navScroll() {
  const nav = document.getElementById('nav');
  ScrollTrigger.create({
    start: '80px top',
    onEnter()  { nav.classList.add('scrolled'); },
    onLeaveBack() { nav.classList.remove('scrolled'); }
  });
})();

/* ─── MOBILE NAV TOGGLE ─────────────────────────── */
(function mobileNav() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ─── SCROLL REVEALS ────────────────────────────── */
(function scrollReveals() {
  const defaults = { opacity: 1, y: 0, x: 0, duration: 0.75, ease: 'power2.out' };

  document.querySelectorAll('.reveal').forEach(el => {
    gsap.to(el, {
      ...defaults,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  document.querySelectorAll('.reveal-left').forEach(el => {
    gsap.to(el, {
      ...defaults,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  document.querySelectorAll('.reveal-right').forEach(el => {
    gsap.to(el, {
      ...defaults,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });
})();

/* ─── SECTION ANIMATIONS ────────────────────────── */
(function sectionAnimations() {
  // Quick info items stagger
  gsap.from('.quick-info__item', {
    opacity: 0, y: 40, stagger: 0.12, duration: 0.7, ease: 'power2.out',
    scrollTrigger: { trigger: '.quick-info__grid', start: 'top 80%', once: true }
  });

  // Destaque cards
  gsap.from('.destaque-card', {
    opacity: 0, x: 50, stagger: 0.1, duration: 0.65, ease: 'power2.out',
    scrollTrigger: { trigger: '.destaques__track', start: 'top 82%', once: true }
  });

  // Menu items
  gsap.from('.menu-item', {
    opacity: 0, y: 30, stagger: 0.06, duration: 0.55, ease: 'power2.out',
    scrollTrigger: { trigger: '.cardapio__grid', start: 'top 80%', once: true }
  });

  // Gallery items
  gsap.from('.gallery-item', {
    opacity: 0, scale: 0.95, stagger: 0.1, duration: 0.65, ease: 'power2.out',
    scrollTrigger: { trigger: '.gallery-grid', start: 'top 80%', once: true }
  });

  // Nossa casa text
  gsap.from('.nossa-casa__text > *', {
    opacity: 0, x: -40, stagger: 0.12, duration: 0.7, ease: 'power2.out',
    scrollTrigger: { trigger: '.nossa-casa__text', start: 'top 80%', once: true }
  });

  // Sobre pillars
  gsap.from('.sobre__pillar', {
    opacity: 0, y: 30, stagger: 0.15, duration: 0.65, ease: 'power2.out',
    scrollTrigger: { trigger: '.sobre__pillars', start: 'top 85%', once: true }
  });

  // Reservas form
  gsap.from('.form-group', {
    opacity: 0, y: 20, stagger: 0.08, duration: 0.5, ease: 'power2.out',
    scrollTrigger: { trigger: '.reservas__form', start: 'top 80%', once: true }
  });

  // Contact blocks
  gsap.from('.contato__block', {
    opacity: 0, y: 25, stagger: 0.12, duration: 0.6, ease: 'power2.out',
    scrollTrigger: { trigger: '.contato__info', start: 'top 80%', once: true }
  });

  gsap.from('.contato__map', {
    opacity: 0, scale: 0.96, duration: 0.75, ease: 'power2.out',
    scrollTrigger: { trigger: '.contato__map', start: 'top 82%', once: true }
  });

  // Section headers
  document.querySelectorAll('.section-header').forEach(header => {
    gsap.from(header.children, {
      opacity: 0, y: 20, stagger: 0.12, duration: 0.65, ease: 'power2.out',
      scrollTrigger: { trigger: header, start: 'top 86%', once: true }
    });
  });
})();

/* ─── CAROUSEL ──────────────────────────────────── */
(function carousel() {
  const track  = document.getElementById('destaquesTrack');
  const prev   = document.getElementById('prevBtn');
  const next   = document.getElementById('nextBtn');
  if (!track) return;

  const cards  = track.querySelectorAll('.destaque-card');
  const gap    = 24;
  let index    = 0;
  let isDragging = false;
  let startX   = 0;
  let scrollLeft = 0;

  function cardWidth() {
    return cards[0] ? cards[0].offsetWidth + gap : 0;
  }

  function maxIndex() {
    return Math.max(0, cards.length - Math.floor(track.parentElement.offsetWidth / cardWidth()));
  }

  function goTo(i) {
    index = Math.max(0, Math.min(i, maxIndex()));
    gsap.to(track, {
      x: -(index * cardWidth()),
      duration: 0.55,
      ease: 'power2.inOut'
    });
    prev.style.opacity = index === 0 ? '0.3' : '1';
    next.style.opacity = index >= maxIndex() ? '0.3' : '1';
  }

  prev.addEventListener('click', () => goTo(index - 1));
  next.addEventListener('click', () => goTo(index + 1));

  // Drag support
  track.addEventListener('mousedown', e => {
    isDragging = true;
    startX = e.pageX;
    scrollLeft = index * cardWidth();
    track.style.userSelect = 'none';
  });
  document.addEventListener('mousemove', e => {
    if (!isDragging) return;
    const diff = e.pageX - startX;
    if (Math.abs(diff) > 60) {
      goTo(diff < 0 ? index + 1 : index - 1);
      isDragging = false;
    }
  });
  document.addEventListener('mouseup', () => { isDragging = false; track.style.userSelect = ''; });

  // Touch
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].pageX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].pageX - touchStartX;
    if (Math.abs(diff) > 50) goTo(diff < 0 ? index + 1 : index - 1);
  });

  goTo(0);
})();

/* ─── CARDÁPIO FILTERS ──────────────────────────── */
(function cardapioFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const dietChecks = document.querySelectorAll('.diet-tag input');
  const items      = document.querySelectorAll('.menu-item');
  if (!items.length) return;

  let activeCategory = 'all';
  let activeDiets    = new Set();

  function applyFilters() {
    const visible = [];
    const hidden  = [];

    items.forEach(item => {
      const cat  = item.dataset.category || '';
      const diet = item.dataset.diet || '';

      const catOk  = activeCategory === 'all' || cat === activeCategory;
      const dietOk = activeDiets.size === 0 || [...activeDiets].every(d => diet.includes(d));

      if (catOk && dietOk) visible.push(item);
      else hidden.push(item);
    });

    hidden.forEach(el => {
      gsap.to(el, { opacity: 0, scale: 0.95, duration: 0.2, ease: 'power1.in',
        onComplete: () => el.classList.add('hidden') });
    });

    setTimeout(() => {
      visible.forEach((el, i) => {
        el.classList.remove('hidden');
        gsap.fromTo(el,
          { opacity: 0, y: 16, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.35, delay: i * 0.04, ease: 'power2.out' }
        );
      });
    }, 200);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter;
      applyFilters();
    });
  });

  dietChecks.forEach(check => {
    check.addEventListener('change', () => {
      if (check.checked) activeDiets.add(check.dataset.diet);
      else activeDiets.delete(check.dataset.diet);
      applyFilters();
    });
  });
})();

/* ─── OPEN/CLOSE STATUS ─────────────────────────── */
(function openStatus() {
  const dot  = document.getElementById('statusDot');
  const text = document.getElementById('statusText');
  if (!dot || !text) return;

  const now   = new Date();
  const day   = now.getDay();   // 0=Sun, 6=Sat
  const hour  = now.getHours();
  const min   = now.getMinutes();
  const time  = hour + min / 60;

  const isWeekend  = day === 0 || day === 6;
  const openHour   = isWeekend ? 8 : 7;
  const closeHour  = isWeekend ? 21 : 20;
  const isOpen     = time >= openHour && time < closeHour;

  if (isOpen) {
    dot.classList.add('open');
    const remaining = closeHour - time;
    if (remaining <= 1) {
      text.textContent = `Fecha em ${Math.round(remaining * 60)} min`;
    } else {
      text.textContent = 'Aberto agora';
    }
  } else {
    dot.classList.add('closed');
    const opensAt = isWeekend ? '08h' : '07h';
    const nextDay = day === 0 ? 'Segunda' : day === 6 ? 'Domingo' : 'Amanhã';
    text.textContent = `Fechado · Abre ${time >= closeHour ? nextDay : 'hoje'} às ${opensAt}`;
  }

  // Highlight today's row in contact section
  const rows = document.querySelectorAll('.horario-row');
  rows.forEach(row => {
    const days = (row.dataset.days || '').split(',').map(Number);
    if (days.includes(day)) row.classList.add('today');
  });
})();

/* ─── RESERVAS FORM ─────────────────────────────── */
(function reservasForm() {
  const form = document.getElementById('reservasForm');
  if (!form) return;

  // Set min date to today
  const dateInput = document.getElementById('data');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome    = document.getElementById('nome').value;
    const tel     = document.getElementById('tel').value;
    const data    = document.getElementById('data').value;
    const pessoas = document.getElementById('pessoas').value;
    const msg     = document.getElementById('msg').value;

    const whatsappMsg = encodeURIComponent(
      `Olá! Gostaria de fazer uma reserva.\n\n` +
      `*Nome:* ${nome}\n` +
      `*Data:* ${data}\n` +
      `*Pessoas:* ${pessoas}\n` +
      `*Observações:* ${msg || 'Nenhuma'}`
    );

    window.open(`https://wa.me/5511999999999?text=${whatsappMsg}`, '_blank');

    // Animate success
    const btn = form.querySelector('.btn--primary');
    const original = btn.textContent;
    btn.textContent = '✓ Enviado com sucesso!';
    btn.style.background = 'var(--moss)';
    btn.style.borderColor = 'var(--moss)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 3000);
  });
})();

/* ─── WHATSAPP FLOAT ANIMATION ──────────────────── */
(function whatsappFloat() {
  const el = document.querySelector('.whatsapp-float');
  if (!el) return;

  // Animate in after 2s
  gsap.from(el, { scale: 0, opacity: 0, duration: 0.5, delay: 2, ease: 'back.out(1.7)' });

  // Pulse every 8s
  setInterval(() => {
    gsap.to(el, { scale: 1.08, duration: 0.2, ease: 'power1.out',
      onComplete: () => gsap.to(el, { scale: 1, duration: 0.3, ease: 'elastic.out(1,0.5)' })
    });
  }, 8000);
})();

/* ─── SMOOTH SCROLL OFFSET FOR FIXED NAV ───────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = document.querySelector('.nav').offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ─── HOVER TILT ON CARDS (subtle) ─────────────── */
document.querySelectorAll('.destaque-card, .sobre__pillar').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top)  / rect.height - 0.5;
    gsap.to(card, {
      rotateY: cx * 5, rotateX: -cy * 4,
      transformPerspective: 600,
      duration: 0.4, ease: 'power1.out'
    });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power2.out' });
  });
});
