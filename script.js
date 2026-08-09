/* ==========================================================================
   Yuva Marshal Taekwondo Training Center
   Static site — all editable content lives in CONFIG below.
   No dependencies, no build step. Edit CONFIG and the page updates.
   ========================================================================== */

var CONFIG = {

  /* ---------------------------------------------------------------------
     Centre details
     --------------------------------------------------------------------- */
  centreName: 'Yuva Marshal Training Centre',
  location: 'Ratnagiri, Maharashtra',
  hours: 'Evening batches · Monday – Saturday',

  phone: {
    display: '+91 90672 28636',   // shown on the page
    dial: '+919067228636'         // used in the tel: link — digits only, with country code
  },

  /* ---------------------------------------------------------------------
     Social links
     Leave a value as an empty string ('') and that icon is not rendered
     anywhere on the site. Fill it in and it appears in the top bar and
     the footer automatically.
     --------------------------------------------------------------------- */
  social: {
    instagram: '',   // e.g. 'https://instagram.com/yourhandle'
    facebook: '',   // e.g. 'https://facebook.com/yourpage'
    youtube: '',   // e.g. 'https://youtube.com/@yourchannel'
    whatsapp: '919067228636'    // digits only, e.g. '919067228636' — also controls the floating button
  },

  /* Pre-filled text that appears in the visitor's WhatsApp compose box when
     they tap the WhatsApp icon. Set to '' to open an empty chat instead. */
  whatsappMessage: 'Hello! I would like to know more about the Taekwondo classes at Yuva Marshal Art Training Centre.',

  /* ---------------------------------------------------------------------
     Training branches
     --------------------------------------------------------------------- */
  branches: [
    {
      label: 'Branch 1',
      name: 'Om Sai Mitra Mandal Hall',
      description: 'Focused evening batch designed to build discipline, fitness, and strong fundamentals.',
      timing: '7:00 PM – 8:30 PM'
    },
    {
      label: 'Branch 2',
      name: 'Sai Mandir Godown',
      description: 'Structured sessions suitable for beginners and advanced students of all age groups.',
      timing: '6:00 PM – 7:30 PM'
    }
  ],

  /* ---------------------------------------------------------------------
     Training programs
     icon: 'bolt' | 'trophy' | 'shield'
     --------------------------------------------------------------------- */
  programs: [
    {
      name: 'Core Training',
      description: 'Basic Taekwondo techniques, self defence training, sparring practice, and physical fitness development.',
      icon: 'bolt'
    },
    {
      name: 'Tournament Preparation',
      description: 'Students are trained and guided to participate in district, state, and national level competitions.',
      icon: 'trophy'
    },
    {
      name: 'Overall Development',
      description: 'Focus on discipline, confidence, and physical strength through regular structured practice.',
      icon: 'shield'
    }
  ],

  /* ---------------------------------------------------------------------
     Gallery
     image       — path to the photo
     heading     — short caption shown on the tile
     description — longer line shown under the photo in the lightbox
     category    — used to build the filter buttons automatically
     width/height— the photo's real pixel size. Only used to reserve the
                   right space while it loads, so the masonry doesn't jump.
                   Photos are shown at their own aspect ratio, never cropped.
     --------------------------------------------------------------------- */
  gallery: [
    {
      image: 'assets/img/gallery-4.jpg',
      heading: 'Sunrise Camp',
      description: 'Morning Poomsae drill at the annual training camp.',
      category: 'Camps',
      width: 1400, height: 928,
      alt: 'Students kneeling in rows on a beach at sunrise'
    },
    {
      image: 'assets/img/gallery-3.jpg',
      heading: 'Guarding Block',
      description: 'Knife-hand guarding block held for the count.',
      category: 'Training',
      width: 1400, height: 2104,
      alt: 'Athlete in a guarding stance against a dark background'
    },
    {
      image: 'assets/img/gallery-2.jpg',
      heading: 'Flying Kick',
      description: 'Flying side kick during outdoor conditioning.',
      category: 'Training',
      width: 1400, height: 933,
      alt: 'Two athletes performing a jumping kick outdoors'
    },
    {
      image: 'assets/img/gallery-6.jpg',
      heading: 'Before Class',
      description: 'Seated meditation before the session begins.',
      category: 'Training',
      width: 1400, height: 902,
      alt: 'A line of students kneeling in meditation'
    },
    {
      image: 'assets/img/gallery-8.jpg',
      heading: 'Line Drill',
      description: 'Full-squad line drill at the annual camp.',
      category: 'Camps',
      width: 1400, height: 880,
      alt: 'A large group practising punches in a line on the beach'
    },
    {
      image: 'assets/img/gallery-5.jpg',
      heading: 'Golden Hour',
      description: 'Side kick held against the evening light.',
      category: 'Camps',
      width: 1400, height: 933,
      alt: 'Silhouette of a person kicking at dusk'
    },
    {
      image: 'assets/img/gallery-9.jpg',
      heading: 'Hold the Stance',
      description: 'Holding a stance through the sunset count.',
      category: 'Camps',
      width: 1400, height: 932,
      alt: 'A student holding a stance in front of the setting sun'
    },
    {
      image: 'assets/img/gallery-7.jpg',
      heading: 'Airborne',
      description: 'Jump kick over the water at camp.',
      category: 'Camps',
      width: 1400, height: 937,
      alt: 'Silhouette of a jumping kick over water at sunset'
    },
    {
      image: 'assets/img/gallery-1.jpg',
      heading: 'The Gear',
      description: 'Academy training gear, cleaned after every session.',
      category: 'Gear',
      width: 1400, height: 1165,
      alt: 'A pair of red training gloves hanging on a wooden wall'
    }
  ],

  /* ---------------------------------------------------------------------
     Instructors
     --------------------------------------------------------------------- */
  team: [
    {
      image: 'assets/img/team-1.jpg',
      name: 'Grandmaster Sun-Ok Kang',
      role: 'Technical Director',
      rank: '7th Dan',
      bio: 'Forty years on the mat and a 7th Dan black belt. Oversees the syllabus and chairs every grading panel at the academy.',
      tags: ['Poomsae', 'Gradings', 'Self-Defence']
    },
    {
      image: 'assets/img/team-2.jpg',
      name: 'Master Rajeev Nair',
      role: 'Head Instructor & Founder',
      rank: '5th Dan',
      bio: 'Founded the centre after a decade competing at national level. Teaches the senior batches at both branches personally.',
      tags: ['Sparring', 'Core Training', 'Curriculum']
    },
    {
      image: 'assets/img/team-3.jpg',
      name: 'Coach Priya Deshmukh',
      role: 'Junior Batch Lead',
      rank: '3rd Dan',
      bio: 'Specialises in younger students. Certified in child-safe coaching and paediatric first aid, with a knack for turning shy kids into loud kihaps.',
      tags: ['Beginners', 'Fitness', 'Flexibility']
    },
    {
      image: 'assets/img/team-4.jpg',
      name: 'Master Hyun-Woo Park',
      role: 'Tournament Preparation Coach',
      rank: '6th Dan',
      bio: 'Former national squad athlete. Runs video analysis and conditioning, and travels with students to every open championship.',
      tags: ['Competitions', 'Kyorugi', 'Conditioning']
    }
  ]
};


/* ==========================================================================
   Below this line is behaviour. You shouldn't need to edit it to change
   content — everything above drives what the page shows.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Escape anything from CONFIG before it goes near innerHTML */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  var ICONS = {
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 10.6V6h-2v7.4l5.2 3.1 1-1.7z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13 2L4.1 12.6a1 1 0 00.8 1.6H11l-1.9 7.8 8.9-10.6a1 1 0 00-.8-1.6H11z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24"><path d="M12 15a6 6 0 006-6V3H6v6a6 6 0 006 6zm-1 2v3H8v2h8v-2h-3v-3zM4 4v3a3 3 0 003 3V4zm16 0h-3v6a3 3 0 003-3z"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5zm0 10.9h7c-.5 4.1-3.2 7.8-7 9V12H5V6.3l7-3.1z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.05 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c0 1.2-.2 1.8-.4 2.2a3.8 3.8 0 01-.9 1.4c-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2 0-1.8-.2-2.2-.4a3.8 3.8 0 01-1.4-.9 3.8 3.8 0 01-.9-1.4c-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.2A6.6 6.6 0 1018.6 12 6.6 6.6 0 0012 5.4zm0 10.9A4.3 4.3 0 1116.3 12 4.3 4.3 0 0112 16.3zm6.8-11.1a1.55 1.55 0 11-1.55-1.54 1.55 1.55 0 011.55 1.54z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0022 12z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 00-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5a2.5 2.5 0 00-1.8 1.8C1 8.8 1 12 1 12s0 3.2.4 4.7c.2.9.9 1.6 1.8 1.8 1.5.5 8.8.5 8.8.5s7.3 0 8.8-.5a2.5 2.5 0 001.8-1.8C23 15.2 23 12 23 12zM9.8 15.3V8.7l5.9 3.3z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.15-1.8-.9-2-1s-.5-.15-.7.15-.8 1-1 1.2-.4.2-.7.07a8.2 8.2 0 01-2.4-1.5 9 9 0 01-1.7-2.1c-.2-.3 0-.5.13-.65s.3-.35.44-.53a2 2 0 00.3-.5.55.55 0 000-.52c-.08-.15-.7-1.66-.95-2.27s-.5-.5-.7-.52h-.6a1.15 1.15 0 00-.83.39A3.5 3.5 0 005.4 8.6c0 2 1.5 4 1.7 4.25a15.7 15.7 0 006 5.3c2.1.83 2.5.66 3 .6a3.15 3.15 0 002.1-1.5 2.6 2.6 0 00.18-1.47c-.07-.13-.27-.2-.57-.35zM12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z"/></svg>'
  };

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ----------------------------------------------------------------------
     1. Render centre details (phone, name, location, hours)
     ---------------------------------------------------------------------- */
  (function centreDetails() {
    $$('[data-phone-text]').forEach(function (el) { el.textContent = CONFIG.phone.display; });
    $$('[data-phone-link]').forEach(function (el) { el.setAttribute('href', 'tel:' + CONFIG.phone.dial); });
    $$('[data-location]').forEach(function (el) { el.textContent = CONFIG.location; });
    $$('[data-centre-name]').forEach(function (el) { el.textContent = CONFIG.centreName; });
    $$('[data-hours]').forEach(function (el) { el.textContent = CONFIG.hours; });
  })();

  /* ----------------------------------------------------------------------
     2. Social links — only non-empty CONFIG.social entries are rendered
     ---------------------------------------------------------------------- */
  (function socials() {
    var order = ['instagram', 'facebook', 'youtube', 'whatsapp'];

    function urlFor(key) {
      var val = (CONFIG.social[key] || '').trim();
      if (!val) return '';
      if (key === 'whatsapp') {
        var url = 'https://wa.me/' + val.replace(/[^0-9]/g, '');
        var msg = (CONFIG.whatsappMessage || '').trim();
        if (msg) url += '?text=' + encodeURIComponent(msg);
        return url;
      }
      return val;
    }

    var links = order.map(function (key) {
      var url = urlFor(key);
      if (!url) return '';
      return '<a href="' + esc(url) + '" aria-label="' + esc(key.charAt(0).toUpperCase() + key.slice(1)) +
        '" target="_blank" rel="noopener">' + ICONS[key] + '</a>';
    }).filter(Boolean).join('');

    $$('[data-social]').forEach(function (wrap) {
      if (!links) { wrap.remove(); return; }   // no links at all — drop the container entirely
      wrap.innerHTML = links;
    });

    // Floating WhatsApp button follows the same rule
    var fabWrap = $('#fabWhatsapp');
    if (fabWrap) {
      var wa = urlFor('whatsapp');
      if (!wa) { fabWrap.remove(); }
      else {
        fabWrap.outerHTML = '<a href="' + esc(wa) + '" class="fab fab--wa" aria-label="Chat on WhatsApp"' +
          ' target="_blank" rel="noopener">' + ICONS.whatsapp + '</a>';
      }
    }
  })();

  /* ----------------------------------------------------------------------
     3. Branches — training section, contact cards, footer list
     ---------------------------------------------------------------------- */
  (function branches() {
    var list = CONFIG.branches || [];

    var grid = $('#branchList');
    if (grid) {
      grid.innerHTML = list.map(function (b, i) {
        return '' +
          '<article class="branch" data-reveal' + (i ? ' data-reveal-delay="' + i + '"' : '') + '>' +
          '<span class="branch__num">' + pad(i + 1) + '</span>' +
          '<div class="branch__body">' +
          '<p class="branch__label">' + esc(b.label) + '</p>' +
          '<h4 class="branch__name">' + esc(b.name) + '</h4>' +
          '<p class="branch__desc">' + esc(b.description) + '</p>' +
          '<p class="branch__time">' + ICONS.clock + esc(b.timing) + '</p>' +
          '</div>' +
          '</article>';
      }).join('');
    }

    // Contact section: one card per branch
    list.slice(0, 2).forEach(function (b, i) {
      var card = $('#contactBranch' + (i + 1));
      if (!card) return;
      card.innerHTML = '' +
        '<span class="info-card__icon">' + ICONS.clock + '</span>' +
        '<h3>' + esc(b.label) + ' — ' + esc(b.name) + '</h3>' +
        '<p>' + esc(b.timing) + '</p>';
    });
    // Remove any unused branch card placeholders
    for (var n = list.length + 1; n <= 2; n++) {
      var extra = $('#contactBranch' + n);
      if (extra) extra.remove();
    }

    var footer = $('#footerBranches');
    if (footer) {
      footer.innerHTML = list.map(function (b) {
        return '<li><strong>' + esc(b.name) + '</strong><br>' + esc(b.timing) + '</li>';
      }).join('');
    }
  })();

  /* ----------------------------------------------------------------------
     4. Programs
     ---------------------------------------------------------------------- */
  (function programs() {
    var grid = $('#programList');
    if (!grid) return;

    var tone = { bolt: 'red', trophy: 'gold', shield: 'blue' };

    grid.innerHTML = (CONFIG.programs || []).map(function (p, i) {
      var icon = ICONS[p.icon] || ICONS.bolt;
      return '' +
        '<article class="prog" data-reveal' + (i ? ' data-reveal-delay="' + i + '"' : '') + '>' +
        '<span class="prog__num">' + pad(i + 1) + '</span>' +
        '<div class="prog__icon prog__icon--' + (tone[p.icon] || 'red') + '">' + icon + '</div>' +
        '<h4 class="prog__name">' + esc(p.name) + '</h4>' +
        '<p>' + esc(p.description) + '</p>' +
        '</article>';
    }).join('');
  })();

  /* ----------------------------------------------------------------------
     5. Instructors
     ---------------------------------------------------------------------- */
  (function team() {
    var grid = $('#teamGrid');
    if (!grid) return;

    grid.innerHTML = (CONFIG.team || []).map(function (m, i) {
      var tags = (m.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
      return '' +
        '<article class="coach" data-reveal' + (i ? ' data-reveal-delay="' + i + '"' : '') + '>' +
        '<div class="coach__photo">' +
        '<img src="' + esc(m.image) + '" alt="' + esc(m.name) + '" loading="lazy" width="700" height="651">' +
        (m.rank ? '<span class="coach__dan">' + esc(m.rank) + '</span>' : '') +
        '</div>' +
        '<div class="coach__body">' +
        '<h3>' + esc(m.name) + '</h3>' +
        '<p class="coach__role">' + esc(m.role) + '</p>' +
        '<p class="coach__bio">' + esc(m.bio) + '</p>' +
        '<div class="coach__tags">' + tags + '</div>' +
        '</div>' +
        '</article>';
    }).join('');
  })();

  /* ----------------------------------------------------------------------
     6. Gallery — tiles and filter buttons both come from CONFIG.gallery
     ---------------------------------------------------------------------- */
  (function galleryRender() {
    var grid = $('#galleryGrid');
    if (!grid) return;

    var items = CONFIG.gallery || [];

    grid.innerHTML = items.map(function (g, i) {
      return '' +
        '<button class="tile" data-index="' + i + '"' +
        ' data-cat="' + esc(g.category) + '">' +
        '<img src="' + esc(g.image) + '" alt="' + esc(g.alt || g.heading) + '" loading="lazy"' +
        (g.width ? ' width="' + esc(g.width) + '"' : '') +
        (g.height ? ' height="' + esc(g.height) + '"' : '') + '>' +
        '<span class="tile__cap">' + esc(g.heading) + '</span>' +
        '</button>';
    }).join('');

    var filters = $('#galleryFilters');
    if (filters) {
      var cats = [];
      items.forEach(function (g) {
        if (g.category && cats.indexOf(g.category) === -1) cats.push(g.category);
      });
      filters.innerHTML =
        '<button class="filters__btn is-active" data-filter="all">All</button>' +
        cats.map(function (c) {
          return '<button class="filters__btn" data-filter="' + esc(c) + '">' + esc(c) + '</button>';
        }).join('');
    }
  })();

  /* ----------------------------------------------------------------------
     7. Sticky header + scroll progress + back-to-top
     ---------------------------------------------------------------------- */
  var header = $('#header');
  var progress = $('#scrollProgress');
  var toTop = $('#backToTop');

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-stuck', y > 12);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
    if (toTop) toTop.hidden = y < 600;
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ----------------------------------------------------------------------
     8. Mobile navigation
     ---------------------------------------------------------------------- */
  var burger = $('#burger');
  var nav = $('#nav');
  var backdrop = $('#navBackdrop');

  function setNav(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('no-scroll', open);
    if (backdrop) backdrop.hidden = !open;
  }

  if (burger) {
    burger.addEventListener('click', function () {
      setNav(burger.getAttribute('aria-expanded') !== 'true');
    });
  }
  if (backdrop) backdrop.addEventListener('click', function () { setNav(false); });

  $$('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 1024) setNav(false);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setNav(false);
  });

  /* ----------------------------------------------------------------------
     9. Scroll-spy
     ---------------------------------------------------------------------- */
  var navLinks = $$('.nav__link');
  var sections = navLinks
    .map(function (l) { return document.getElementById(l.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (l) {
          l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ----------------------------------------------------------------------
     10. Reveal on scroll
         Runs after the sections above have injected their markup, so
         CONFIG-driven cards animate in exactly like the static ones.
     ---------------------------------------------------------------------- */
  var revealEls = $$('[data-reveal]');

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(function (el) { revealObs.observe(el); });

    // The observer's first pass runs against the pre-font, pre-image layout.
    // Once everything has loaded the page can be much taller, and anything
    // measured as off-screen back then would sit invisible until the user
    // scrolls. Re-check what is actually on screen after load.
    window.addEventListener('load', function () {
      setTimeout(function () {
        revealEls.forEach(function (el) {
          if (el.classList.contains('is-visible')) return;
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) {
            el.classList.add('is-visible');
            revealObs.unobserve(el);
          }
        });
      }, 100);
    });
  }

  /* ----------------------------------------------------------------------
     11. Hero carousel
     ---------------------------------------------------------------------- */
  (function heroCarousel() {
    var slides = $$('.hero__slide');
    var dotsWrap = $('#heroDots');
    if (slides.length < 2) return;

    var index = 0;
    var timer = null;
    var DELAY = 6000;

    var dots = slides.map(function (_, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      b.addEventListener('click', function () { go(i); restart(); });
      if (dotsWrap) dotsWrap.appendChild(b);
      return b;
    });

    function go(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === index); });
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === index);
        d.setAttribute('aria-selected', String(i === index));
      });
    }

    function restart() {
      clearInterval(timer);
      if (!reduceMotion) timer = setInterval(function () { go(index + 1); }, DELAY);
    }

    var prev = $('#heroPrev');
    var next = $('#heroNext');
    if (prev) prev.addEventListener('click', function () { go(index - 1); restart(); });
    if (next) next.addEventListener('click', function () { go(index + 1); restart(); });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) clearInterval(timer); else restart();
    });

    var startX = null;
    var hero = $('.hero');
    if (hero) {
      hero.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener('touchend', function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) { go(dx < 0 ? index + 1 : index - 1); restart(); }
        startX = null;
      }, { passive: true });
    }

    go(0);
    restart();
  })();

  /* ----------------------------------------------------------------------
     12. Animated stat counters
     ---------------------------------------------------------------------- */
  (function counters() {
    var nums = $$('[data-count]');
    if (!nums.length) return;

    function run(el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var suffix = el.getAttribute('data-suffix') || '';

      if (reduceMotion) { el.textContent = target.toLocaleString('en-IN') + suffix; return; }

      var duration = 1600;
      var start = null;

      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }

    var obs = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        o.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    nums.forEach(function (n) { obs.observe(n); });
  })();

  /* ----------------------------------------------------------------------
     13. Clean-URL anchor navigation

     In-page links scroll manually and never write a hash, so the address
     bar stays on the bare URL — no "/#" and no "/#home". Any hash already
     present is stripped on load without adding a history entry.
     ---------------------------------------------------------------------- */
  (function cleanAnchors() {
    function stripHash() {
      if (location.hash) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    }

    function offsetFor() {
      return header ? header.getBoundingClientRect().height : 0;
    }

    function scrollToTarget(id) {
      if (!id || id === 'home') {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        return true;
      }
      var target = document.getElementById(id);
      if (!target) return false;
      var y = target.getBoundingClientRect().top + window.pageYOffset - offsetFor() + 1;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
      return true;
    }

    document.addEventListener('click', function (e) {
      var link = e.target.closest && e.target.closest('a[href^="#"]');
      if (!link) return;

      var id = link.getAttribute('href').slice(1);
      if (id === 'main') return;   // skip link must move focus, not just scroll

      e.preventDefault();
      if (scrollToTarget(id)) stripHash();
    });

    if (location.hash) {
      var initial = location.hash.slice(1);
      stripHash();
      if (initial && initial !== 'main') {
        window.addEventListener('load', function () {
          setTimeout(function () { scrollToTarget(initial); }, 60);
        });
      }
    }
  })();

  /* ----------------------------------------------------------------------
     14. Gallery filters + lightbox
     ---------------------------------------------------------------------- */
  (function gallery() {
    var grid = $('#galleryGrid');
    if (!grid) return;

    var tiles = $$('.tile', grid);
    var items = CONFIG.gallery || [];

    $$('.filters__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        $$('.filters__btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        tiles.forEach(function (t) {
          t.classList.toggle('is-hidden', cat !== 'all' && t.getAttribute('data-cat') !== cat);
        });
      });
    });

    var box = $('#lightbox');
    var img = $('#lbImg');
    var cap = $('#lbCap');
    var close = $('#lbClose');
    if (!box || !img) return;

    var current = 0;
    var lastFocused = null;

    function visibleTiles() {
      return tiles.filter(function (t) { return !t.classList.contains('is-hidden'); });
    }

    function show(i) {
      var list = visibleTiles();
      if (!list.length) return;
      current = (i + list.length) % list.length;

      var item = items[parseInt(list[current].getAttribute('data-index'), 10)];
      if (!item) return;

      img.src = item.image;
      img.alt = item.alt || item.heading || '';
      if (cap) {
        cap.innerHTML = '<strong>' + esc(item.heading) + '</strong>' +
          (item.description ? '<span>' + esc(item.description) + '</span>' : '');
      }
    }

    function open(tile) {
      lastFocused = document.activeElement;
      show(visibleTiles().indexOf(tile));
      box.hidden = false;
      document.body.classList.add('no-scroll');
      if (close) close.focus();
    }

    function shut() {
      box.hidden = true;
      document.body.classList.remove('no-scroll');
      if (lastFocused) lastFocused.focus();
    }

    tiles.forEach(function (t) { t.addEventListener('click', function () { open(t); }); });
    if (close) close.addEventListener('click', shut);

    var lbPrev = $('#lbPrev');
    var lbNext = $('#lbNext');
    if (lbPrev) lbPrev.addEventListener('click', function () { show(current - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { show(current + 1); });

    box.addEventListener('click', function (e) { if (e.target === box) shut(); });

    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') shut();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  })();

  /* ----------------------------------------------------------------------
     15. FAQ accordion
     ---------------------------------------------------------------------- */
  $$('.acc__head').forEach(function (head) {
    head.addEventListener('click', function () {
      var item = head.closest('.acc');
      var isOpen = item.classList.contains('is-open');

      $$('.acc.is-open').forEach(function (other) {
        other.classList.remove('is-open');
        var h = $('.acc__head', other);
        if (h) h.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        head.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ----------------------------------------------------------------------
     16. Dark / light theme

     Dark is the default because the design is built around it. The choice
     is stored in localStorage; the inline script in <head> re-applies it
     before first paint so there is no flash of the wrong palette.

     To follow the visitor's OS setting on a first visit instead, change
     the DEFAULT line below to:
       matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
     ---------------------------------------------------------------------- */
  (function theme() {
    var root = document.documentElement;
    var btn = $('#themeToggle');
    var KEY = 'ym-theme';
    var DEFAULT = 'dark';

    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { }

    function apply(mode) {
      root.setAttribute('data-theme', mode);
      if (btn) {
        btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        btn.setAttribute('aria-pressed', String(mode === 'light'));
      }
    }

    apply(saved === 'light' || saved === 'dark' ? saved : DEFAULT);

    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) { }
    });
  })();

  /* ----------------------------------------------------------------------
     17. Footer year
     ---------------------------------------------------------------------- */
  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

})();
