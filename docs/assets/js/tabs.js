// Summary / Details tabs on report pages: click a .tab to show its matching
// .tab-panel (matched by data-tab / data-panel) and hide the rest.
// Shared by reports/*.html.
(function () {
  var tabs = document.querySelectorAll('.tab');
  if (!tabs.length) return;
  var panels = document.querySelectorAll('.tab-panel');

  for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener('click', function (e) {
      var target = e.currentTarget.getAttribute('data-tab');
      for (var j = 0; j < tabs.length; j++) {
        tabs[j].classList.toggle('active', tabs[j] === e.currentTarget);
      }
      for (var k = 0; k < panels.length; k++) {
        panels[k].classList.toggle('active', panels[k].getAttribute('data-panel') === target);
      }
    });
  }
})();
