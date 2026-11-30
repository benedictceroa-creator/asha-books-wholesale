// ── Christmas Sale 2026 ──────────────────────────────────────
// Renders the "45% off all English Bibles" poster into
// <div id="xmasBanner" data-label="..."></div> on any page, and adds
// small festive touches (45% OFF tags on English Bible covers).
// Everything switches itself off after Christmas Day (end of 25 Dec IST),
// so it can stay in the HTML until January — delete this file and the
// mounts then.
(function () {
  var SALE_END_UTC  = Date.UTC(2026, 11, 25, 18, 30); // 26 Dec 00:00 IST
  var now = Date.now();
  if (now >= SALE_END_UTC) return;

  var mount = document.getElementById('xmasBanner');
  var label = mount ? (mount.getAttribute('data-label') || 'page') : 'page';
  var onEnglishPage = label === 'english';
  var isHero = mount && mount.getAttribute('data-variant') === 'hero';

  // Fonts
  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap';
  document.head.appendChild(font);

  var RED = '#8E1B26', RED_BRIGHT = '#C82035', GOLD = '#B08D4A', CREAM = '#FBF7F1';

  var css =
    '.xs-poster{position:relative;overflow:hidden;max-width:1160px;margin:0 auto;background:' + CREAM + ';' +
      'background-image:radial-gradient(ellipse at 30% 40%,#fff 0%,rgba(255,255,255,0) 60%);' +
      'border:1px solid #EADFCF;border-radius:16px;box-shadow:0 6px 24px rgba(90,40,20,.08);' +
      'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:center}' +
    '.xs-deco{position:absolute;pointer-events:none}' +
    '.xs-inner{position:relative;display:grid;grid-template-columns:1.25fr 1fr;align-items:center;gap:8px;padding:34px 40px 30px}' +
    '.xs-eyebrow{font-size:.74rem;font-weight:700;letter-spacing:.18em;color:' + RED + ';text-transform:uppercase;margin:0 0 6px}' +
    '.xs-head{font-family:"Playfair Display",Georgia,serif;font-weight:700;color:' + RED + ';line-height:.95;margin:0}' +
    '.xs-head .xs-big{display:block;font-size:clamp(3.6rem,9vw,5.6rem);letter-spacing:-.02em}' +
    '.xs-head .xs-off{font-style:italic;font-weight:600;font-size:.55em}' +
    '.xs-rule{display:flex;align-items:center;justify-content:center;gap:12px;margin:12px 0 4px;font-size:.84rem;font-weight:700;letter-spacing:.2em;color:' + RED + ';text-transform:uppercase}' +
    '.xs-rule:before,.xs-rule:after{content:"";height:2px;width:38px;background:' + GOLD + ';flex-shrink:0}' +
    '.xs-until{font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:1.05rem;color:#5b3a2a;margin:8px 0 16px}' +
    '.xs-btn{display:inline-flex;align-items:center;gap:10px;background:' + RED + ';color:#fff;padding:13px 26px;border-radius:8px;' +
      'text-decoration:none;font-size:.92rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;box-shadow:0 4px 12px rgba(142,27,38,.25);transition:background .18s,transform .18s}' +
    '.xs-btn:hover{background:#6F141D;transform:translateY(-1px)}' +
    '.xs-fine{font-size:.74rem;color:#8a7766;margin:12px 0 0;line-height:1.55}' +
    '.xs-fine a{color:#1a7f45;font-weight:700;text-decoration:none}' +
    '.xs-book{position:relative;height:250px;display:flex;align-items:center;justify-content:center}' +
    '.xs-book img{position:relative;height:230px;width:auto;transform:rotate(-12deg);mix-blend-mode:multiply}' +
    '.xs-book:before{content:"";position:absolute;left:50%;bottom:8px;width:150px;height:22px;margin-left:-70px;border-radius:50%;background:radial-gradient(ellipse,rgba(70,30,15,.28),rgba(70,30,15,0) 70%)}' +
    '.xs-bow{position:absolute;right:6%;bottom:2%;width:96px;height:96px;transform:rotate(8deg)}' +
    '@media (max-width:700px){' +
      '.xs-inner{grid-template-columns:1fr;padding:26px 18px 22px}' +
      '.xs-book{order:-1;height:150px}' +
      '.xs-book img{height:140px}.xs-book:before{width:100px;margin-left:-46px;bottom:2px}' +
      '.xs-bow{width:64px;height:64px;right:18%}' +
      '.xs-rule{font-size:.72rem;letter-spacing:.14em;gap:8px}.xs-rule:before,.xs-rule:after{width:22px}' +
      '.xs-btn{width:100%;justify-content:center}' +
      '.xs-deco-r{width:190px!important;height:142px!important;right:-50px!important;bottom:-50px!important}' +
      '.xs-inner{padding-bottom:60px}' +
    '}' +
    // Hero variant: full-width band at the top of the page
    '.xs-hero{max-width:none;border:0;border-radius:0;box-shadow:none;border-bottom:1px solid #EADFCF;' +
      'background-image:radial-gradient(ellipse at 35% 45%,#fff 0%,rgba(255,255,255,0) 55%),radial-gradient(circle at 80% 20%,rgba(176,141,74,.10),rgba(176,141,74,0) 40%)}' +
    '.xs-hero:after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;background:linear-gradient(90deg,' + RED + ',' + GOLD + ',' + RED + ')}' +
    '.xs-hero .xs-inner{max-width:1160px;margin:0 auto;min-height:440px;padding:56px 48px 52px;gap:24px}' +
    '.xs-hero .xs-eyebrow{font-size:.86rem;letter-spacing:.26em;margin-bottom:10px}' +
    '.xs-hero .xs-head .xs-big{font-size:clamp(4.4rem,11vw,8.4rem)}' +
    '.xs-hero .xs-rule{font-size:1.05rem;letter-spacing:.24em;margin-top:16px}.xs-hero .xs-rule:before,.xs-hero .xs-rule:after{width:56px}' +
    '.xs-hero .xs-until{font-size:1.4rem;margin:12px 0 26px}' +
    '.xs-hero .xs-btn{font-size:1rem;padding:16px 34px}' +
    '.xs-hero .xs-fine{font-size:.8rem;margin-top:18px}' +
    '.xs-hero .xs-book{height:360px}.xs-hero .xs-book img{height:330px}' +
    '.xs-hero .xs-book:before{width:220px;margin-left:-100px;height:28px}' +
    '.xs-hero .xs-bow{width:130px;height:130px;right:10%}' +
    '.xs-hero .xs-deco-l{width:330px!important;height:264px!important}' +
    '.xs-hero .xs-deco-r{width:420px!important;height:315px!important}' +
    '@media (max-width:700px){' +
      '.xs-hero .xs-inner{min-height:0;padding:28px 18px 64px;gap:8px}' +
      '.xs-hero .xs-book{height:190px}.xs-hero .xs-book img{height:175px}' +
      '.xs-hero .xs-book:before{width:120px;margin-left:-56px}' +
      '.xs-hero .xs-bow{width:64px;height:64px}' +
      '.xs-hero .xs-head .xs-big{font-size:4.6rem}' +
      '.xs-hero .xs-rule{font-size:.78rem;letter-spacing:.16em}.xs-hero .xs-rule:before,.xs-hero .xs-rule:after{width:24px}' +
      '.xs-hero .xs-until{font-size:1.15rem;margin:8px 0 18px}' +
      '.xs-hero .xs-deco-l{width:200px!important;height:160px!important}' +
      '.xs-hero .xs-deco-r{display:none}' +
      '.xs-hero .xs-inner{padding-bottom:34px}' +
      '.xs-hero .xs-bow{right:auto;left:50%;margin-left:28px;bottom:14px}' +
    '}' +
    // Festive touches: 45% OFF tag on English Bible covers
    '.xs-en .book-img-wrap,.xs-on .cat-card[href="english-bibles.html"] .cat-img-wrap{position:relative}' +
    '.xs-en .book-img-wrap:after,.xs-on .cat-card[href="english-bibles.html"] .cat-img-wrap:after{content:"45% OFF";position:absolute;top:8px;left:8px;' +
      'background:' + RED + ';color:#fff;font-size:.64rem;font-weight:800;letter-spacing:.06em;padding:3px 8px;border-radius:4px;' +
      'box-shadow:0 2px 6px rgba(0,0,0,.18);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  document.documentElement.classList.add('xs-on');
  if (onEnglishPage) document.documentElement.classList.add('xs-en');

  if (!mount) return;

  // ── Decorations (inline SVG) ──
  // A fir sprig: a slightly curved stem with needles that shorten toward the tip.
  function sprig(len, seed) {
    var out = '', n = Math.floor(len / 5);
    for (var i = 2; i < n; i++) {
      var x = i * 5, t = i / n;
      var nl = 22 * (1 - t * 0.65) + ((i * seed) % 5);
      var y = -Math.sin(t * Math.PI) * len * 0.05;
      var c = i % 3 ? '#2F5D3A' : '#3E7A4A';
      out += '<line x1="' + x + '" y1="' + y.toFixed(1) + '" x2="' + (x + nl * 0.55).toFixed(1) + '" y2="' + (y - nl * 0.83).toFixed(1) + '" stroke="' + c + '"/>';
      out += '<line x1="' + x + '" y1="' + y.toFixed(1) + '" x2="' + (x + nl * 0.55).toFixed(1) + '" y2="' + (y + nl * 0.83).toFixed(1) + '" stroke="' + (i % 2 ? '#24492D' : c) + '"/>';
    }
    return '<path d="M0 0 Q' + len / 2 + ' ' + (-len * 0.1) + ' ' + len + ' 0" stroke="#5C4630" stroke-width="2.4" fill="none"/>' +
      '<g stroke-width="2.2" stroke-linecap="round">' + out + '</g>';
  }
  function bough(x, y, rot, len, seed) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' + sprig(len, seed) +
      '<g transform="translate(' + (len * 0.35) + ' 0) rotate(-35)">' + sprig(len * 0.5, seed + 2) + '</g>' +
      '<g transform="translate(' + (len * 0.5) + ' 0) rotate(32)">' + sprig(len * 0.45, seed + 3) + '</g></g>';
  }
  function berries(x, y) {
    return '<g><circle cx="' + x + '" cy="' + y + '" r="7" fill="#B3192B"/><circle cx="' + (x + 12) + '" cy="' + (y + 4) + '" r="6.5" fill="#C82035"/>' +
      '<circle cx="' + (x + 4) + '" cy="' + (y + 12) + '" r="6" fill="#9E1424"/>' +
      '<circle cx="' + (x - 2) + '" cy="' + (y - 2) + '" r="2" fill="#fff" opacity=".55"/><circle cx="' + (x + 10) + '" cy="' + (y + 2) + '" r="1.8" fill="#fff" opacity=".5"/></g>';
  }
  var bauble =
    '<defs><radialGradient id="xsGold" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#FFF6DD"/><stop offset=".45" stop-color="#D9B878"/><stop offset="1" stop-color="#8C6A2E"/></radialGradient></defs>';

  var leftDeco =
    '<svg class="xs-deco xs-deco-l" style="left:-46px;top:-44px;width:220px;height:176px" viewBox="0 0 300 240" aria-hidden="true">' + bauble +
      bough(0, 40, 18, 210, 3) + bough(10, 10, 52, 170, 5) + bough(-10, 120, -6, 150, 7) + berries(78, 76) +
    '</svg>';
  var rightDeco =
    '<svg class="xs-deco xs-deco-r" style="right:-40px;bottom:-40px;width:320px;height:240px" viewBox="0 0 320 240" aria-hidden="true">' + bauble +
      '<g transform="translate(320 240) rotate(180)">' + bough(0, 40, 14, 220, 4) + bough(20, 0, 50, 170, 6) + '</g>' +
      '<circle cx="86" cy="186" r="34" fill="url(#xsGold)"/><rect x="78" y="146" width="16" height="10" rx="2" fill="#A88A4E"/>' +
      berries(250, 128) +
    '</svg>';
  var bow =
    '<svg class="xs-bow" viewBox="0 0 100 100" aria-hidden="true">' +
      '<path d="M50 50 C30 20 8 28 14 46 C18 58 36 56 50 50Z" fill="#C82035"/><path d="M50 50 C70 20 92 28 86 46 C82 58 64 56 50 50Z" fill="#B3192B"/>' +
      '<path d="M50 50 L34 92 L42 86 L46 95Z" fill="#9E1424"/><path d="M50 50 L66 92 L58 86 L54 95Z" fill="#B3192B"/>' +
      '<circle cx="50" cy="50" r="8" fill="#8E1B26"/>' +
    '</svg>';

  // ── Content ──
  var shopHref = onEnglishPage ? '#catalogue' : 'english-bibles.html';
  var waText = encodeURIComponent("Hi, I'd like to order English Bibles in the 45% Christmas sale. Can you help with availability?");

  mount.innerHTML =
    '<div class="xs-poster' + (isHero ? ' xs-hero' : '') + '" role="region" aria-label="Christmas sale">' + leftDeco + rightDeco +
      '<div class="xs-inner">' +
        '<div>' +
          '<p class="xs-eyebrow">Christmas Sale</p>' +
          '<h2 class="xs-head"><span class="xs-big">45% <span class="xs-off">off</span></span></h2>' +
          '<p class="xs-rule">On all English Bibles</p>' +
          '<p class="xs-until">until Christmas 2026</p>' +
          '<a class="xs-btn" href="' + shopHref + '">Shop the sale &rarr;</a>' +
          '<p class="xs-fine">KJV, NIV, NKJV, NASB, ESV &amp; more · Wholesale orders of ₹25,000+ · ' +
            '<a href="https://wa.me/919949475491?text=' + waText + '" target="_blank" rel="noopener" class="xs-wa">WhatsApp us</a></p>' +
        '</div>' +
        '<div class="xs-book"><img src="covers/9780718098056.jpg" alt="KJV Holy Bible in burgundy" loading="lazy">' + bow + '</div>' +
      '</div>' +
    '</div>';

  function track(name) {
    if (typeof gtag !== 'undefined') gtag('event', name, { event_category: 'engagement', event_label: 'xmas_sale_' + label });
  }
  mount.querySelector('.xs-btn').addEventListener('click', function (e) {
    track('xmas_sale_click');
    if (onEnglishPage) {
      var target = document.querySelector('.cat-controls');
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
  });
  mount.querySelector('.xs-wa').addEventListener('click', function () { track('whatsapp_click'); });
})();
