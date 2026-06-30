// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navAnchors = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.section');

// ===== NAVBAR: Scroll effect =====
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Add scrolled class for background change
  navbar.classList.toggle('scrolled', scrollY > 50);

  lastScroll = scrollY;
});

// ===== NAVBAR: Active link tracking =====
function updateActiveLink() {
  const scrollY = window.scrollY + 120;

  sections.forEach((section) => {
    const id = section.getAttribute('id');
    const top = section.offsetTop;
    const height = section.offsetHeight;

    if (scrollY >= top && scrollY < top + height) {
      navAnchors.forEach((a) => a.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

// ===== NAVBAR: Mobile toggle =====
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navAnchors.forEach((link) => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== REVEAL ON SCROLL (Intersection Observer) =====
const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve so animation only plays once
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px',
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 64; // navbar height
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});

// ===== CURSOR GLOW (subtle on hero) =====
const hero = document.querySelector('.hero');

hero.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  hero.style.setProperty(
    'background',
    `radial-gradient(600px circle at ${x}px ${y}px, rgba(0, 212, 255, 0.03), transparent 60%)`
  );
});

hero.addEventListener('mouseleave', () => {
  hero.style.removeProperty('background');
});

// ===== TYPING / COUNTER ANIMATION for stats =====
function animateCounter(el, target) {
  const duration = 1500;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const statNumbers = document.querySelectorAll('.stat-number');

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent.trim();
        const match = text.match(/^(\d+)/);
        if (match) {
          const num = parseInt(match[1], 10);
          const suffix = text.replace(/^\d+/, '');
          el.dataset.suffix = suffix;
          el.textContent = '0' + suffix;
          animateCounter(el, num);
        }
        statsObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

statNumbers.forEach((el) => statsObserver.observe(el));

// ===== CHIP HOVER HAPTIC (subtle scale bounce) =====
document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('mouseenter', () => {
    chip.style.transform = 'translateY(-2px) scale(1.04)';
  });
  chip.addEventListener('mouseleave', () => {
    chip.style.transform = '';
  });
});

// ===== CONTACT FORM: submit feedback =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function () {
    // Show a toast — form will POST to FormSubmit.co naturally
    showToast('Sending your message... 📧');
  });
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
  // Remove existing toast if any
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => toast.classList.add('visible'));

  // Auto-dismiss after 4s
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

console.log(
  '%c🚀 Portfolio loaded successfully',
  'color: #00d4ff; font-size: 14px; font-weight: 600;'
);
