// City skyline: static silhouette buildings filling the footer strip's
// width, each with a handful of randomly-lit windows. Docks into normal
// flow above the footer once the page is scrolled to the bottom.
// Shared by index.html and reports/*.html.
(function () {
  var skylineWrap = document.querySelector('.skyline');
  if (!skylineWrap) return;

  // window.innerWidth, not clientWidth — a sticky element's full-bleed
  // offset isn't always resolved yet at first-paint script-run time in
  // every engine, so measuring itself can return the pre-offset width.
  var skylineWidth = window.innerWidth;
  var x = 0;
  while (x < skylineWidth + 40) {
    var bw = Math.round(18 + Math.random() * 28);
    var bh = Math.round(24 + Math.random() * 64);
    var b = document.createElement('div');
    b.className = 'building';
    b.style.width = bw + 'px';
    b.style.height = bh + 'px';
    var winCount = Math.round(Math.random() * 4);
    for (var wi = 0; wi < winCount; wi++) {
      var win = document.createElement('div');
      win.className = 'window';
      win.style.left = (4 + Math.random() * (bw - 8)).toFixed(1) + 'px';
      win.style.top = (4 + Math.random() * (bh - 10)).toFixed(1) + 'px';
      if (Math.random() < 0.35) win.style.opacity = '0'; // some windows dark
      b.appendChild(win);
    }
    skylineWrap.appendChild(b);
    x += bw + 3;
  }

  // Dock it into normal flow (right above the footer) once the real
  // bottom of the page is actually scrolled to; otherwise keep it
  // floating fixed at the bottom of the viewport. Docking itself adds
  // ~110px to scrollHeight (80px height + 30px margin-top going from
  // fixed to in-flow), which would immediately un-satisfy the same
  // "at bottom" check and flip it back — an infinite dock/undock
  // jiggle. Asymmetric thresholds (dock at the true bottom, only
  // undock once scrolled meaningfully past the docked height) give it
  // hysteresis so the shift it causes can't trigger its own reversal.
  function updateSkylineDock() {
    var distanceFromBottom = document.documentElement.scrollHeight - (window.innerHeight + window.scrollY);
    var docked = skylineWrap.classList.contains('docked');
    if (!docked && distanceFromBottom <= 2) {
      skylineWrap.classList.add('docked');
    } else if (docked && distanceFromBottom > 150) {
      skylineWrap.classList.remove('docked');
    }
  }
  window.addEventListener('scroll', updateSkylineDock, { passive: true });
  window.addEventListener('resize', updateSkylineDock);
  updateSkylineDock();
})();
