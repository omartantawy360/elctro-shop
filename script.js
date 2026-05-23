/* ============================================
   TECH STORE - Main JavaScript
   ============================================ */

// ── Navbar: sticky + blur on scroll ──────────────────────────────────────────
const navbar   = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    scrollTopBtn.classList.remove('opacity-0', 'translate-y-4');
    scrollTopBtn.classList.add('opacity-100', 'translate-y-0');
  } else {
    navbar.classList.remove('scrolled');
    scrollTopBtn.classList.add('opacity-0', 'translate-y-4');
    scrollTopBtn.classList.remove('opacity-100', 'translate-y-0');
  }
});

// ── Scroll to top ─────────────────────────────────────────────────────────────
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Mobile menu toggle ────────────────────────────────────────────────────────
const menuBtn    = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// ── Smooth scroll for all anchor links ───────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Product filter tabs ───────────────────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('#products-grid .product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    productCards.forEach(card => {
      const category = card.dataset.category;
      const show = filter === 'all' || category === filter;

      if (show) {
        card.style.display = '';
        // Trigger re-animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        requestAnimationFrame(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ── Add to cart button ────────────────────────────────────────────────────────
const cartToast = document.getElementById('cart-toast');
let toastTimeout;

document.querySelectorAll('.add-cart-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Animate button
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

    // Show toast
    clearTimeout(toastTimeout);
    cartToast.classList.remove('translate-y-20', 'opacity-0');
    cartToast.classList.add('translate-y-0', 'opacity-100');

    toastTimeout = setTimeout(() => {
      cartToast.classList.add('translate-y-20', 'opacity-0');
      cartToast.classList.remove('translate-y-0', 'opacity-100');
      // Reset button after toast hides
      setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';
        btn.style.background = '';
      }, 500);
    }, 2500);
  });
});

// ── Wishlist toggle ───────────────────────────────────────────────────────────
document.querySelectorAll('.action-btn').forEach(btn => {
  if (btn.querySelector('.fa-heart')) {
    btn.addEventListener('click', () => {
      const icon = btn.querySelector('i');
      icon.classList.toggle('fa-regular');
      icon.classList.toggle('fa-solid');
      icon.classList.toggle('text-red-500');
    });
  }
});

// ── Countdown Timer ───────────────────────────────────────────────────────────
function startCountdown() {
  // Set target: 3 days from now
  const target = new Date();
  target.setDate(target.getDate() + 3);
  target.setHours(target.getHours() + 12);

  function update() {
    const now  = new Date();
    const diff = target - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent    = '00';
      document.getElementById('cd-hours').textContent   = '00';
      document.getElementById('cd-minutes').textContent = '00';
      document.getElementById('cd-seconds').textContent = '00';
      return;
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const pad = n => String(n).padStart(2, '0');

    document.getElementById('cd-days').textContent    = pad(days);
    document.getElementById('cd-hours').textContent   = pad(hours);
    document.getElementById('cd-minutes').textContent = pad(minutes);
    document.getElementById('cd-seconds').textContent = pad(seconds);
  }

  update();
  setInterval(update, 1000);
}

startCountdown();

// ── Intersection Observer: reveal animations ──────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Add reveal class to section children
const revealTargets = [
  '.category-card',
  '.product-card',
  '.feature-card',
  '.testimonial-card',
  '.section-header',
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger delay based on index within parent
    const siblings = el.parentElement.querySelectorAll(selector.split(' ').pop());
    const idx = Array.from(siblings).indexOf(el);
    el.style.transitionDelay = `${idx * 0.08}s`;
    revealObserver.observe(el);
  });
});

// ── Navbar active link highlight on scroll ────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.style.color = '#fff';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Parallax subtle effect on hero blobs ─────────────────────────────────────
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth  - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  document.querySelectorAll('.blob-1, .blob-2, .blob-3').forEach((blob, i) => {
    const factor = (i + 1) * 0.4;
    blob.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});
