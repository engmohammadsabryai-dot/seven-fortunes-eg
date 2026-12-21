(function () {
  var root = document.documentElement;
  var langBtn = document.getElementById('langBtn');
  var header = document.getElementById('header');
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.querySelector('.nav');

  function applyLang(lang) {
    var isAr = lang === 'ar';
    root.lang = isAr ? 'ar' : 'en';
    root.dir = isAr ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar]').forEach(function (el) {
      var v = el.getAttribute('data-' + lang);
      if (v !== null) el.innerHTML = v;
    });
    if (langBtn) langBtn.textContent = isAr ? 'EN' : 'AR';
    try { localStorage.setItem('sf-lang', lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('sf-lang'); } catch (e) {}
  if (saved === 'en') applyLang('en');

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(root.lang === 'ar' ? 'en' : 'ar');
    });
  }

  function onScroll() {
    if (window.scrollY > 60) header.classList.add('solid');
    else header.classList.remove('solid');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) header.classList.add('solid');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });
})();
