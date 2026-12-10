(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var entries = Array.prototype.slice.call(document.querySelectorAll('.entry'));
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function showAll() {
    entries.forEach(function (el) { el.classList.add('is-in'); });
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  if (reduce || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var entryObserver = new IntersectionObserver(function (items) {
      items.forEach(function (item) {
        if (item.isIntersecting) {
          item.target.classList.add('is-in');
          entryObserver.unobserve(item.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    entries.forEach(function (el) { entryObserver.observe(el); });

    var revealObserver = new IntersectionObserver(function (items) {
      items.forEach(function (item) {
        if (item.isIntersecting) {
          item.target.classList.add('is-in');
          revealObserver.unobserve(item.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    reveals.forEach(function (el, i) {
      var parent = el.parentNode;
      var siblings = parent ? Array.prototype.filter.call(parent.children, function (c) {
        return c.classList && c.classList.contains('reveal');
      }) : [];
      var index = siblings.indexOf(el);
      el.style.transitionDelay = (Math.max(index, 0) * 70) + 'ms';
      revealObserver.observe(el);
    });
  }

  var topbar = document.querySelector('.topbar');
  function onScroll() {
    if (!topbar) return;
    topbar.classList.toggle('is-stuck', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = navLinks.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  }).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (items) {
      items.forEach(function (item) {
        if (!item.isIntersecting) return;
        var id = '#' + item.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { spy.observe(section); });
  }
})();
