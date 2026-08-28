// Comets: always at least one in flight — spawns its replacement the
// moment it finishes, so there's never a gap. Runs regardless of
// reduced-motion (just paced the same, brief small flashes), since these
// are entirely JS-created — unlike aurora/stars, there's no CSS fallback
// appearance if the JS never runs. Shared by index.html and reports/*.html.
(function () {
  var cometsWrap = document.querySelector('.comets');
  if (!cometsWrap) return;
  var COMET_SPEED = 1;

  function spawnComet() {
    var c = document.createElement('div');
    c.className = 'comet';
    c.style.top = (Math.random() * 35).toFixed(2) + '%';
    c.style.left = (55 + Math.random() * 40).toFixed(2) + '%';
    // True diagonal path in real pixels (down-left), computed from the
    // actual viewport so it looks 45-ish-degree regardless of aspect
    // ratio — a fixed vw/vh translate skews mostly-horizontal on wide
    // screens instead of a real diagonal.
    var angleDeg = 135; // fixed 45°-diagonal in CSS's y-down space: down-and-left
    var angleRad = angleDeg * Math.PI / 180;
    var dist = Math.hypot(window.innerWidth, window.innerHeight) * 0.9;
    var dx = Math.round(Math.cos(angleRad) * dist);
    var dy = Math.round(Math.sin(angleRad) * dist);
    c.style.setProperty('--dx', dx + 'px');
    c.style.setProperty('--dy', dy + 'px');
    c.style.setProperty('--rot', (angleDeg + 180) + 'deg'); // trail points backward along the path
    c.style.setProperty('--dur', ((2.8 + Math.random() * 0.4) * COMET_SPEED).toFixed(2) + 's');
    cometsWrap.appendChild(c);
    c.addEventListener('animationend', function () {
      c.remove();
      spawnComet();
    });
  }

  var COMET_COUNT = 1;
  for (var mi = 0; mi < COMET_COUNT; mi++) {
    setTimeout(spawnComet, mi * 900);
  }

  // Fade the whole layer out near the bottom of the page — .comets is
  // fixed to the viewport, so without this comets keep flying across the
  // skyline/footer once scrolled down. Same asymmetric-threshold hysteresis
  // as the skyline dock (see city.js): fade close to the bottom, only
  // un-fade once scrolled back up a bit, so it can't flicker at one edge.
  function updateCometsFade() {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) {
      // Page doesn't scroll at all — top and bottom are the same place,
      // so "near the bottom" never applies.
      cometsWrap.classList.remove('near-bottom');
      return;
    }
    // Start fading half a screen from the bottom, but clamp to the page's
    // actual scrollable range: on a short page, half a viewport can be
    // MORE than the whole scrollable distance, which would fade at load
    // and never reach the un-fade threshold since scrollY can't exceed
    // `scrollable`. Capping at a fraction of `scrollable` keeps an
    // always-reachable un-faded zone near the top regardless of page length.
    var fadeAt = Math.min(window.innerHeight * 0.5, scrollable * 0.7);
    var unfadeAt = Math.min(fadeAt + 100, scrollable * 0.95);
    var distanceFromBottom = scrollable - window.scrollY;
    var faded = cometsWrap.classList.contains('near-bottom');
    if (!faded && distanceFromBottom <= fadeAt) {
      cometsWrap.classList.add('near-bottom');
    } else if (faded && distanceFromBottom > unfadeAt) {
      cometsWrap.classList.remove('near-bottom');
    }
  }
  window.addEventListener('scroll', updateCometsFade, { passive: true });
  window.addEventListener('resize', updateCometsFade);
  updateCometsFade();
})();
