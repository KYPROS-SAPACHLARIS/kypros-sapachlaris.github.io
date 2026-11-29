// Small enhancements only: the site works fully without JavaScript.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Light / dark toggle (remembers the choice in this browser)
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Mobile menu
  var navBtn = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (navBtn && links) {
    navBtn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        navBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Fade sections in as they scroll into view
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Hero diorama: layers shift with the pointer, like leaning in to a real box
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var art = document.querySelector('.hero-art');
  var layers = document.querySelectorAll('.diorama .layer');
  if (!reduce && art && layers.length) {
    art.addEventListener('pointermove', function (e) {
      var r = art.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach(function (l) {
        var d = parseFloat(l.getAttribute('data-depth')) || 0;
        l.style.transform = 'translate(' + (-dx * d) + 'px,' + (-dy * d * 0.5) + 'px)';
      });
    });
    art.addEventListener('pointerleave', function () {
      layers.forEach(function (l) { l.style.transform = ''; });
    });
  }
})();
