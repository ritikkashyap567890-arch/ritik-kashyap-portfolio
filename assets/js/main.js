// Mobile menu toggle. Everything else works without JavaScript.
(function () {
  var btn = document.querySelector('.nav-toggle');
  var list = document.getElementById('nav-links');
  if (!btn || !list) return;
  btn.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  });
  list.addEventListener('click', function (e) {
    if (e.target.tagName === 'A' && list.classList.contains('open')) {
      list.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Menu';
    }
  });
})();
