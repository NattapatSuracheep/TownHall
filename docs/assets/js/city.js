// City skyline: static silhouette buildings filling the strip's width,
// each with a handful of randomly-lit windows. Sits in normal flow above
// the footer — doesn't float or follow scroll. Shared by index.html and
// reports/*.html.
(function () {
  var skylineWrap = document.querySelector('.skyline');
  if (!skylineWrap) return;

  var skylineWidth = skylineWrap.clientWidth || window.innerWidth;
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
})();
