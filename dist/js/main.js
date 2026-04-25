/* ==========================================================
   main.js — App entry point
   Wires up cursor, before/after sliders, reveal animations,
   and the Three.js hero scene.
   ========================================================== */
import { initCursor } from './cursor.js';
import { initBeforeAfterSliders } from './before-after.js';
import { initReveal } from './reveal.js';
import { initHeroScene } from './hero-3d.js';

function init() {
  initCursor();
  initBeforeAfterSliders();
  initReveal();
  initHeroScene();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
