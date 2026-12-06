function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html') ||
        (path === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// === NAV TOGGLE ===
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.querySelectorAll('span').forEach((s, i) => {
      if (links.classList.contains('open')) {
        if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
        if (i === 1) s.style.opacity = '0';
        if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        s.style.transform = ''; s.style.opacity = '';
      }
    });
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

// === PARTICLE BACKGROUND ===
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const count = Math.min(80, Math.floor(window.innerWidth / 18));

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha})`;
      ctx.shadowColor = '#00d4ff';
      ctx.shadowBlur = 6;
      ctx.fill();

      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    // Draw lines between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (d < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 212, 255, ${0.08 * (1 - d / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// === TYPING ANIMATION ===
function initTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  const texts = el.getAttribute('data-texts').split('|');
  let ti = 0, ci = 0, deleting = false;

  function type() {
    const current = texts[ti];
    if (!deleting) {
      el.textContent = current.slice(0, ci + 1);
      ci++;
      if (ci === current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      el.textContent = current.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        ti = (ti + 1) % texts.length;
      }
    }
    setTimeout(type, deleting ? 60 : 100);
  }
  type();
}

// === SCROLL FADE IN ===
function initScrollFade() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// === XP BAR ANIMATION ===
function initXpBar() {
  const fill = document.querySelector('.xp-fill');
  if (!fill) return;
  const target = fill.getAttribute('data-width') || '72';
  setTimeout(() => { fill.style.width = target + '%'; }, 300);
}

// === SKILL BARS ===
function initSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.style.width = bar.getAttribute('data-width') + '%';
        });
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skill-category').forEach(cat => observer.observe(cat));
}

// === COUNTER ANIMATION ===
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = Math.ceil(target / 50);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(timer);
  }, 40);
}

function initCounters() {
  document.querySelectorAll('[data-counter]').forEach(el => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCounter(el, parseInt(el.getAttribute('data-counter')), el.getAttribute('data-suffix') || '');
        observer.unobserve(el);
      }
    });
    observer.observe(el);
  });
}

// === MODAL SYSTEM ===
function initModals() {
  const overlay = document.querySelector('.modal-overlay');
  if (!overlay) return;
  const closeBtn = overlay.querySelector('.modal-close');

  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-modal');
      const content = document.getElementById(targetId);
      if (!content) return;
      overlay.querySelector('.modal-body').innerHTML = content.innerHTML;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const close = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// === CERT MODAL ===
function initCertModal() {
  const overlay = document.getElementById('cert-modal');
  if (!overlay) return;

  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
      const name = card.getAttribute('data-cert-name');
      const issuer = card.getAttribute('data-cert-issuer');
      const date = card.getAttribute('data-cert-date');
      const img = card.getAttribute('data-cert-img');
      const link = card.getAttribute('data-cert-link');
      const download = card.getAttribute('data-cert-download');

      overlay.querySelector('.modal-cert-info h3').textContent = name;
      overlay.querySelector('.modal-cert-info .cert-issuer-text').textContent = issuer;
      overlay.querySelector('.modal-cert-info .cert-date-text').textContent = date;

      const imgEl = overlay.querySelector('.modal-cert-img');
      if (img) { 
        imgEl.src = img; 
        imgEl.style.display = 'block'; 
      } else { 
        imgEl.style.display = 'none'; 
      }

      const linkEl = overlay.querySelector('.modal-cert-link');
      if (link && link !== '#') { 
        linkEl.href = link; 
        linkEl.style.display = 'inline-flex'; 
      } else { 
        linkEl.style.display = 'none'; 
      }

      const viewEl = overlay.querySelector('.modal-cert-view');
      if (download && download !== '#') { 
        viewEl.href = download; 
        viewEl.style.display = 'inline-flex'; 
      } else { 
        viewEl.style.display = 'none'; 
      }

      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  overlay.querySelector('.modal-close').addEventListener('click', () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  });
  overlay.addEventListener('click', e => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// === CONTACT FORM ===
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status');

(function() {
    emailjs.init("LKI2AZPN-pfy20nap");
  })();
 
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const subject = form.querySelector('#subject').value.trim();
    const message = form.querySelector('#message').value.trim();
 
    if (!name || !email || !subject || !message) {
      status.textContent = '⚠ All fields required, Hunter.';
      status.className = 'form-status error';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = '⚠ Invalid email address.';
      status.className = 'form-status error';
      return;
    }
 
    // Show loading state
    status.textContent = '⚡ Transmitting message...';
    status.className = 'form-status';
 
    // Send email using EmailJS
    emailjs.send('service_muvw4eo', 'template_isv4wbe', {
      from_name: name,
      from_email: email,
      subject: subject,
      message: message,
      to_email: 'sanjay.mudumby@gmail.com'
    })
    .then(function(response) {
      status.textContent = '✓ Message transmitted successfully! I\'ll respond within 24 hours.';
      status.className = 'form-status success';
      form.reset();
      setTimeout(() => { status.className = 'form-status'; }, 5000);
    }, function(error) {
      status.textContent = '⚠ Transmission failed. Please try again or email directly.';
      status.className = 'form-status error';
    });
  });
}

// === CURSOR GLOW ===
function initCursorGlow() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position:fixed;width:20px;height:20px;border-radius:50%;
    background:rgba(0,212,255,0.15);border:1px solid rgba(0,212,255,0.5);
    pointer-events:none;z-index:99999;transform:translate(-50%,-50%);
    transition:width 0.2s,height 0.2s,opacity 0.2s;
    box-shadow:0 0 10px rgba(0,212,255,0.4);
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  document.querySelectorAll('a,button,.btn,.cert-card,.project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '40px'; cursor.style.height = '40px';
      cursor.style.background = 'rgba(0,212,255,0.1)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '20px'; cursor.style.height = '20px';
      cursor.style.background = 'rgba(0,212,255,0.15)';
    });
  });
}

// === 3D PROFILE TILT ===
function init3DTilt() {
  const cards = document.querySelectorAll('.tilt-3d');
  if (!cards.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const maxTilt = 10;
  const maxParallax = 6;
  const ease = 0.12;

  cards.forEach((card, index) => {
    let glare = card.querySelector('.tilt-glare');
    if (!glare) {
      glare = document.createElement('div');
      glare.className = 'tilt-glare';
      glare.setAttribute('aria-hidden', 'true');
      card.appendChild(glare);
    }

    let targetRx = 0, targetRy = 0, targetPx = 0, targetPy = 0, targetGlare = 0;
    let currentRx = 0, currentRy = 0, currentPx = 0, currentPy = 0, currentGlare = 0;
    let mx = 50, my = 50;
    let rafId = null;
    let isTouching = false;
    let isVisible = true;
    const phaseOffset = index * 1.3;

    function applyStyles() {
      card.style.setProperty('--rx', `${currentRx.toFixed(3)}deg`);
      card.style.setProperty('--ry', `${currentRy.toFixed(3)}deg`);
      card.style.setProperty('--px', `${currentPx.toFixed(2)}px`);
      card.style.setProperty('--py', `${currentPy.toFixed(2)}px`);
      card.style.setProperty('--mx', `${mx.toFixed(1)}%`);
      card.style.setProperty('--my', `${my.toFixed(1)}%`);
      card.style.setProperty('--glare-alpha', currentGlare.toFixed(3));
    }

    function updateFrame(now) {
      if (isCoarsePointer && !isTouching) {
        const t = (now || performance.now()) * 0.001 + phaseOffset;
        targetRx = Math.sin(t * 1.35) * 6.5;
        targetRy = Math.cos(t * 1.0) * 8.5;
        targetPx = Math.cos(t * 1.0) * 5;
        targetPy = Math.sin(t * 1.35) * 4;
        mx = 50 + Math.cos(t * 1.0) * 28;
        my = 50 + Math.sin(t * 1.35) * 24;
        targetGlare = 1;
      }

      currentRx += (targetRx - currentRx) * ease;
      currentRy += (targetRy - currentRy) * ease;
      currentPx += (targetPx - currentPx) * ease;
      currentPy += (targetPy - currentPy) * ease;
      currentGlare += (targetGlare - currentGlare) * ease;
      applyStyles();

      if (isCoarsePointer) {
        if (isVisible) {
          rafId = requestAnimationFrame(updateFrame);
        } else {
          rafId = null;
        }
        return;
      }

      const settled =
        Math.abs(targetRx - currentRx) < 0.01 &&
        Math.abs(targetRy - currentRy) < 0.01 &&
        Math.abs(targetPx - currentPx) < 0.01 &&
        Math.abs(targetPy - currentPy) < 0.01 &&
        Math.abs(targetGlare - currentGlare) < 0.005;

      if (!settled) {
        rafId = requestAnimationFrame(updateFrame);
      } else {
        card.style.setProperty('--rx', `${targetRx}deg`);
        card.style.setProperty('--ry', `${targetRy}deg`);
        card.style.setProperty('--px', `${targetPx}px`);
        card.style.setProperty('--py', `${targetPy}px`);
        card.style.setProperty('--glare-alpha', `${targetGlare}`);
        rafId = null;
      }
    }

    function startLoop() {
      if (!rafId) rafId = requestAnimationFrame(updateFrame);
    }

    function updateFromClientPoint(clientX, clientY, glareLevel = 1) {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;
      const nx = Math.max(-1, Math.min(1, (x - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (y - 0.5) * 2));

      targetRx = -ny * maxTilt;
      targetRy = nx * maxTilt;
      targetPx = nx * maxParallax;
      targetPy = ny * maxParallax;
      mx = Math.max(0, Math.min(100, x * 100));
      my = Math.max(0, Math.min(100, y * 100));
      targetGlare = glareLevel;
      startLoop();
    }

    if (isCoarsePointer) {
      card.classList.add('is-tilting');
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) {
            startLoop();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        }, { threshold: 0.05 });
        observer.observe(card);
      }
      startLoop();
    }

    card.addEventListener('mouseenter', () => {
      if (isCoarsePointer) return;
      card.classList.add('is-tilting');
      targetGlare = 1;
      startLoop();
    });

    card.addEventListener('mousemove', e => {
      if (isCoarsePointer) return;
      updateFromClientPoint(e.clientX, e.clientY, 1);
    });

    card.addEventListener('mouseleave', () => {
      if (isCoarsePointer) return;
      card.classList.remove('is-tilting');
      targetRx = 0;
      targetRy = 0;
      targetPx = 0;
      targetPy = 0;
      targetGlare = 0;
      startLoop();
    });

    card.addEventListener('touchstart', e => {
      if (!e.touches.length) return;
      isTouching = true;
      card.classList.add('is-tilting');
      updateFromClientPoint(e.touches[0].clientX, e.touches[0].clientY, 1.25);
    }, { passive: true });

    card.addEventListener('touchmove', e => {
      if (!e.touches.length) return;
      updateFromClientPoint(e.touches[0].clientX, e.touches[0].clientY, 1.25);
    }, { passive: true });

    card.addEventListener('touchend', () => {
      isTouching = false;
      if (!isCoarsePointer) {
        card.classList.remove('is-tilting');
        targetRx = 0;
        targetRy = 0;
        targetPx = 0;
        targetPy = 0;
        targetGlare = 0;
      }
      startLoop();
    }, { passive: true });

    card.addEventListener('touchcancel', () => {
      isTouching = false;
      if (!isCoarsePointer) {
        card.classList.remove('is-tilting');
        targetRx = 0;
        targetRy = 0;
        targetPx = 0;
        targetPy = 0;
        targetGlare = 0;
      }
      startLoop();
    }, { passive: true });
  });
}

// === INIT ALL ===
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initNavToggle();
  initParticles();
  initTyping();
  initScrollFade();
  initXpBar();
  initSkillBars();
  initCounters();
  initModals();
  initCertModal();
  initContactForm();
  initCursorGlow();
  init3DTilt();
});
