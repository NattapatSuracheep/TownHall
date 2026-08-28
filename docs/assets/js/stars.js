// Twinkling stars: seed a fixed count into .stars, styling handled by
// stars.css. Shared by index.html and reports/*.html.
(function () {
  var starsWrap = document.querySelector('.stars');
  if (!starsWrap) return;
  var STAR_COUNT = 90;
  for (var i = 0; i < STAR_COUNT; i++) {
    var s = document.createElement('div');
    s.className = 'star';
    var size = (Math.random() * 1.6 + 0.6).toFixed(2);
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.top = (Math.random() * 100).toFixed(2) + '%';
    s.style.left = (Math.random() * 100).toFixed(2) + '%';
    s.style.setProperty('--dur', (Math.random() * 3 + 2).toFixed(2) + 's');
    s.style.setProperty('--delay', (Math.random() * 4).toFixed(2) + 's');
    starsWrap.appendChild(s);
  }
})();
