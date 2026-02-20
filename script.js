/**
 * WEB COMPUTER TECHNICAL RESEARCH INSTITUTE
 * Main Script – Interactions, Animations & Form Handling
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────
     1. NAVBAR: Scroll Behaviour & Hamburger
  ───────────────────────────────────────── */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ─────────────────────────────────────────
     2. SMOOTH SCROLL for anchor links
  ───────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = navbar.offsetHeight;
        const top  = target.getBoundingClientRect().top + window.scrollY - navH - 12;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─────────────────────────────────────────
     3. ACTIVE NAV LINK on scroll
  ───────────────────────────────────────── */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const highlightNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
        navAnchors.forEach(a => a.classList.remove('active-link'));
        const active = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
        if (active) active.classList.add('active-link');
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ─────────────────────────────────────────
     4. SCROLL REVEAL ANIMATION
  ───────────────────────────────────────── */
  const revealEls = document.querySelectorAll(
    '.course-card, .prog-card, .testimonial-card, .contact-card,' +
    '.about-stat-card, .quick-item, .rating-block'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 60);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => observer.observe(el));

  /* ─────────────────────────────────────────
     5. HERO PARTICLE SYSTEM
  ───────────────────────────────────────── */
  const particleContainer = document.getElementById('particles');
  if (particleContainer) {
    const count = 24;
    for (let i = 0; i < count; i++) {
      createParticle(i);
    }

    function createParticle(i) {
      const p    = document.createElement('div');
      const size = Math.random() * 3 + 1;
      const x    = Math.random() * 100;
      const y    = Math.random() * 100;
      const dur  = Math.random() * 8 + 6;
      const del  = Math.random() * 4;
      const colors = ['rgba(224,30,39,0.5)', 'rgba(245,197,24,0.4)', 'rgba(255,255,255,0.25)'];
      const color  = colors[Math.floor(Math.random() * colors.length)];

      Object.assign(p.style, {
        position:        'absolute',
        width:           `${size}px`,
        height:          `${size}px`,
        borderRadius:    '50%',
        background:      color,
        left:            `${x}%`,
        top:             `${y}%`,
        animation:       `particleFloat ${dur}s ${del}s ease-in-out infinite`,
        pointerEvents:   'none',
      });

      particleContainer.appendChild(p);
    }

    // Inject keyframes for particles
    if (!document.getElementById('particle-kf')) {
      const style = document.createElement('style');
      style.id = 'particle-kf';
      style.textContent = `
        @keyframes particleFloat {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.6; }
          33%       { transform: translateY(-20px) translateX(10px); opacity: 1; }
          66%       { transform: translateY(-10px) translateX(-8px); opacity: 0.7; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  /* ─────────────────────────────────────────
     6. ADMISSION FORM SUBMISSION
  ───────────────────────────────────────── */
  window.handleFormSubmit = function (e) {
    e.preventDefault();

    const name   = document.getElementById('studentName').value.trim();
    const mobile = document.getElementById('mobileNumber').value.trim();
    const course = document.getElementById('courseSelect').value;
    const msg    = document.getElementById('message').value.trim();

    if (!name || !mobile || !course) {
      showToast('Please fill all required fields!', 'error');
      return;
    }
    if (!/^[0-9]{10}$/.test(mobile)) {
      showToast('Please enter a valid 10-digit mobile number!', 'error');
      return;
    }

    const btn  = document.getElementById('submit-form-btn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    btn.disabled  = true;

    // Build WhatsApp message
    const waMsg = encodeURIComponent(
      `📚 *New Enrollment Inquiry*\n\n` +
      `👤 Name: ${name}\n` +
      `📱 Mobile: ${mobile}\n` +
      `📖 Course: ${course}\n` +
      `💬 Message: ${msg || 'N/A'}\n\n` +
      `_From: Web Computer Institute Website_`
    );

    // Simulate brief loading, then show success + open WhatsApp
    setTimeout(() => {
      const form    = document.getElementById('admissionForm');
      const success = document.getElementById('formSuccess');
      form.style.display    = 'none';
      success.style.display = 'block';

      // Open WhatsApp with prefilled message
      window.open(`https://wa.me/916201612788?text=${waMsg}`, '_blank');
    }, 1200);
  };

  /* ─────────────────────────────────────────
     7. TOAST NOTIFICATION
  ───────────────────────────────────────── */
  function showToast(msg, type = 'success') {
    const existing = document.querySelector('.wc-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'wc-toast';
    toast.textContent = msg;

    const bg = type === 'error'
      ? 'linear-gradient(135deg,#e01e27,#b01319)'
      : 'linear-gradient(135deg,#25D366,#1abe5a)';

    Object.assign(toast.style, {
      position:    'fixed',
      bottom:      '6rem',
      right:       '1.5rem',
      background:  bg,
      color:       '#fff',
      padding:     '0.8rem 1.5rem',
      borderRadius:'12px',
      fontWeight:  '700',
      fontSize:    '0.9rem',
      zIndex:      '99999',
      boxShadow:   '0 8px 30px rgba(0,0,0,0.4)',
      transform:   'translateY(20px)',
      opacity:     '0',
      transition:  'all 0.3s ease',
      maxWidth:    '300px',
    });

    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity   = '1';
    });

    setTimeout(() => {
      toast.style.transform = 'translateY(20px)';
      toast.style.opacity   = '0';
      setTimeout(() => toast.remove(), 350);
    }, 3500);
  }

  /* ─────────────────────────────────────────
     8. TICKER PAUSE ON HOVER
  ───────────────────────────────────────── */
  const ticker = document.querySelector('.ticker-track');
  if (ticker) {
    ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
    ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
  }

  /* ─────────────────────────────────────────
     9. ACTIVE NAV LINK STYLE INJECTION
  ───────────────────────────────────────── */
  if (!document.getElementById('nav-active-style')) {
    const s = document.createElement('style');
    s.id = 'nav-active-style';
    s.textContent = `.nav-links a.active-link { color: var(--white) !important; }`;
    document.head.appendChild(s);
  }

  /* ─────────────────────────────────────────
     10. COURSE CARD CLICK TO ENROLL
  ───────────────────────────────────────── */
  document.querySelectorAll('.course-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const card   = this.closest('.course-card');
      const course = card ? card.querySelector('h3')?.textContent : '';
      const sel    = document.getElementById('courseSelect');
      if (sel && course) {
        const opts = Array.from(sel.options);
        const match = opts.find(o => o.text.toLowerCase().includes(course.toLowerCase().split(' ')[0]));
        if (match) sel.value = match.value;
      }
      const admissionSection = document.getElementById('admission');
      if (admissionSection) {
        const top = admissionSection.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 12;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ─────────────────────────────────────────
     11. COUNTER ANIMATION for Stats (when visible)
  ───────────────────────────────────────── */
  const statBigs = document.querySelectorAll('.stat-big');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el  = entry.target;
        const raw = el.textContent.trim();
        // Only animate pure numeric-looking ones
        const match = raw.match(/^(\d+)/);
        if (match) {
          const end   = parseInt(match[1]);
          const rest  = raw.slice(match[0].length);
          animateCounter(el, end, rest);
        }
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statBigs.forEach(el => counterObserver.observe(el));

  function animateCounter(el, end, suffix) {
    const duration = 1600;
    const start    = performance.now();
    const update   = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(ease * end) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  /* ─────────────────────────────────────────
     12. PAGE LOAD ANIMATION
  ───────────────────────────────────────── */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });

})();
