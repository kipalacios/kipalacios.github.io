// Phone menu button (#pull): the theme's bundled script toggles .hide on the
// menu; mirror that into aria-expanded so screen readers hear open/closed.
;(function () {
  var pull = document.getElementById('pull');
  var menu = document.getElementById('site-nav');
  if (!pull || !menu) return;
  pull.addEventListener('click', function () {
    setTimeout(function () {
      pull.setAttribute('aria-expanded', String(!menu.classList.contains('hide')));
    }, 0);
  });
})();

;(function () {
  var dropdowns = document.querySelectorAll('.navbar-dropdown');
  if (!dropdowns.length) return;

  function closeAll(except) {
    dropdowns.forEach(function (item) {
      if (item === except) return;
      item.classList.remove('is-open');
      item.querySelector('.navbar-dropdown__toggle').setAttribute('aria-expanded', 'false');
    });
  }

  dropdowns.forEach(function (item) {
    var toggle = item.querySelector('.navbar-dropdown__toggle');
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      var isOpen = item.classList.contains('is-open');
      closeAll(isOpen ? null : item);
      item.classList.toggle('is-open', !isOpen);
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  document.addEventListener('click', function (e) {
    dropdowns.forEach(function (item) {
      if (!item.contains(e.target)) {
        item.classList.remove('is-open');
        item.querySelector('.navbar-dropdown__toggle').setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
  });
})();
