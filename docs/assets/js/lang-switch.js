// EN/TH language switch inside the Summary tab: click a .lang-btn to show
// its matching .summary-note[data-lang-content] and hide the other.
// Remembers the choice in localStorage (falls back to EN silently if
// storage is unavailable). Report pages only.
(function () {
  var buttons = document.querySelectorAll('.lang-btn');
  if (!buttons.length) return;
  var notes = document.querySelectorAll('.summary-note[data-lang-content]');

  function setLang(lang) {
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle('active', buttons[i].getAttribute('data-lang') === lang);
    }
    for (var j = 0; j < notes.length; j++) {
      notes[j].classList.toggle('active', notes[j].getAttribute('data-lang-content') === lang);
    }
    try {
      localStorage.setItem('townhall-lang', lang);
    } catch (e) {
      // storage unavailable (private mode, disabled) — selection just won't persist
    }
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function (e) {
      setLang(e.currentTarget.getAttribute('data-lang'));
    });
  }

  var saved = null;
  try {
    saved = localStorage.getItem('townhall-lang');
  } catch (e) {
    // ignore — default to EN below
  }
  setLang(saved === 'th' ? 'th' : 'en');
})();
