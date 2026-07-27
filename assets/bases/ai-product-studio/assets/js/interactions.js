lucide.createIcons();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero rise-in
window.addEventListener('load', () => {
  document.querySelectorAll('[data-rise]').forEach(el => {
    el.classList.remove('opacity-0', 'translate-y-4');
  });
  document.querySelectorAll('[data-drift]').forEach(el => {
    el.classList.remove('opacity-0');
  });
});

// Scroll reveals
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.remove('opacity-0', 'translate-y-4');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

// Nav shadow on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 24) {
    nav.classList.add('shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_18px_44px_-14px_rgba(35,36,39,0.4)]');
  } else {
    nav.classList.remove('shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_18px_44px_-14px_rgba(35,36,39,0.4)]');
  }
}, { passive: true });

// Mobile menu
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('hidden');
});

// Subtle tile drift + bloom parallax
if (!reduceMotion) {
  const tiles = document.querySelectorAll('[data-drift]');
  let t = 0;
  (function drift() {
    t += 0.008;
    tiles.forEach((el, i) => {
      const base = el.classList.contains('rotate-6') ? 6 : el.classList.contains('-rotate-6') ? -6 : 3;
      el.style.transform = `translateY(${Math.sin(t + i * 2) * 6}px) rotate(${base + Math.sin(t * 0.7 + i) * 2}deg)`;
    });
    requestAnimationFrame(drift);
  })();

  const bloom = document.getElementById('bloom');
  window.addEventListener('pointermove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 24;
    const y = (e.clientY / window.innerHeight - 0.5) * 24;
    bloom.style.transform = `translate(${x}px, ${y}px)`;
  }, { passive: true });
}
