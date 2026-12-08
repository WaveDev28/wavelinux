(function () {
  'use strict';

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });

  // Highlight current section in nav
  var links = menu.querySelectorAll('a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + (en.target.id || 'top'));
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.hero,#features,#screenshots,#download,#about').forEach(function (s) { io.observe(s); });
  }

  // Lightbox
  var box = document.getElementById('lightbox');
  var boxImg = box.querySelector('img');
  var lastFocus = null;
  function closeBox() {
    box.hidden = true;
    boxImg.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('.open').forEach(function (btn) {
    btn.addEventListener('click', function () {
      lastFocus = btn;
      boxImg.src = btn.dataset.full;
      boxImg.alt = btn.dataset.alt || '';
      box.hidden = false;
      box.querySelector('.close').focus();
    });
  });
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('close')) closeBox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!box.hidden) closeBox();
      else setMenu(false);
    }
  });

  // Placeholder links (download, GitHub) do nothing until real URLs are added
  document.querySelectorAll('[data-placeholder="true"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (a.id === 'dl-btn') alert('The download link has not been added yet.');
    });
  });

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
