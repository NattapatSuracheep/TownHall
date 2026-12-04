// Project dropdown on the home page: show only the cards whose data-project
// lists the selected project id, hide a Published / Upcoming section left
// with no card, and swap the hero kicker, page title and footer to the
// selected <option>'s data-kicker / data-title / data-footer.
// The default is the <option selected> in the markup (the current project).
// The choice is kept in sessionStorage, so coming back from a report keeps
// it, while a fresh visit starts on the default. Home page only.
(function () {
  var select = document.getElementById('project-select');
  if (!select) return;
  var cards = document.querySelectorAll('.card[data-project]');
  var grids = document.querySelectorAll('.grid');
  var kicker = document.querySelector('.hero .kicker');
  var footer = document.querySelector('footer');
  var KEY = 'townhall-project';

  function apply(project) {
    for (var i = 0; i < cards.length; i++) {
      var ids = (cards[i].getAttribute('data-project') || '').split(/\s+/);
      cards[i].classList.toggle('project-hidden', ids.indexOf(project) === -1);
    }
    for (var j = 0; j < grids.length; j++) {
      var empty = !grids[j].querySelector('.card:not(.project-hidden)');
      grids[j].classList.toggle('project-hidden', empty);
      var title = grids[j].previousElementSibling;
      if (title && title.classList.contains('section-title')) {
        title.classList.toggle('project-hidden', empty);
      }
    }
    var opt = select.options[select.selectedIndex];
    if (kicker && opt.getAttribute('data-kicker')) kicker.textContent = opt.getAttribute('data-kicker');
    if (footer && opt.getAttribute('data-footer')) footer.textContent = opt.getAttribute('data-footer');
    if (opt.getAttribute('data-title')) document.title = opt.getAttribute('data-title');
  }

  var saved = null;
  try {
    saved = sessionStorage.getItem(KEY);
  } catch (e) {
    // storage unavailable — stay on the default
  }
  if (saved) {
    for (var k = 0; k < select.options.length; k++) {
      if (select.options[k].value === saved) select.selectedIndex = k;
    }
  }

  select.addEventListener('change', function () {
    try {
      sessionStorage.setItem(KEY, select.value);
    } catch (e) {
      // selection just won't persist
    }
    apply(select.value);
  });

  apply(select.value);
})();
