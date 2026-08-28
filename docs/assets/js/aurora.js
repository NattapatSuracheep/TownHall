// Aurora: always animating (own reserved strip above the hero, see
// aurora.css) — re-roll the peak intensity each time the loop restarts for
// variety. Shared by index.html and reports/*.html.
(function () {
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return; // CSS media query already freezes the animation

  var aurora = document.querySelector('.aurora');
  if (!aurora) return;
  aurora.style.setProperty('--peak', (0.5 + Math.random() * 0.3).toFixed(2));
  aurora.addEventListener('animationiteration', function () {
    aurora.style.setProperty('--peak', (0.5 + Math.random() * 0.3).toFixed(2));
  });
})();
