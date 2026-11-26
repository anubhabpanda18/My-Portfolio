/* =============================================
   MAIN.JS — Core Interactions
============================================= */

// ── LOADER ──
(function initLoader() {
  const loader   = document.getElementById('loader');
  const fill     = document.getElementById('loaderFill');
  const loaderText = loader.querySelector('.loader-text');

  const messages = ['LOADING ASSETS...', 'INITIALIZING 3D...', 'ALMOST READY...', 'WELCOME!'];
  let progress = 0;
  let msgIdx = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 12 + 4;
    if (progress > 100) progress = 100;

    fill.style.width = progress + '%';

    const newMsgIdx = Math.floor(progress / 25);
    if (newMsgIdx !== msgIdx && newMsgIdx < messages.length) {
      msgIdx = newMsgIdx;
      loaderText.textContent = messages[msgIdx];
    }

    if (progress >= 100) {
      clearInterval(interval);
      loaderText.textContent = messages[3];
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
      }, 600);
    }
  }, 80);

  document.body.style.overflow = 'hidden';
})();

// ── CUSTOM CURSOR ──
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let ringX = 0, ringY = 0;
  let curX = 0, curY = 0;
  let raf;

  document.addEventListener('mousemove', (e) => {
    curX = e.clientX;
    curY = e.clientY;
    dot.style.left  = curX + 'px';
    dot.style.top   = curY + 'px';
  });

  function lerp(a, b, t) { return a + (b - a) * t; }

  function animateRing() {
    ringX = lerp(ringX, curX, 0.12);
    ringY = lerp(ringY, curY, 0.12);
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    raf = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Expand on hoverable elements
  const hoverEls = document.querySelectorAll('a, button, .service-card, .project-card, .orb-item, .filter-btn, .social-btn, .project-link');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform  = 'translate(-50%,-50%) scale(2)';
      ring.style.width     = '52px';
      ring.style.height    = '52px';
      ring.style.opacity   = '0.9';
      ring.style.borderColor = 'rgba(0,212,255,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform  = 'translate(-50%,-50%) scale(1)';
      ring.style.width     = '32px';
      ring.style.height    = '32px';
      ring.style.opacity   = '0.6';
      ring.style.borderColor = 'rgba(0,212,255,1)';
    });
  });

  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '0.6'; });
})();

// ── NAVBAR SCROLL ──
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();

// ── HAMBURGER MENU ──
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
})();

// ── CONTACT FORM ──
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('.submit-btn span');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';

    const inputs = form.querySelectorAll('input, textarea');

    // NOTE: these keys must match the variable names used in your
    // EmailJS template (Subject/Content/To Email fields), e.g.
    // {{name}}, {{email}}, {{title}}, {{message}}
    const formData = {
      name: inputs[0].value.trim(),
      email: inputs[1].value.trim(),
      title: inputs[2].value.trim(),
      message: inputs[3].value.trim()
    };

    // Validate form data
    if (!formData.name || !formData.email || !formData.title || !formData.message) {
      btn.textContent = originalText;
      success.textContent = '✗ Please fill in all fields.';
      success.style.color = '#ff4757';
      success.classList.add('visible');

      setTimeout(() => {
        success.classList.remove('visible');
        success.style.color = '#2ed573';
      }, 4000);
      return;
    }

    console.log('Form data collected:', formData);

    // Check if EmailJS is properly loaded and initialized
    if (typeof emailjs !== 'undefined' && typeof emailjs.send === 'function') {
      const serviceId = 'service_4auag08';
      const templateId = 'template_40sg9iy';

      console.log('Attempting to send email via EmailJS...');
      console.log('Service ID:', serviceId);
      console.log('Template ID:', templateId);
      console.log('Form data:', formData);

      emailjs.send(serviceId, templateId, formData)
        .then((response) => {
          console.log('Email sent successfully!', response.status, response.text);
          btn.textContent = 'Message Sent!';
          success.textContent = '✓ Message sent successfully! I\'ll be in touch soon.';
          success.style.color = '#2ed573';
          success.classList.add('visible');
          form.reset();

          setTimeout(() => {
            btn.textContent = originalText;
            success.classList.remove('visible');
          }, 4000);
        })
        .catch((error) => {
          console.error('EmailJS Error:', error);
          btn.textContent = originalText;
          success.textContent = '✗ Failed to send: ' + (error.text || error.message || 'Please email me directly at anubhabpanda018@gmail.com');
          success.style.color = '#ff4757';
          success.classList.add('visible');

          setTimeout(() => {
            success.classList.remove('visible');
            success.style.color = '#2ed573';
          }, 4000);
        });
    } else {
      console.error('EmailJS SDK not loaded. typeof emailjs:', typeof emailjs);
      btn.textContent = originalText;
      success.textContent = '✗ Email service unavailable. Please email me directly at anubhabpanda018@gmail.com';
      success.style.color = '#ff4757';
      success.classList.add('visible');

      setTimeout(() => {
        success.classList.remove('visible');
        success.style.color = '#2ed573';
      }, 4000);
    }
  });
})();

// ── BACK TO TOP ──
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ── THREE.JS BACKGROUND SPHERE (Home section ambient) ──
(function initThreeSphere() {
  if (typeof THREE === 'undefined') return;

  const container = document.querySelector('.home-section');
  if (!container) return;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.position = 'absolute';
  renderer.domElement.style.top = '0';
  renderer.domElement.style.left = '0';
  renderer.domElement.style.zIndex = '0';
  renderer.domElement.style.pointerEvents = 'none';
  container.style.position = 'relative';
  container.insertBefore(renderer.domElement, container.firstChild);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 5;

  // Wireframe torus
  const torusGeo = new THREE.TorusGeometry(2.5, 0.8, 8, 50);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0x00d4ff,
    wireframe: true,
    transparent: true,
    opacity: 0.06,
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.position.set(4, -1, -2);
  scene.add(torus);

  // Wireframe sphere
  const sphereGeo = new THREE.SphereGeometry(1.2, 16, 16);
  const sphereMat = new THREE.MeshBasicMaterial({
    color: 0x7b2fff,
    wireframe: true,
    transparent: true,
    opacity: 0.07,
  });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  sphere.position.set(-4, 2, -3);
  scene.add(sphere);

  // Icosahedron
  const icoGeo = new THREE.IcosahedronGeometry(0.8, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0xff2d78,
    wireframe: true,
    transparent: true,
    opacity: 0.08,
  });
  const ico = new THREE.Mesh(icoGeo, icoMat);
  ico.position.set(3, 3, -4);
  scene.add(ico);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  let time = 0;
  function animate() {
    time += 0.005;
    torus.rotation.x = time * 0.3 + mouseY * 0.1;
    torus.rotation.y = time * 0.5 + mouseX * 0.1;
    sphere.rotation.x = time * 0.4;
    sphere.rotation.y = time * 0.2 - mouseX * 0.08;
    ico.rotation.x = time * 0.6;
    ico.rotation.z = time * 0.3 + mouseY * 0.05;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();

// ── PARALLAX on mouse move ──
(function initParallax() {
  const homeVisual = document.querySelector('.home-visual');
  if (!homeVisual) return;

  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    homeVisual.querySelectorAll('.profile-ring').forEach((ring, i) => {
      const factor = (i + 1) * 0.5;
      ring.style.transform = `translate(${x * factor}px, ${y * factor}px) rotate(${ring.style.transform?.match(/rotate\(([^)]+)\)/)?.[1] || '0deg'})`;
    });
  });
})();

// ── Glitch text on hover ──
(function initGlitchHover() {
  const glitches = document.querySelectorAll('.glitch');
  glitches.forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = '';
    });
  });
})();

//FOR PROJECT SECTION


// =====================================
// 3D PROJECT CARD MOUSE TILT
// =====================================

const projectCards = document.querySelectorAll(".project-card-3d");

projectCards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {
    if (window.matchMedia("(hover: none)").matches) return;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;

    card.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });

});


// =====================================
// PROJECT CATEGORY FILTER
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card-3d");

filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    cards.forEach((card) => {

      const category = card.dataset.category;
      const show = filter === "all" || category === filter;

      card.style.display = show ? "block" : "none";

    });

  });

});
