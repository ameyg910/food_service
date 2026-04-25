/* ==========================================================
   reveal.js — Animated counters + reveal-on-scroll
   ========================================================== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1500;
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

export function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        entry.target.querySelectorAll('.counter').forEach(c => {
          if (!c.dataset.done) {
            c.dataset.done = 'true';
            animateCounter(c);
          }
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Hero counters fire immediately (already in viewport)
  document.querySelectorAll('.hero .counter').forEach(c => {
    if (!c.dataset.done) {
      c.dataset.done = 'true';
      animateCounter(c);
    }
  });
}
