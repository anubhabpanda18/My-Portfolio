/* =============================================
   PARTICLE SYSTEM - particles.js
============================================= */

(function () {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], mouseX = 0, mouseY = 0;
  const PARTICLE_COUNT = 100;
  const CONNECTION_DIST = 140;
  const MOUSE_REPEL_DIST = 120;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x = Math.random() * W;
      this.y = initial ? Math.random() * H : H + 10;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = -Math.random() * 0.5 - 0.1;
      this.size = Math.random() * 1.5 + 0.5;
      this.baseAlpha = Math.random() * 0.5 + 0.1;
      this.alpha = this.baseAlpha;
      this.life = 0;
      this.maxLife = Math.random() * 400 + 200;

      // Colors: cyan, purple, pink
      const colors = [
        `0, 212, 255`,
        `123, 47, 255`,
        `255, 45, 120`,
      ];
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.pulse = Math.random() * Math.PI * 2;
    }

    update() {
      this.life++;
      this.pulse += 0.02;

      // Mouse repulsion
      const dx = this.x - mouseX;
      const dy = this.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < MOUSE_REPEL_DIST) {
        const force = (MOUSE_REPEL_DIST - dist) / MOUSE_REPEL_DIST;
        this.vx += (dx / dist) * force * 0.3;
        this.vy += (dy / dist) * force * 0.3;
      }

      // Dampen velocity
      this.vx *= 0.98;
      this.vy *= 0.98;

      // Add slight upward drift
      this.vy += -0.002;

      this.x += this.vx;
      this.y += this.vy;

      // Wrap horizontal
      if (this.x < 0) this.x = W;
      if (this.x > W) this.x = 0;

      // Fade in/out with life
      const lifeRatio = this.life / this.maxLife;
      if (lifeRatio < 0.1) {
        this.alpha = this.baseAlpha * (lifeRatio / 0.1);
      } else if (lifeRatio > 0.8) {
        this.alpha = this.baseAlpha * (1 - (lifeRatio - 0.8) / 0.2);
      } else {
        this.alpha = this.baseAlpha + Math.sin(this.pulse) * 0.05;
      }

      if (this.life >= this.maxLife || this.y < -20) {
        this.reset(false);
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = `rgba(${this.color}, 1)`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(${this.color}, 0.8)`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(new Particle());
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONNECTION_DIST) {
          const alpha = (1 - dist / CONNECTION_DIST) * 0.15;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = `rgba(0, 212, 255, 1)`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function drawMouseConnections() {
    for (let p of particles) {
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 200) {
        const alpha = (1 - dist / 200) * 0.4;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = `rgba(0, 212, 255, 1)`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouseX, mouseY);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  // Occasional grid flash lines
  let gridFlash = { active: false, x: 0, timer: 0 };

  function drawGridEffect() {
    if (Math.random() < 0.003 && !gridFlash.active) {
      gridFlash.active = true;
      gridFlash.x = Math.random() * W;
      gridFlash.timer = 0;
    }

    if (gridFlash.active) {
      gridFlash.timer++;
      const alpha = Math.sin(gridFlash.timer / 20 * Math.PI) * 0.15;
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.strokeStyle = 'rgba(0, 212, 255, 1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gridFlash.x, 0);
      ctx.lineTo(gridFlash.x, H);
      ctx.stroke();
      ctx.restore();

      if (gridFlash.timer > 20) gridFlash.active = false;
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);

    drawConnections();
    drawMouseConnections();
    drawGridEffect();

    for (let p of particles) {
      p.update();
      p.draw();
    }

    requestAnimationFrame(loop);
  }

  // Events
  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Init
  resize();
  initParticles();
  loop();
})();
