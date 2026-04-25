/* ==========================================================
   before-after.js — Drag-to-compare slider
   ========================================================== */
export function initBeforeAfterSliders() {
  document.querySelectorAll('[data-ba]').forEach(slider => {
    const after = slider.querySelector('.ba-after');
    const handle = slider.querySelector('.ba-handle');
    if (!after || !handle) return;

    let dragging = false;

    function setPos(x) {
      const rect = slider.getBoundingClientRect();
      let pct = ((x - rect.left) / rect.width) * 100;
      pct = Math.max(2, Math.min(98, pct));
      after.style.clipPath = `inset(0 0 0 ${pct}%)`;
      handle.style.left = pct + '%';
    }

    slider.addEventListener('mousedown', (e) => { dragging = true; setPos(e.clientX); });
    slider.addEventListener('touchstart', (e) => { dragging = true; setPos(e.touches[0].clientX); });
    document.addEventListener('mousemove', (e) => { if (dragging) setPos(e.clientX); });
    document.addEventListener('touchmove', (e) => { if (dragging) setPos(e.touches[0].clientX); });
    document.addEventListener('mouseup', () => dragging = false);
    document.addEventListener('touchend', () => dragging = false);

    // Hover preview when not actively dragging
    slider.addEventListener('mousemove', (e) => {
      if (!dragging) {
        const rect = slider.getBoundingClientRect();
        const pct = ((e.clientX - rect.left) / rect.width) * 100;
        const clamped = Math.max(2, Math.min(98, pct));
        after.style.clipPath = `inset(0 0 0 ${clamped}%)`;
        handle.style.left = clamped + '%';
      }
    });

    // Initial nudge animation to teach the interaction
    setTimeout(() => {
      let p = 50;
      let dir = -1;
      const id = setInterval(() => {
        p += dir * 1.5;
        if (p < 35) dir = 1;
        if (p > 65) dir = -1;
        after.style.clipPath = `inset(0 0 0 ${p}%)`;
        handle.style.left = p + '%';
        if (Math.abs(p - 50) < 1.5) {
          clearInterval(id);
          after.style.clipPath = 'inset(0 0 0 50%)';
          handle.style.left = '50%';
        }
      }, 30);
    }, 1500 + Math.random() * 800);
  });
}
