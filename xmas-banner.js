// ── Christmas order-deadline banner ──────────────────────────
// Renders into <div id="xmasBanner" data-label="..."></div> on any page.
// Hides itself after the deadline (end of 5 Dec IST), so it can stay
// in the HTML until January — delete this file and the mounts then.
(function () {
  var DEADLINE_UTC = Date.UTC(2026, 11, 5, 18, 30); // 6 Dec 00:00 IST
  var mount = document.getElementById('xmasBanner');
  if (!mount || Date.now() >= DEADLINE_UTC) return;

  var label = mount.getAttribute('data-label') || 'page';
  var daysLeft = Math.ceil((DEADLINE_UTC - Date.now()) / 86400000);
  var countdown = daysLeft <= 14
    ? '<span class="xmas-count">' + (daysLeft === 1 ? 'Last day' : daysLeft + ' days left') + '</span>'
    : '';
  var waText = encodeURIComponent("Hi, I'd like to place a Christmas bulk Bible order. Can you help with availability and pricing?");

  var style = document.createElement('style');
  style.textContent =
    '.xmas-banner{max-width:1160px;margin:0 auto;background:#FFF4F5;border:1px solid #F1C6CD;border-left:4px solid #C82035;border-radius:12px;padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left}' +
    '.xmas-text{flex:1;min-width:220px;font-size:.84rem;color:#555;line-height:1.6}' +
    '.xmas-text strong{display:block;font-size:.95rem;color:#1A1A1A;margin-bottom:2px}' +
    '.xmas-count{display:inline-block;background:#C82035;color:#fff;font-size:.7rem;font-weight:700;padding:2px 8px;border-radius:20px;margin-left:8px;vertical-align:2px}' +
    '.xmas-btn{display:inline-flex;align-items:center;gap:8px;background:#25D366;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-size:.86rem;font-weight:700;white-space:nowrap;flex-shrink:0;transition:background .18s}' +
    '.xmas-btn:hover{background:#1ebe5c}' +
    '@media (max-width:640px){.xmas-btn{width:100%;justify-content:center}}';
  document.head.appendChild(style);

  mount.innerHTML =
    '<div class="xmas-banner" role="note">' +
      '<p class="xmas-text"><strong>Christmas orders: order by 5 December' + countdown + '</strong>' +
      'Place your church\'s Christmas Bible order by 5 December to receive it before Christmas. In-stock orders are dispatched within 2–3 working days.</p>' +
      '<a class="xmas-btn" href="https://wa.me/919949475491?text=' + waText + '" target="_blank" rel="noopener">Plan my Christmas order &rarr;</a>' +
    '</div>';

  mount.querySelector('.xmas-btn').addEventListener('click', function () {
    if (typeof gtag !== 'undefined') gtag('event', 'whatsapp_click', { event_category: 'engagement', event_label: 'xmas_banner_' + label });
  });
})();
