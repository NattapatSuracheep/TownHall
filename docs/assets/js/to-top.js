// Back-to-top button: fixed bottom-right, fades in once scrolled down more
// than half a viewport height. Shared by index.html and reports/*.html.
(function () {
  var toTop = document.querySelector('.to-top');
  if (!toTop) return;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateToTopVisibility() {
    if (window.scrollY > window.innerHeight * 0.6) {
      toTop.classList.add('visible');
    } else {
      toTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', updateToTopVisibility, { passive: true });
  updateToTopVisibility();
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
})();
