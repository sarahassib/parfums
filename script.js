/* ============================================================
   SARÈN — Maison de Parfum · script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- CUSTOM CURSOR ---- */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  let fx = 0, fy = 0; // follower position
  let cx = 0, cy = 0; // cursor position

  document.addEventListener('mousemove', e => {
    cx = e.clientX;
    cy = e.clientY;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
  });

  function animateFollower() {
    fx += (cx - fx) * 0.12;
    fy += (cy - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Cursor hover effect on interactive elements
  const hoverTargets = document.querySelectorAll(
    'a, button, .product-card, .gallery-item, .why-card, .testi-card, input, textarea, select'
  );
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '16px';
      cursor.style.height = '16px';
      cursor.style.background = 'var(--rose)';
      follower.style.width = '54px';
      follower.style.height = '54px';
      follower.style.opacity = '0.3';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '10px';
      cursor.style.height = '10px';
      cursor.style.background = 'var(--gold)';
      follower.style.width = '36px';
      follower.style.height = '36px';
      follower.style.opacity = '0.6';
    });
  });

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ---- HAMBURGER MENU ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    document.body.classList.toggle('menu-open', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });

  /* ---- REVEAL ON SCROLL ---- */
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
        setTimeout(() => el.classList.add('visible'), delay);
        revealObs.unobserve(el);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => revealObs.observe(el));

  /* ---- PRODUCT FILTER ---- */
  const tabs = document.querySelectorAll('.tab');
  const cards = document.querySelectorAll('.product-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.style.transition = 'opacity .4s ease, transform .4s ease';
        if (match) {
          card.style.opacity = '1';
          card.style.transform = '';
          card.classList.remove('hidden');
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.classList.add('hidden'); }, 400);
        }
      });
    });
  });

  /* ---- TESTIMONIALS SLIDER ---- */
  const track  = document.getElementById('testiTrack');
  const dotsWrap = document.getElementById('testiDots');
  const cardList = track.querySelectorAll('.testi-card');
  let current = 0;
  let autoTimer;

  function getSlidesPerView() {
    if (window.innerWidth < 700) return 1;
    if (window.innerWidth < 1100) return 2;
    return 3;
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    const total = Math.ceil(cardList.length / getSlidesPerView());
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function goTo(idx) {
    const spv = getSlidesPerView();
    const total = Math.ceil(cardList.length / spv);
    current = Math.max(0, Math.min(idx, total - 1));
    const cardW = cardList[0].offsetWidth + 32; // 32 = gap
    track.style.transform = `translateX(-${current * cardW * spv}px)`;
    dotsWrap.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function nextSlide() {
    const spv = getSlidesPerView();
    const total = Math.ceil(cardList.length / spv);
    goTo((current + 1) % total);
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(nextSlide, 4000);
  }

  buildDots();
  startAuto();

  window.addEventListener('resize', () => {
    buildDots();
    current = 0;
    goTo(0);
  });

  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.parentElement.addEventListener('mouseleave', startAuto);

  /* ---- CONTACT FORM ---- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('.submit-btn');
    btn.textContent = 'Sending…';
    btn.style.opacity = '0.7';
    setTimeout(() => {
      contactForm.reset();
      btn.textContent = 'Send Message →';
      btn.style.opacity = '1';
      formSuccess.classList.add('show');
      setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }, 1400);
  });

  /* ---- HERO GALLERY PARALLAX (subtle) ---- */
  const galleryItems = document.querySelectorAll('.gallery-item');
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    galleryItems.forEach((item, i) => {
      const speed = 0.04 + i * 0.02;
      item.style.transform = `translateY(${sy * speed}px)`;
    });
  });

  /* ---- SMOOTH ACTIVE NAV LINK ---- */
  const sections = document.querySelectorAll('section[id]');
  const navA = document.querySelectorAll('.nav-links a');

  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navA.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${entry.target.id}`
            ? 'var(--gold)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObs.observe(s));

  /* ---- WISHLIST TOAST ---- */
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const name = btn.closest('.product-card')?.querySelector('h3')?.textContent || 'Item';
      showToast(`✦ ${name} added to Wishlist`);
    });
  });

  function showToast(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      Object.assign(toast.style, {
        position: 'fixed',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%) translateY(20px)',
        background: 'var(--dark)',
        color: 'var(--gold-lt)',
        padding: '.85rem 1.8rem',
        borderRadius: '4px',
        fontSize: '.8rem',
        letterSpacing: '.12em',
        fontFamily: "'Jost', sans-serif",
        zIndex: '9999',
        opacity: '0',
        transition: 'opacity .3s ease, transform .3s ease',
        pointerEvents: 'none',
        whiteSpace: 'nowrap'
      });
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 2800);
  }

  /* ---- ENTRANCE: trigger hero reveals immediately ---- */
  document.querySelectorAll('.hero .reveal, .hero .reveal-right').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 300 + i * 180);
  });

});