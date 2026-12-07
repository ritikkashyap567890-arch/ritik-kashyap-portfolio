// Small progressive enhancements. Every page works without JavaScript.
(function () {
  document.documentElement.classList.add('js');

  // Mobile menu
  var btn = document.querySelector('.nav-toggle');
  var list = document.getElementById('nav-links');
  if (btn && list) {
    var setOpen = function (open) {
      list.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', function () { setOpen(!list.classList.contains('open')); });
    list.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  }

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Gallery filters
  var filters = document.querySelector('.filters');
  if (filters) {
    var figs = document.querySelectorAll('.gallery figure');
    var notes = document.querySelectorAll('.empty-note');
    var apply = function (cat) {
      var shown = 0;
      figs.forEach(function (f) {
        var match = cat === 'all' || (f.dataset.cat || '').split(' ').indexOf(cat) > -1;
        f.hidden = !match; if (match) shown++;
      });
      notes.forEach(function (n) { n.classList.toggle('show', n.dataset.for === cat); });
      filters.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === cat ? 'true' : 'false'); });
    };
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      apply(b.dataset.filter);
      if (history.replaceState) history.replaceState(null, '', b.dataset.filter === 'all' ? location.pathname : '#' + b.dataset.filter);
    });
    var start = location.hash.slice(1);
    if (start && filters.querySelector('[data-filter="' + start + '"]')) apply(start);
  }

  // Lightbox
  var dlg = document.querySelector('.lightbox');
  if (dlg && dlg.showModal) {
    var img = dlg.querySelector('img'), cap = dlg.querySelector('p');
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-full]');
      if (!t) return;
      img.src = t.dataset.full; img.alt = t.dataset.alt || '';
      cap.textContent = t.dataset.alt || '';
      dlg.showModal();
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('.close')) dlg.close(); });
  }
})();
