/* Christmas snow theme — active 25 Dec 2026 through 1 Jan 2027 (WIB).
   Pure CSS + inline SVG + this tiny script. No image files.
   After 2027-01-01T17:00:00Z (2 Jan 2027 00:00 WIB) it disables itself,
   so the normal layout returns without another commit. */
(function () {
  var START = Date.parse('2026-12-24T17:00:00Z'); /* 25 Dec 2026 00:00 WIB */
  var END = Date.parse('2027-01-01T17:00:00Z');   /* 2 Jan 2027 00:00 WIB */
  var now = Date.now();
  if (now < START || now >= END) return;

  document.documentElement.classList.add('xmas-snow');

  var SVGNS = 'http://www.w3.org/2000/svg';
  function el(name, attrs) {
    var node = document.createElementNS(SVGNS, name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  }

  /* One pine sprig (daun cemara): a stem with needle strokes. */
  function sprig(x, y, flip) {
    var g = el('g', {
      transform: 'translate(' + x + ',' + y + ')' + (flip ? ' scale(-1,1)' : ''),
      stroke: '#2e7d46', 'stroke-width': '2.4', 'stroke-linecap': 'round', fill: 'none'
    });
    g.appendChild(el('path', { d: 'M0,0 L46,9', stroke: '#1c5c31', 'stroke-width': '3.2' }));
    g.appendChild(el('path', { d: 'M6,1 L12,13 M14,3 L18,16 M22,5 L24,18 M30,6 L30,18 M9,2 L4,13 M18,4 L13,16 M27,6 L22,17' }));
    return g;
  }

  function light(x, y, color, delay) {
    var g = el('g', { 'class': 'xmas-light', style: 'animation-delay:' + delay + 's' });
    g.appendChild(el('circle', { cx: x, cy: y, r: '8', fill: color, opacity: '0.25' }));
    g.appendChild(el('circle', { cx: x, cy: y, r: '3.6', fill: color }));
    return g;
  }

  /* Garland of pine sprigs + red/yellow twinkling lights for the header. */
  function garland() {
    var svg = el('svg', {
      'class': 'xmas-garland', viewBox: '0 0 960 26',
      preserveAspectRatio: 'xMidYMin slice', 'aria-hidden': 'true', focusable: 'false'
    });
    var colors = ['#e23b3b', '#f2c14e'];
    for (var i = 0; i < 10; i++) {
      svg.appendChild(sprig(i * 96 + (i % 2 ? 48 : 0), i % 2 ? 4 : 1, i % 2 === 1));
      svg.appendChild(light(i * 96 + 58, 14 + (i % 2) * 3, colors[i % 2], (i % 5) * 0.35));
    }
    return svg;
  }

  /* White wavy snow pile strip. */
  function snowCap(cls) {
    var svg = el('svg', {
      'class': cls, viewBox: '0 0 400 20',
      preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false'
    });
    svg.appendChild(el('path', {
      d: 'M0,20 L0,10 Q30,2 60,9 T120,8 T180,11 T240,6 T300,10 T360,7 T400,10 L400,20 Z',
      fill: '#f4f8ff'
    }));
    return svg;
  }

  function init() {
    var topbar = document.querySelector('.topbar');
    if (topbar) {
      topbar.appendChild(garland());
      topbar.appendChild(snowCap('xmas-header-snow'));
    }

    var sidebar = document.getElementById('sidebar');
    if (sidebar) {
      var navSnow = document.createElement('div');
      navSnow.className = 'xmas-nav-snow';
      navSnow.setAttribute('aria-hidden', 'true');
      var navSvg = el('svg', {
        viewBox: '0 0 248 30', preserveAspectRatio: 'xMidYMin slice',
        'aria-hidden': 'true', focusable: 'false'
      });
      navSvg.appendChild(sprig(2, 1, false));
      navSvg.appendChild(sprig(246, 3, true));
      navSvg.appendChild(light(58, 15, '#e23b3b', 0.2));
      navSvg.appendChild(light(124, 12, '#f2c14e', 0.9));
      navSvg.appendChild(light(190, 15, '#e23b3b', 0.55));
      navSnow.appendChild(navSvg);
      navSnow.appendChild(snowCap('xmas-nav-cap'));
      sidebar.insertBefore(navSnow, sidebar.firstChild);
    }

    /* Falling snow: ~36 dots created once, animated by CSS transform. */
    var overlay = document.createElement('div');
    overlay.className = 'xmas-flakes';
    overlay.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 36; i++) {
      var flake = document.createElement('span');
      var size = 2 + Math.random() * 4; /* 2-6px */
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.left = (Math.random() * 100) + '%';
      flake.style.opacity = (0.35 + Math.random() * 0.55).toFixed(2);
      flake.style.animationDuration = (7 + Math.random() * 8) + 's'; /* 7-15s */
      flake.style.animationDelay = (-Math.random() * 15) + 's';
      overlay.appendChild(flake);
    }
    document.body.appendChild(overlay);

    decorateCards();
    var view = document.getElementById('view');
    if (view && window.MutationObserver) {
      var queued = false;
      var observer = new MutationObserver(function () {
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () { queued = false; decorateCards(); });
      });
      observer.observe(view, { childList: true, subtree: true });
    }
  }

  /* Small pine sprig + one twinkling light on each card corner.
     The snow cap on cards is pure CSS (::before). */
  var CARD_SELECTOR = '.hero-card,.item-card,.acc-card,.skin-card,.skill-card,.affil-card,.tier-comment-card,.banner';
  function decorateCards() {
    var cards = document.querySelectorAll(CARD_SELECTOR);
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.querySelector(':scope > .xmas-pine')) continue;
      var svg = el('svg', {
        'class': 'xmas-pine', viewBox: '0 0 56 22',
        'aria-hidden': 'true', focusable: 'false'
      });
      svg.appendChild(sprig(2, 1, false));
      svg.appendChild(light(48, 13, i % 2 ? '#f2c14e' : '#e23b3b', (i % 6) * 0.3));
      card.appendChild(svg);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
