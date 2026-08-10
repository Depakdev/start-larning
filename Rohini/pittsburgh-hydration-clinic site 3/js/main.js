/* =========================================================
   PITTSBURGH HYDRATION CLINIC — main.js
   Vanilla JS. No dependencies. Loaded in <head> (defines
   imgFallback globally before any <img onerror> fires).
   ========================================================= */

/* ---------------------------------------------------------
   1. THREE-TIER IMAGE FALLBACK
   ---------------------------------------------------------
   Tier 1  images/<name>.jpg          <- drop your own file here
   Tier 2  data-stock="https://..."   <- free stock photo (needs internet)
   Tier 3  on-brand SVG gradient (real image — never a broken icon)

   Usage in HTML:
   <img src="images/hero-nurse-iv.jpg"
        data-stock="https://images.unsplash.com/photo-xxxx?..."
        onerror="imgFallback(this)"
        alt="Descriptive alt text" width="1600" height="900">
--------------------------------------------------------- */
var PLACEHOLDER_SVG = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10" preserveAspectRatio="none">' +
  '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
  '<stop offset="0" stop-color="#F7DDD5"/><stop offset=".5" stop-color="#F5E7D5"/>' +
  '<stop offset="1" stop-color="#EBD9BC"/></linearGradient></defs>' +
  '<rect width="16" height="10" fill="url(#g)"/></svg>');

function imgFallback(img) {
  if (!img || img.dataset.phDone === '1') return;

  // Tier 2 — try the remote stock photo once.
  if (img.dataset.stock && img.dataset.phStage !== 'stock') {
    img.dataset.phStage = 'stock';
    img.src = img.dataset.stock;
    return;
  }

  // Tier 3 — swap in an on-brand SVG gradient. Because this is a REAL image,
  // the browser shows no broken icon, no alt text and no label bar.
  img.dataset.phDone = '1';
  img.classList.add('img-ph', 'is-placeholder');
  img.setAttribute('alt', img.getAttribute('alt') || '');
  img.src = PLACEHOLDER_SVG;
}
window.imgFallback = imgFallback;

/* ---------------------------------------------------------
   2. EVERYTHING ELSE — after DOM is parsed
--------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 2.1  Annotate images with their local filename ---- */
  document.querySelectorAll('img[src^="images/"]').forEach(function (img) {
    if (!img.getAttribute('data-local')) {
      img.setAttribute('data-local', img.getAttribute('src').replace('images/', ''));
    }
    // Catch images that already failed before this script ran.
    if (img.complete && img.naturalWidth === 0) imgFallback(img);
  });

  /* ---- 2.2  Mobile navigation ---- */
  var toggle = document.querySelector('.nav__toggle');
  var links  = document.querySelector('.nav__links');

  function closeNav() {
    if (!toggle || !links) return;
    toggle.setAttribute('aria-expanded', 'false');
    links.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  }

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      links.classList.toggle('is-open', !open);
      document.body.classList.toggle('nav-open', !open);
    });

    // Close on link tap, Escape, resize to desktop, or outside click.
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (!e.target.closest('.nav')) closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---- 2.3  Sticky header shadow ---- */
  var header = document.querySelector('.site-header');
  var toTop   = document.querySelector('.to-top');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (toTop)  toTop.classList.toggle('is-visible', y > 620);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      var brand = document.querySelector('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* ---- 2.4  FAQ accordion (accessible disclosure) ---- */
  document.querySelectorAll('.faq__q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq__item');
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      item.classList.toggle('is-open', !open);
    });
  });

  /* ---- 2.5  Scroll reveal ---- */
  var revealables = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        var delay = parseInt(entry.target.dataset.delay || (i * 45), 10);
        setTimeout(function () { entry.target.classList.add('is-in'); }, delay);
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  }

  /* ---- 2.6  Contact / booking form validation ---- */
  var form = document.querySelector('form[data-validate]');
  if (form) {
    var status = form.querySelector('.form-status');

    function setError(field, message) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      var box = wrap.querySelector('.field__err span');
      wrap.classList.add('has-error');
      field.setAttribute('aria-invalid', 'true');
      if (box && message) box.textContent = message;
    }
    function clearError(field) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.remove('has-error');
      field.removeAttribute('aria-invalid');
    }
    function validate(field) {
      var v = (field.value || '').trim();

      if (field.hasAttribute('required') && !v) {
        setError(field, field.dataset.msgRequired || 'This field is required.');
        return false;
      }
      if (field.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        setError(field, 'Enter a valid email, for example name@example.com.');
        return false;
      }
      if (field.type === 'tel' && v && v.replace(/\D/g, '').length < 10) {
        setError(field, 'Enter a 10-digit phone number, for example 412 555 0134.');
        return false;
      }
      clearError(field);
      return true;
    }

    var fields = form.querySelectorAll('input, select, textarea');
    fields.forEach(function (f) {
      f.addEventListener('blur', function () { validate(f); });          // validate on blur, not keystroke
      f.addEventListener('input', function () {
        if (f.closest('.field') && f.closest('.field').classList.contains('has-error')) validate(f);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      fields.forEach(function (f) { if (!validate(f) && !firstBad) firstBad = f; });

      if (firstBad) {
        if (status) {
          status.className = 'form-status form-status--bad is-visible';
          status.querySelector('span').textContent =
            'Please correct the highlighted fields, then send your request again.';
        }
        firstBad.focus();
        return;
      }

      // ---- Demo only: no backend wired up. ----
      // Replace this block with your own fetch()/mailto/form service.
      if (status) {
        status.className = 'form-status form-status--ok is-visible';
        status.querySelector('span').textContent =
          'Thank you. Your request has been received — a registered nurse will call you within one business day.';
        status.focus();
      }
      form.reset();
      fields.forEach(clearError);
    });
  }

  /* ---- 2.7  Auto-mark the current page in the nav ---- */
  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav__link').forEach(function (a) {
    var href = (a.getAttribute('href') || '').toLowerCase();
    if (href === here) a.setAttribute('aria-current', 'page');
  });

  /* ---- 2.8  Set the copyright year ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});
