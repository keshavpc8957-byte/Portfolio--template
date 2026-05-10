/* ===================================================
   ALEX NOVA PORTFOLIO — script.js
   Full Interactive Logic
=================================================== */

'use strict';

/* ─── DOM Ready ─── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initParticles();
  initCursor();
  initScrollProgress();
  initNavbar();
  initTypingEffect();
  initHeroTilt();
  initRevealOnScroll();
  initSkillBars();
  initCircularSkills();
  initSkillFilter();
  initProjectFilter();
  initProjectSearch();
  initProjectModal();
  initTiltCards();
  initTestimonialCarousel();
  initCounters();
  initContactForm();
  initBackToTop();
  initMusicToggle();
  initMouseGlow();
  addSvgDefs();
});

/* ══════════════════════════════════════════
   LOADER
══════════════════════════════════════════ */
function initLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 2400);
  });
  // Fallback
  setTimeout(() => loader.classList.add('hidden'), 4000);
}

/* ══════════════════════════════════════════
   PARTICLES CANVAS
══════════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], mouse = { x: null, y: null };
  const PARTICLE_COUNT = 80;
  const CONNECT_DIST = 120;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.4 + 0.1;
      this.color = Math.random() > 0.5 ? '0,245,255' : '124,58,237';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
      // mouse repulsion
      if (mouse.x) {
        const dx = this.x - mouse.x, dy = this.y - mouse.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 80) {
          this.x += dx / dist * 1.5;
          this.y += dy / dist * 1.5;
        }
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i+1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        if (dist < CONNECT_DIST) {
          const alpha = (1 - dist/CONNECT_DIST) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,245,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
  }

  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('resize', () => { resize(); createParticles(); });
  resize(); createParticles(); animate();
}

/* ══════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════ */
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let ringX = 0, ringY = 0, dotX = 0, dotY = 0;

  document.addEventListener('mousemove', e => {
    dotX = e.clientX; dotY = e.clientY;
    dot.style.left = dotX + 'px';
    dot.style.top = dotY + 'px';
  });

  (function animateRing() {
    ringX += (dotX - ringX) * 0.12;
    ringY += (dotY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.querySelectorAll('a, button, .tilt-card, input, textarea, .skill-cat-btn, .filter-btn, .project-link-btn, .project-detail-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform = 'translate(-50%,-50%) scale(0)';
      ring.style.width = '60px'; ring.style.height = '60px';
      ring.style.borderColor = 'var(--accent)';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.width = '36px'; ring.style.height = '36px';
      ring.style.borderColor = 'rgba(0,245,255,0.5)';
    });
  });
}

/* ══════════════════════════════════════════
   MOUSE GLOW FOLLOWER
══════════════════════════════════════════ */
function initMouseGlow() {
  const glow = document.getElementById('cursor-glow');
  let gx = 0, gy = 0, tx = 0, ty = 0;
  document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
  (function animateGlow() {
    gx += (tx - gx) * 0.06;
    gy += (ty - gy) * 0.06;
    glow.style.left = gx + 'px';
    glow.style.top = gy + 'px';
    requestAnimationFrame(animateGlow);
  })();
}

/* ══════════════════════════════════════════
   SCROLL PROGRESS BAR
══════════════════════════════════════════ */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrollTop / docH * 100) + '%';
  }, { passive: true });
}

/* ══════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════ */
function initNavbar() {
  const nav = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    // Active link
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 200) current = s.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.dataset.section === current);
    });
    // Back to top
    document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

/* ══════════════════════════════════════════
   TYPING EFFECT
══════════════════════════════════════════ */
function initTypingEffect() {
  const el = document.getElementById('typed-text');
  const words = [
    'Web Experiences',
    'Mobile Apps',
    'AI Solutions',
    'Design Systems',
    'Interactive UIs',
    'Scalable APIs'
  ];
  let wi = 0, ci = 0, deleting = false;
  const SPEED_TYPE = 90, SPEED_DEL = 50, PAUSE = 1800;

  function type() {
    const word = words[wi];
    if (deleting) {
      el.textContent = word.substring(0, --ci);
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 400); return; }
    } else {
      el.textContent = word.substring(0, ++ci);
      if (ci === word.length) { deleting = true; setTimeout(type, PAUSE); return; }
    }
    setTimeout(type, deleting ? SPEED_DEL : SPEED_TYPE);
  }
  setTimeout(type, 1000);
}

/* ══════════════════════════════════════════
   HERO TILT
══════════════════════════════════════════ */
function initHeroTilt() {
  const heroSection = document.getElementById('hero');
  const tiltEl = document.getElementById('hero-tilt');
  heroSection.addEventListener('mousemove', e => {
    const rect = heroSection.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    tiltEl.style.transform = `perspective(800px) rotateX(${-dy*8}deg) rotateY(${dx*8}deg)`;
  });
  heroSection.addEventListener('mouseleave', () => {
    tiltEl.style.transform = 'perspective(800px) rotateX(0) rotateY(0)';
  });
}

/* ══════════════════════════════════════════
   REVEAL ON SCROLL (Intersection Observer)
══════════════════════════════════════════ */
function initRevealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════
   SKILL BARS
══════════════════════════════════════════ */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width + '%';
        setTimeout(() => { entry.target.style.width = width; }, 200);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  fills.forEach(f => observer.observe(f));
}

/* ══════════════════════════════════════════
   CIRCULAR SKILLS
══════════════════════════════════════════ */
function addSvgDefs() {
  // Add gradient defs to each SVG
  document.querySelectorAll('.circle-skill svg').forEach(svg => {
    const defs = document.createElementNS('http://www.w3.org/2000/svg','defs');
    defs.innerHTML = `<linearGradient id="skillGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:var(--accent);stop-opacity:1"/>
      <stop offset="100%" style="stop-color:var(--accent-2);stop-opacity:1"/>
    </linearGradient>`;
    svg.insertBefore(defs, svg.firstChild);
  });
}

function initCircularSkills() {
  const circles = document.querySelectorAll('.circle-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const pct = parseFloat(el.dataset.percent);
        const circumference = 251.2;
        const offset = circumference - (pct / 100) * circumference;
        setTimeout(() => {
          el.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.23,1,0.32,1)';
          el.style.strokeDashoffset = offset;
        }, 300);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });
  circles.forEach(c => observer.observe(c));
}

/* ══════════════════════════════════════════
   SKILL FILTER
══════════════════════════════════════════ */
function initSkillFilter() {
  const btns = document.querySelectorAll('.skill-cat-btn');
  const cards = document.querySelectorAll('.skill-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;

      cards.forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ══════════════════════════════════════════
   PROJECT FILTER
══════════════════════════════════════════ */
function initProjectFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.filter === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ══════════════════════════════════════════
   PROJECT SEARCH
══════════════════════════════════════════ */
function initProjectSearch() {
  const input = document.getElementById('project-search');
  const cards = document.querySelectorAll('.project-card');

  input.addEventListener('input', () => {
    const query = input.value.toLowerCase().trim();
    // Reset filter buttons
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');

    cards.forEach(card => {
      const title = card.dataset.title.toLowerCase();
      const desc = card.dataset.desc.toLowerCase();
      const tech = card.dataset.tech.toLowerCase();
      const matches = title.includes(query) || desc.includes(query) || tech.includes(query);
      if (query === '' || matches) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
}

/* ══════════════════════════════════════════
   PROJECT MODAL
══════════════════════════════════════════ */
function initProjectModal() {
  const overlay = document.getElementById('project-modal');
  const closeBtn = overlay.querySelector('.modal-close');

  document.querySelectorAll('.project-detail-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      document.getElementById('modal-category').textContent = card.dataset.filter.toUpperCase();
      document.getElementById('modal-title').textContent = card.dataset.title;
      document.getElementById('modal-desc').textContent = card.dataset.desc;
      const techEl = document.getElementById('modal-tech-tags');
      techEl.innerHTML = '';
      card.dataset.tech.split(',').forEach(t => {
        const span = document.createElement('span');
        span.textContent = t.trim();
        techEl.appendChild(span);
      });
      document.getElementById('modal-demo').href = card.dataset.demo;
      document.getElementById('modal-github').href = card.dataset.github;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

/* ══════════════════════════════════════════
   TILT CARDS (Mouse-based 3D)
══════════════════════════════════════════ */
function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    const layer = card.querySelector('.card-3d-layer');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(600px) rotateX(${-dy*6}deg) rotateY(${dx*6}deg) scale(1.02)`;
      if (layer) {
        const mx = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
        const my = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
        layer.style.setProperty('--mx', mx + '%');
        layer.style.setProperty('--my', my + '%');
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale(1)';
    });
  });
}

/* ══════════════════════════════════════════
   TESTIMONIAL CAROUSEL
══════════════════════════════════════════ */
function initTestimonialCarousel() {
  const track = document.getElementById('testimonial-track');
  const slides = track.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('carousel-dots');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  let current = 0;
  let autoTimer;

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function updateDots() {
    dotsContainer.querySelectorAll('.carousel-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function goTo(idx) {
    current = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    updateDots();
    resetAuto();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4000);
  }
  resetAuto();
}

/* ══════════════════════════════════════════
   ANIMATED COUNTERS
══════════════════════════════════════════ */
function initCounters() {
  const allCounters = document.querySelectorAll('.stat-number, .counter-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target.toLocaleString();
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current).toLocaleString();
          }
        }, 16);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  allCounters.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════
   CONTACT FORM
══════════════════════════════════════════ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate submission
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message <span class="btn-glow"></span>';
      btn.disabled = false;
      success.classList.add('visible');
      form.reset();
      // Open mailto as well
      window.location.href = 'mailto:yourmail@example.com?subject=Portfolio Contact&body=Hello Alex!';
      setTimeout(() => success.classList.remove('visible'), 5000);
    }, 1500);
  });
}

/* ══════════════════════════════════════════
   BACK TO TOP
══════════════════════════════════════════ */
function initBackToTop() {
  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ══════════════════════════════════════════
   MUSIC TOGGLE
══════════════════════════════════════════ */
function initMusicToggle() {
  const btn = document.getElementById('music-toggle');
  let playing = false;
  // We create a subtle ambient oscillator
  let audioCtx = null;
  let oscillators = [];

  function startAmbient() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [220, 277.18, 329.63, 415.30];
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const panner = audioCtx.createStereoPanner();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.02, audioCtx.currentTime + 1);
      panner.pan.setValueAtTime((i % 2 === 0 ? -0.3 : 0.3), audioCtx.currentTime);
      osc.connect(gain); gain.connect(panner); panner.connect(audioCtx.destination);
      osc.start();
      // Slow LFO for tremolo feel
      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.frequency.setValueAtTime(0.3 + i*0.1, audioCtx.currentTime);
      lfoGain.gain.setValueAtTime(0.008, audioCtx.currentTime);
      lfo.connect(lfoGain); lfoGain.connect(gain.gain);
      lfo.start();
      oscillators.push({ osc, gain, lfo });
    });
  }

  function stopAmbient() {
    oscillators.forEach(({ osc, gain, lfo }) => {
      gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.8);
      setTimeout(() => { try { osc.stop(); lfo.stop(); } catch(e){} }, 900);
    });
    oscillators = [];
    setTimeout(() => { if(audioCtx){ audioCtx.close(); audioCtx = null; }}, 1000);
  }

  btn.addEventListener('click', () => {
    playing = !playing;
    btn.classList.toggle('playing', playing);
    if (playing) startAmbient(); else stopAmbient();
  });
}

/* ══════════════════════════════════════════
   DOWNLOAD CV
══════════════════════════════════════════ */
document.getElementById('download-cv')?.addEventListener('click', (e) => {
  e.preventDefault();
  // Create a simple text-based CV blob for demo
  const cvContent = `ALEX NOVA — Creative Developer
==================================
Email: yourmail@example.com
GitHub: github.com/alexnova
LinkedIn: linkedin.com/in/alexnova

EXPERIENCE
----------
Senior Frontend Developer — TechNova Inc. (2023–Present)
Full Stack Developer — DigitalCraft Studio (2021–2023)
UI Developer — Pixel Dreams Agency (2020–2021)
Junior Web Developer — StartupHub (2019–2020)

SKILLS
------
Frontend: HTML5, CSS3, JavaScript, React, Vue
Backend: Node.js, Python, SQL, MongoDB
Tools: Git, Docker, Figma
AI: ChatGPT, Claude, AI Integration

EDUCATION
---------
B.Tech Computer Science — MIT University (2018–2022)
Full Stack Certification — Meta (2022–2023)
`;
  const blob = new Blob([cvContent], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'AlexNova_CV.txt'; a.click();
  URL.revokeObjectURL(url);
});

/* ══════════════════════════════════════════
   PARALLAX HERO SHAPES
══════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  const shapes = document.querySelector('.floating-shapes');
  if (shapes) shapes.style.transform = `translateY(${sy * 0.3}px)`;
  const grid = document.querySelector('.hero-bg-grid');
  if (grid) grid.style.transform = `translateY(${sy * 0.15}px)`;
}, { passive: true });

/* ══════════════════════════════════════════
   SMOOTH NAV SCROLL
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ══════════════════════════════════════════
   HIRE ME BUTTON → MAILTO
══════════════════════════════════════════ */
document.querySelectorAll('a[href="mailto:yourmail@example.com"]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Let it open naturally — browser handles mailto
  });
});

/* ══════════════════════════════════════════
   SECTION SNAP / SCROLL BEHAVIOR ENHANCEMENT
══════════════════════════════════════════ */
let isScrolling;
window.addEventListener('scroll', () => {
  clearTimeout(isScrolling);
  isScrolling = setTimeout(() => {
    // No forced snap — just smooth natural scrolling
  }, 150);
}, { passive: true });

/* ══════════════════════════════════════════
   ANIMATED BACKGROUND GRID PULSE
══════════════════════════════════════════ */
(function pulseGrid() {
  const grid = document.querySelector('.hero-bg-grid');
  if (!grid) return;
  let opacity = 1;
  let dir = -0.003;
  setInterval(() => {
    opacity += dir;
    if (opacity < 0.4 || opacity > 1) dir *= -1;
    grid.style.opacity = opacity;
  }, 60);
})();

/* ══════════════════════════════════════════
   GLOWING BUTTON RIPPLE
══════════════════════════════════════════ */
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(255,255,255,0.15);
      transform:scale(0);
      animation:ripple 0.6s linear;
      pointer-events:none;
      width:80px;height:80px;
      left:${e.offsetX-40}px;top:${e.offsetY-40}px;
    `;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple keyframe
const style = document.createElement('style');
style.textContent = `@keyframes ripple{to{transform:scale(4);opacity:0}}`;
document.head.appendChild(style);

/* ══════════════════════════════════════════
   FLOATING SOCIAL DOCK ENTRANCE
══════════════════════════════════════════ */
setTimeout(() => {
  const dock = document.querySelector('.floating-dock');
  if (dock) {
    dock.style.opacity = '0';
    dock.style.transition = 'opacity 0.8s ease';
    setTimeout(() => dock.style.opacity = '1', 100);
  }
}, 3000);

console.log('%c⚡ ALEX NOVA PORTFOLIO', 'font-family:monospace;font-size:20px;color:#00f5ff;text-shadow:0 0 10px #00f5ff;');
console.log('%cBuilt with ❤️ using HTML, CSS & JavaScript', 'font-family:monospace;color:#8888aa;');
