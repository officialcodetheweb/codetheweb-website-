// CODE THE WEB COMPANY LTD — theme toggle, mobile menu, header shadow, reveal on scroll
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };

  // theme: saved choice, else the computer's setting
  var saved = store.get('ctw-theme');
  var dark = saved ? saved === 'dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-theme-toggle]');
    if (!t) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next); store.set('ctw-theme', next);
  });

  document.addEventListener('DOMContentLoaded', function () {
    // mobile menu
    var drawer = document.querySelector('.drawer');
    var open = function (v) { if (!drawer) return; drawer.classList.toggle('is-open', v); document.body.style.overflow = v ? 'hidden' : ''; };
    document.querySelectorAll('[data-drawer-open]').forEach(function (b) { b.addEventListener('click', function () { open(true); }); });
    document.querySelectorAll('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', function () { open(false); }); });
    if (drawer) {
      drawer.addEventListener('click', function (e) { if (e.target === drawer || e.target.closest('.drawer__nav a')) open(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
    }
    // header shadow once the page scrolls
    var header = document.querySelector('.header');
    var onScroll = function () { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    // reveal on scroll
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  });
})();
