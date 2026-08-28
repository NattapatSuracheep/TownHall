// Drifting clouds: right -> left at their own random pace; once one drifts
// fully off the left edge it's disposed and a fresh one spawns off the
// right edge. Shared by index.html and reports/*.html.
(function () {
  var cloudsWrap = document.querySelector('.clouds');
  if (!cloudsWrap) return;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CLOUD_SPEED = 0.3; // seconds of travel per vw (reduced-motion drifts ~2.5x slower)

  function spawnCloud(startLeftVW) {
    var el = document.createElement('div');
    el.className = 'cloud';
    var widthPx = Math.round(260 + Math.random() * 300);
    var heightPx = Math.round(widthPx * 0.28);
    var vwPx = window.innerWidth / 100;
    var widthVW = widthPx / vwPx;
    var dist = startLeftVW + widthVW + 15;
    var speed = reduced ? CLOUD_SPEED * 2.5 : CLOUD_SPEED;
    var dur = Math.min(90, Math.max(10, dist * speed));
    el.style.top = (Math.random() * 85).toFixed(2) + '%';
    el.style.left = startLeftVW + 'vw';
    el.style.width = widthPx + 'px';
    el.style.height = heightPx + 'px';
    el.style.opacity = (0.35 + Math.random() * 0.3).toFixed(2);
    el.style.setProperty('--dist', dist.toFixed(1) + 'vw');
    el.style.setProperty('--dur', dur.toFixed(1) + 's');
    cloudsWrap.appendChild(el);
    el.addEventListener('animationend', function () {
      el.remove();
      spawnCloud(100); // next one always enters from the right
    });
  }

  var CLOUD_COUNT = 6;
  for (var ci = 0; ci < CLOUD_COUNT; ci++) {
    // seed batch spread across (and a bit beyond) the visible width so the
    // sky isn't empty on load; every respawn after this enters from the right.
    spawnCloud(Math.round(Math.random() * 130 - 20));
  }
})();
