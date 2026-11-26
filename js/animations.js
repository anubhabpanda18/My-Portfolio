/* =============================================
   ANIMATIONS.JS — Scroll Reveal & Effects
============================================= */

// ── Intersection Observer for scroll reveal ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');

      // Trigger skill bars when visible
      if (entry.target.classList.contains('skill-bar-item')) {
        const fill = entry.target.querySelector('.skill-fill');
        if (fill) {
          setTimeout(() => {
            fill.style.width = fill.dataset.width + '%';
          }, 100);
        }
      }
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.section-header, .about-content, .service-card, .skill-bar-item, .orb-item, .project-card, .contact-content, .education-card'
  );
  targets.forEach(el => revealObserver.observe(el));
}

// ── Typewriter Effect ──
const phrases = [
  'AI & ML Engineer',
  'Full Stack Developer',
  'Problem Solver',
  'Creative Coder',
];

let phraseIdx = 0, charIdx = 0, isDeleting = false;
const el = document.getElementById('typewriter');

function typewrite() {
  if (!el) return;
  const current = phrases[phraseIdx];

  if (isDeleting) {
    el.textContent = current.substring(0, charIdx--);
  } else {
    el.textContent = current.substring(0, charIdx++);
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIdx === current.length + 1) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    delay = 400;
  }

  setTimeout(typewrite, delay);
}

// ── Counter Animation ──
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target, 10);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };

    // Trigger when in view
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        update();
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    obs.observe(counter);
  });
}

// ── Active nav link on scroll ──
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });

  sections.forEach(s => obs.observe(s));
}

// ── Button ripple effect ──
function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      circle.className = 'ripple-circle';
      circle.style.left = (e.clientX - rect.left - 10) + 'px';
      circle.style.top  = (e.clientY - rect.top - 10) + 'px';
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 700);
    });
  });
}

// ── Projects filter ──
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter;
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
          setTimeout(() => card.style.opacity = '1', 10);
        } else {
          card.style.opacity = '0';
          setTimeout(() => card.style.display = 'none', 300);
        }
      });
    });
  });
}

// ── Smooth scroll for nav links ──
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        document.getElementById('navLinks').classList.remove('open');
        document.getElementById('hamburger').classList.remove('active');
      }
    });
  });
}

// ── 3D Tilt for profile image (manual, no library) ──
function initHeroTilt() {
  const wrapper = document.getElementById('profile3D');
  if (!wrapper) return;

  wrapper.addEventListener('mousemove', function (e) {
    const rect = this.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);

    const rotX = -dy * 15;
    const rotY =  dx * 15;

    this.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(20px)`;
    this.style.transition = 'transform 0.1s';
  });

  wrapper.addEventListener('mouseleave', function () {
    this.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0)';
    this.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1)';
  });
}

// Init all on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  animateCounters();
  initActiveNav();
  initRipple();
  initProjectFilter();
  initSmoothScroll();
  initHeroTilt();

  // Start typewriter after loader
  setTimeout(typewrite, 2200);
});
