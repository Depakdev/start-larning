/* ==========================================================================
   Pittsburgh IV Care — main.js
   Vanilla JS only. No dependencies, no build step.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. IMAGE SLOTS — generated placeholder artwork
     Every <img> points at a real filename in /images (e.g. images/hero-main.jpg).
     Until you drop that file in, we draw an on-brand SVG scene sized to fill
     the slot, so nothing ever looks blank or broken. The motif and colourway
     are chosen from the filename, so no two neighbouring slots look alike.
     Add the real file -> the artwork disappears automatically.
     Uses capture phase because 'error' on <img> does not bubble.
     ---------------------------------------------------------------------- */

  // Line-art motifs, drawn on a 400 x 300 canvas, centred on (200, 150).
  var MOTIFS = {
    portrait:
      '<circle cx="200" cy="126" r="34"/>' +
      '<path d="M146 212c0-30 24-54 54-54s54 24 54 54"/>',
    drip:
      '<path d="M186 78V64h28v14"/>' +
      '<rect x="176" y="78" width="48" height="68" rx="12"/>' +
      '<path d="M200 146v30"/>' +
      '<path d="M200 176s-13 15-13 24a13 13 0 0 0 26 0c0-9-13-24-13-24Z"/>',
    vials:
      '<rect x="156" y="112" width="26" height="82" rx="9"/>' +
      '<rect x="187" y="96" width="26" height="98" rx="9"/>' +
      '<rect x="218" y="120" width="26" height="74" rx="9"/>' +
      '<path d="M156 134h26M187 120h26M218 142h26"/>',
    syringe:
      '<rect x="148" y="132" width="88" height="36" rx="7"/>' +
      '<path d="M236 150h32M148 150h-18M172 132v36M196 132v36"/>',
    leaf:
      '<path d="M200 214c-31-21-48-48-48-72a48 48 0 0 1 96 0c0 24-17 51-48 72Z"/>' +
      '<path d="M200 214V112M200 152l22-20M200 176l-20-18"/>',
    interior:
      '<rect x="130" y="72" width="106" height="90" rx="7"/>' +
      '<path d="M183 72v90M130 117h106"/>' +
      '<path d="M112 216h176"/>' +
      '<path d="M136 216v-20a11 11 0 0 1 11-11h106a11 11 0 0 1 11 11v20"/>',
    houses:
      '<path d="M116 212v-54l30-25 30 25v54"/>' +
      '<path d="M176 212v-70l32-26 32 26v70"/>' +
      '<path d="M240 212v-48l26-21 26 21v48"/>' +
      '<path d="M100 212h204"/>',
    trees:
      '<path d="M158 216v-42"/>' +
      '<path d="M158 176c-23 0-36-17-36-34s15-31 36-31 36 14 36 31-13 34-36 34Z"/>' +
      '<path d="M246 216v-32"/>' +
      '<path d="M246 186c-17 0-27-13-27-25s11-23 27-23 27 11 27 23-10 25-27 25Z"/>' +
      '<path d="M104 216h192"/>',
    campus:
      '<path d="M132 214v-74h136v74"/>' +
      '<path d="M200 106l-68 34h136l-68-34Z"/>' +
      '<path d="M164 214v-42h26v42M210 214v-42h26v42"/>' +
      '<path d="M108 214h184"/>',
    rest:
      '<path d="M224 104a54 54 0 1 0 42 64 44 44 0 0 1-42-64Z"/>' +
      '<path d="M150 92l5 12 12 5-12 5-5 12-5-12-12-5 12-5 5-12Z"/>' +
      '<path d="M132 152l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z"/>',
    pulse:
      '<path d="M112 152h42l20-42 26 84 22-56 15 14h51"/>' +
      '<circle cx="200" cy="152" r="86" opacity="0.35"/>',
    clipboard:
      '<rect x="148" y="86" width="104" height="128" rx="12"/>' +
      '<path d="M178 86V74h44v12"/>' +
      '<path d="M170 130h60M170 156h60M170 182h36"/>'
  };

  // filename fragment -> motif. First match wins, so order matters.
  var MOTIF_RULES = [
    ['location-shadyside', 'trees'],
    ['location-squirrel', 'houses'],
    ['location-lawrence', 'houses'],
    ['location-oakland', 'campus'],
    ['pillar-mobile', 'interior'],
    ['pillar-personalized', 'clipboard'],
    ['pillar-nurses', 'drip'],
    ['service-hydration', 'drip'],
    ['service-nad', 'drip'],
    ['service-myers', 'vials'],
    ['service-immunity', 'vials'],
    ['service-injections', 'vials'],
    ['about-standards', 'vials'],
    ['service-energy', 'syringe'],
    ['service-hangover', 'rest'],
    ['service-migraine', 'rest'],
    ['service-recovery', 'pulse'],
    ['service-beauty', 'leaf'],
    ['contact-nurse', 'clipboard'],
    ['about-team', 'portrait'],
    ['about-founder', 'portrait'],
    ['team-', 'portrait'],
    ['testimonial', 'portrait'],
    ['client-', 'portrait'],
    ['hero-', 'drip']
  ];

  // Three colourways drawn from the brand palette.
  var WAYS = [
    { a: '#E5EBD8', b: '#F6F0E6', ink: '#9BAE7C' },
    { a: '#EFF2E8', b: '#E7DFD1', ink: '#A8B98A' },
    { a: '#DEE7D0', b: '#F8F4EB', ink: '#93A874' }
  ];

  function hash(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function motifFor(file) {
    for (var i = 0; i < MOTIF_RULES.length; i++) {
      if (file.indexOf(MOTIF_RULES[i][0]) !== -1) return MOTIF_RULES[i][1];
    }
    return 'leaf';
  }

  function placeholderMarkup(file) {
    var h = hash(file);
    var way = WAYS[h % WAYS.length];
    var angle = [115, 135, 155, 200][h % 4];
    var uid = 'ph' + h.toString(36);
    var art = MOTIFS[motifFor(file)];

    return (
      '<svg class="img-ph__art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" ' +
      'xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<linearGradient id="' + uid + '" gradientTransform="rotate(' + angle + ' .5 .5)">' +
            '<stop offset="0%" stop-color="' + way.a + '"/>' +
            '<stop offset="100%" stop-color="' + way.b + '"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="400" height="300" fill="url(#' + uid + ')"/>' +
        '<circle cx="' + (40 + (h % 60)) + '" cy="' + (40 + (h % 40)) + '" r="70" fill="#FFFFFF" opacity="0.30"/>' +
        '<circle cx="' + (330 - (h % 50)) + '" cy="' + (250 - (h % 40)) + '" r="58" fill="' + way.ink + '" opacity="0.14"/>' +
        '<g fill="none" stroke="' + way.ink + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
          art +
        '</g>' +
      '</svg>'
    );
  }

  /* ---- Free stock stand-ins -------------------------------------------
     Real photos from Unsplash, served straight off their CDN. Every photo
     below is under the Unsplash License: free for commercial use, no
     attribution required. These load ONLY when the matching local file is
     absent, so the moment you drop images/hero-main.jpg into the folder,
     your photo wins and the stock one is never requested.

     To drop stock images entirely, set USE_STOCK to false — slots then fall
     back to the generated artwork below.
     -------------------------------------------------------------------- */
  var USE_STOCK = true;

  // Set to true to print each slot's filename over the image — useful while
  // you are working out which photo goes where, off for a clean look.
  var SHOW_SLOT_TAGS = false;

  var STOCK = {
    'hero-main': 'photo-1746806942787-947eebe640d6',

    'pillar-personalized': 'photo-1623854767711-30ceae433d6c',
    'pillar-nurses': 'photo-1763310225009-50214e3c99d9',
    'pillar-mobile': 'photo-1648224394432-8830fec15349',

    'service-hydration': 'photo-1516574187841-cb9cc2ca948b',
    'service-myers': 'photo-1712239010193-62eff6fb13f3',
    'service-immunity': 'photo-1589295926521-49b366c49767',
    'service-energy': 'photo-1650174378624-c9ab2c99e512',
    'service-hangover': 'photo-1648224395362-45708f929dc2',
    'service-recovery': 'photo-1623854766500-6a240e7cbee2',
    'service-beauty': 'photo-1623854767266-d8eeb3b12a89',
    'service-migraine': 'photo-1728519454370-8f5341cd1a3f',
    'service-nad': 'photo-1733055709829-09d18fe1ae28',
    'service-injections': 'photo-1585960691786-a593e76d3847',

    'about-founder': 'photo-1623854767648-e7bb8009f0db',
    'about-standards': 'photo-1648224394463-4589e018f2c3',
    'about-team': 'photo-1758204054877-fb1c7ba85ea1',

    'team-lead-nurse': 'photo-1594824476967-48c8b964273f',
    'team-nurse-2': 'photo-1596215143922-eedeaba0d91c',
    'team-medical-director': 'photo-1691178466856-a0842c4df1c2',

    'location-shadyside': 'photo-1622500843121-aa7f78f8bdba',
    'location-squirrel-hill': 'photo-1784327550487-528671de25a2',
    'location-lawrenceville': 'photo-1784327401936-1c031f4ab037',
    'location-oakland': 'photo-1770172410354-95f939ca82da',

    'contact-nurse': 'photo-1623854766464-c3645e6841d8',

    'testimonial-1': 'photo-1623854767633-6b0291111690',
    'testimonial-2': 'photo-1691178015259-0d4da710c859',
    'testimonial-3': 'photo-1623854767276-5025b88735d3',

    'client-1': 'photo-1594824476967-48c8b964273f',
    'client-2': 'photo-1596215143922-eedeaba0d91c',
    'client-3': 'photo-1691178466856-a0842c4df1c2',
    'client-4': 'photo-1623854766500-6a240e7cbee2'
  };

  function stockWidth(key) {
    if (key === 'hero-main') return 1800;
    if (key.indexOf('client-') === 0 || key.indexOf('testimonial-') === 0) return 240;
    return 900;
  }

  function stockUrl(key) {
    return 'https://images.unsplash.com/' + STOCK[key] +
           '?auto=format&fit=crop&w=' + stockWidth(key) + '&q=70';
  }

  function slotFile(img) {
    if (!img.dataset.slotFile) {
      img.dataset.slotFile = (img.getAttribute('src') || '').split('/').pop() || 'image.jpg';
    }
    return img.dataset.slotFile;
  }

  function slotKey(img) {
    return slotFile(img).replace(/\.(jpg|jpeg|png|webp|avif)$/i, '');
  }

  function addNameTag(img) {
    if (!SHOW_SLOT_TAGS || img.dataset.phLabel === 'off') return;
    var frame = img.closest('.frame');
    if (!frame || frame.querySelector('.img-ph__name')) return;
    var tag = document.createElement('span');
    tag.className = 'img-ph__name';
    tag.setAttribute('aria-hidden', 'true');
    tag.textContent = slotFile(img);
    frame.appendChild(tag);
  }

  function markSlotMissing(img) {
    if (!img || img.dataset.slotHandled === '1') return;
    img.dataset.slotHandled = '1';
    img.classList.add('is-missing');

    var frame = img.closest('.frame');
    if (!frame || frame.querySelector('.img-ph')) return;

    var ph = document.createElement('div');
    ph.className = 'img-ph';
    ph.setAttribute('aria-hidden', 'true');
    ph.innerHTML = placeholderMarkup(slotFile(img));
    frame.insertBefore(ph, frame.firstChild);
    addNameTag(img);
  }

  // Local file missing -> try the stock stand-in -> then generated artwork.
  function handleImageError(img) {
    if (!img || img.dataset.slotHandled === '1') return;
    var key = slotKey(img);

    if (USE_STOCK && !img.dataset.stockTried && STOCK[key]) {
      img.dataset.stockTried = '1';
      img.classList.add('is-stock');
      img.src = stockUrl(key);
      addNameTag(img);
      return;
    }
    markSlotMissing(img);
  }

  document.addEventListener(
    'error',
    function (e) {
      var t = e.target;
      if (t && t.tagName === 'IMG') handleImageError(t);
    },
    true
  );

  // Catch images that already failed before this script ran.
  function sweepImages() {
    var imgs = document.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.complete && img.naturalWidth === 0) handleImageError(img);
    }
  }

  /* ------------------------------------------------------------------------
     2. MOBILE NAVIGATION
     ---------------------------------------------------------------------- */
  function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var drawer = document.getElementById('mobile-nav');
    if (!toggle || !drawer) return;

    function setState(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    }
    function close() { setState(false); }

    toggle.addEventListener('click', function () {
      setState(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Escape closes the drawer and returns focus to the trigger.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        close();
        toggle.focus();
      }
    });

    // Any link tap closes it.
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });

    // Leaving mobile width resets state.
    var mq = window.matchMedia('(min-width: 1024px)');
    var onChange = function (ev) { if (ev.matches) close(); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ------------------------------------------------------------------------
     3. STICKY HEADER SHADOW (throttled with rAF)
     ---------------------------------------------------------------------- */
  function initStickyHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var ticking = false;

    function update() {
      header.classList.toggle('is-stuck', window.scrollY > 8);
      ticking = false;
    }
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL — motion conveys entry, respects reduced-motion
     ---------------------------------------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add('is-visible');
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, idx) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          // 40ms stagger for siblings entering together
          el.style.transitionDelay = Math.min(idx * 40, 200) + 'ms';
          el.classList.add('is-visible');
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
    );

    for (var j = 0; j < items.length; j++) io.observe(items[j]);
  }

  /* ------------------------------------------------------------------------
     5. FORMS — validate on blur, error below the field, focus first problem
     ---------------------------------------------------------------------- */
  var MSG = {
    valueMissing: 'This field is required.',
    typeMismatchEmail: 'Enter a valid email, like name@example.com.',
    typeMismatchTel: 'Enter a valid phone number.',
    tooShort: 'This is a little too short.',
    patternPhone: 'Use digits only, e.g. 412 555 0142.',
    generic: 'Please check this field.'
  };

  function messageFor(input) {
    var v = input.validity;
    if (v.valueMissing) return MSG.valueMissing;
    if (v.typeMismatch && input.type === 'email') return MSG.typeMismatchEmail;
    if (v.typeMismatch && input.type === 'tel') return MSG.typeMismatchTel;
    if (v.patternMismatch && input.type === 'tel') return MSG.patternPhone;
    if (v.tooShort) return MSG.tooShort;
    return MSG.generic;
  }

  function setFieldError(input, message) {
    var field = input.closest('.field');
    if (!field) return;
    var slot = field.querySelector('.error-text');
    if (message) {
      field.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      if (slot) slot.lastElementChild ? (slot.lastElementChild.textContent = message) : (slot.textContent = message);
    } else {
      field.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
    }
  }

  function initForms() {
    var forms = document.querySelectorAll('form[data-validate]');

    Array.prototype.forEach.call(forms, function (form) {
      var status = form.querySelector('.form-status');
      var submit = form.querySelector('button[type="submit"]');
      var controls = form.querySelectorAll('input, select, textarea');

      // Validate on blur (not on every keystroke), clear as soon as it's fixed.
      Array.prototype.forEach.call(controls, function (input) {
        input.addEventListener('blur', function () {
          setFieldError(input, input.checkValidity() ? '' : messageFor(input));
        });
        input.addEventListener('input', function () {
          if (input.closest('.field').classList.contains('has-error') && input.checkValidity()) {
            setFieldError(input, '');
          }
        });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();

        var firstInvalid = null;
        Array.prototype.forEach.call(controls, function (input) {
          var ok = input.checkValidity();
          setFieldError(input, ok ? '' : messageFor(input));
          if (!ok && !firstInvalid) firstInvalid = input;
        });

        if (firstInvalid) {
          if (status) {
            status.className = 'form-status form-status--error is-visible';
            status.innerHTML =
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/></svg>' +
              '<span>Some details need a look. We have highlighted them below.</span>';
          }
          firstInvalid.focus();
          firstInvalid.scrollIntoView({ block: 'center', behavior: 'smooth' });
          return;
        }

        // No backend wired up yet — simulate the round trip so the UI is complete.
        if (submit) {
          submit.classList.add('is-loading');
          submit.disabled = true;
        }

        window.setTimeout(function () {
          if (submit) {
            submit.classList.remove('is-loading');
            submit.disabled = false;
          }
          if (status) {
            status.className = 'form-status form-status--success is-visible';
            status.innerHTML =
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' +
              '<span><strong>Request received.</strong> A registered nurse will call you back within one hour during service hours.</span>';
            status.focus();
          }
          form.reset();
        }, 900);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. FOOTER YEAR
     ---------------------------------------------------------------------- */
  function initYear() {
    var nodes = document.querySelectorAll('[data-year]');
    var y = new Date().getFullYear();
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = y;
  }

  /* ------------------------------------------------------------------------
     BOOT
     ---------------------------------------------------------------------- */
  function boot() {
    sweepImages();
    initNav();
    initStickyHeader();
    initReveal();
    initForms();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('load', sweepImages);
})();
