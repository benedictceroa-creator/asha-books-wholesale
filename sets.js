// Asha Books Wholesale — ready-made Bible sets (bible-colleges.html, churches.html)
// English prices come live from products.js (generated from Mrp.xlsx), so sets stay in sync with the catalogue.
// Telugu / bilingual titles come from the ashabooks.com Shopify store (like indian-bibles.html): retail price − 10%.
// Each page defines window.SETS = { id: { name, unit, items: [{ isbn, qty } | { shop: 'handle', qty }] } }
// and window.SHOP_PRICES = { handle: fallbackWholesalePrice } before loading this file.
(function () {
  var MIN_ORDER = 15000;
  var SETS = window.SETS || {};
  var SHOP_PRICES = window.SHOP_PRICES || {};
  var CATALOGUE = (typeof PRODUCTS !== 'undefined') ? PRODUCTS : [];
  var SHOP_URL = 'https://www.ashabooks.com/collections/indian-language-bibles/products.json?limit=250';
  var SHOP_DISCOUNT = 0.10;

  function inr(n) { return '₹' + Math.round(n).toLocaleString('en-IN'); }

  // If an ISBN appears more than once in the sheet, use the higher price so we never under-quote.
  function priceOf(isbn) {
    var best = null;
    CATALOGUE.forEach(function (p) {
      if (p.isbn === isbn && p.discounted > 0 && (best === null || p.discounted > best)) best = p.discounted;
    });
    return best;
  }
  function itemPrice(item) {
    if (item.shop) return SHOP_PRICES.hasOwnProperty(item.shop) ? SHOP_PRICES[item.shop] : null;
    return priceOf(item.isbn);
  }

  function setTotal(id) {
    var s = SETS[id];
    if (!s) return null;
    var total = 0;
    for (var i = 0; i < s.items.length; i++) {
      var p = itemPrice(s.items[i]);
      if (p === null) return null;
      total += p * (s.items[i].qty || 1);
    }
    return total;
  }

  function render() {
    // Single-title prices
    document.querySelectorAll('[data-isbn-price]').forEach(function (el) {
      var p = priceOf(el.getAttribute('data-isbn-price'));
      el.textContent = p === null ? 'Price on request' : inr(p);
    });
    document.querySelectorAll('[data-shop-price]').forEach(function (el) {
      var p = itemPrice({ shop: el.getAttribute('data-shop-price') });
      el.textContent = p === null ? 'Price on request' : inr(p);
    });

    // Set prices + how many reach the wholesale minimum
    document.querySelectorAll('[data-set-price]').forEach(function (el) {
      var t = setTotal(el.getAttribute('data-set-price'));
      el.textContent = t === null ? 'Price on request' : inr(t);
    });
    document.querySelectorAll('[data-set-min]').forEach(function (el) {
      var id = el.getAttribute('data-set-min');
      var t = setTotal(id);
      if (t === null) { el.textContent = ''; return; }
      var n = Math.ceil(MIN_ORDER / t);
      el.textContent = n === 1 ? 'Reaches the ₹15,000 wholesale minimum on its own'
        : n + ' ' + SETS[id].units + ' reach the ₹15,000 wholesale minimum';
    });
  }
  render();

  // Live Telugu / bilingual prices and covers from the Shopify store. The fallback prices in the page
  // stay in place if the store can't be reached or a title isn't in the Indian-language collection.
  if (Object.keys(SHOP_PRICES).length && window.fetch) {
    fetch(SHOP_URL).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
      if (!data || !data.products) return;
      data.products.forEach(function (p) {
        if (!SHOP_PRICES.hasOwnProperty(p.handle) || !p.variants || !p.variants.length) return;
        var vs = p.variants.filter(function (v) { return v.available; });
        if (!vs.length) vs = p.variants;
        var retail = Math.max.apply(null, vs.map(function (v) { return parseFloat(v.price) || 0; }));
        if (retail > 0) SHOP_PRICES[p.handle] = Math.round(retail * (1 - SHOP_DISCOUNT));
        if (p.images && p.images[0] && p.images[0].src) {
          var src = p.images[0].src + (p.images[0].src.indexOf('?') < 0 ? '?' : '&') + 'width=400';
          document.querySelectorAll('img[data-shop-img="' + p.handle + '"]').forEach(function (img) { img.src = src; });
        }
      });
      render();
      if (typeof window.__refreshQuote === 'function') window.__refreshQuote();
    }).catch(function () {});
  }

  // Quote form
  var form = document.getElementById('setQuoteForm');
  if (!form) return;
  var setSel = document.getElementById('qSet');
  var qtyIn  = document.getElementById('qQty');
  var qtyLbl = document.getElementById('qQtyLabel');
  var est    = document.getElementById('qEstimate');

  function refresh() {
    var id = setSel.value;
    var s = SETS[id];
    if (qtyLbl) qtyLbl.textContent = s ? 'How many ' + s.units + '?' : 'Quantity';
    var q = parseInt(qtyIn.value, 10);
    var t = setTotal(id);
    if (!s || !q || q < 1 || t === null) { est.textContent = ''; est.className = 'q-estimate'; return; }
    var total = t * q;
    if (total >= MIN_ORDER) {
      est.innerHTML = 'Estimated total: <strong>' + inr(total) + '</strong> at wholesale prices. We confirm stock and final pricing with your quote.';
      est.className = 'q-estimate ok';
    } else {
      est.innerHTML = 'Estimated total: <strong>' + inr(total) + '</strong>. Orders under ₹15,000 are welcome at retail price — or add ' +
        (Math.ceil(MIN_ORDER / t) - q) + ' more ' + s.units + ' to reach wholesale pricing.';
      est.className = 'q-estimate low';
    }
  }
  window.__refreshQuote = refresh;
  setSel.addEventListener('change', refresh);
  qtyIn.addEventListener('input', refresh);

  document.querySelectorAll('[data-quote-set]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      setSel.value = btn.getAttribute('data-quote-set');
      refresh();
      document.getElementById('quoteForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { qtyIn.focus({ preventScroll: true }); }, 500);
      if (typeof gtag !== 'undefined') gtag('event', 'set_quote_click', { event_category: 'engagement', event_label: setSel.value });
    });
  });

  var EJS_KEY = 'bmSMC1DYj9ZV_N8fd', EJS_SVC = 'service_6dv3lhe', EJS_TMPL = 'template_rzsvyax';
  var BIZ_EMAIL = 'bened.john@gmail.com';
  var SHEET_URL = 'https://script.google.com/macros/s/AKfycbxR5bY0xMin1HC0U6LdX9febSBP3rMzAxc8q90MvaypLbM0gWzSXKllWYW_C9QpZSfi/exec';
  var LABEL = form.getAttribute('data-label') || 'SET QUOTE REQUEST';
  if (window.emailjs) emailjs.init(EJS_KEY);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
    var name = v('qName'), org = v('qOrg'), phone = v('qPhone'), email = v('qEmail'), city = v('qCity'), notes = v('qNotes');
    var personal = [];
    form.querySelectorAll('input[name="qPersonal"]:checked').forEach(function (c) { personal.push(c.value); });
    var id = setSel.value, q = parseInt(qtyIn.value, 10) || 0;
    if (!name || !phone || !email || !id) {
      var firstEmpty = [['qName', name], ['qPhone', phone], ['qEmail', email], ['qSet', id]].filter(function (x) { return !x[1]; })[0];
      if (firstEmpty) document.getElementById(firstEmpty[0]).focus();
      return;
    }
    var btn = document.getElementById('qSubmit');
    btn.disabled = true; btn.textContent = 'Sending…';

    var s = SETS[id], t = setTotal(id);
    var setLine = s ? (s.name + ' × ' + (q || '?') + ' ' + s.units) : id;
    var estLine = (t !== null && q) ? ' (est. ' + inr(t * q) + ')' : '';
    var items = LABEL + ': ' + setLine + estLine + (personal.length ? ' — PERSONALISE: ' + personal.join(' + ') : '') + (notes ? ' — ' + notes : '');
    var addr = [org, city].filter(Boolean).join(' | ') || '—';
    var date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

    try {
      if (window.emailjs) emailjs.send(EJS_SVC, EJS_TMPL, {
        to_email: BIZ_EMAIL, customer_name: name, customer_phone: phone, customer_email: email,
        customer_address: addr, order_items: items, order_total: estLine ? inr(t * q) : 'N/A', order_date: date
      }).catch(function () {});
    } catch (_) {}
    try {
      fetch(SHEET_URL, { method: 'POST', body: JSON.stringify({
        order_date: date, customer_name: name, customer_phone: phone, customer_email: email,
        customer_address: addr, order_items: items, order_total: estLine ? inr(t * q) : 'N/A'
      }) }).catch(function () {});
    } catch (_) {}

    if (typeof gtag !== 'undefined') {
      gtag('event', 'quote_request', { event_category: 'lead', event_label: id + (personal.length ? '+personalise' : '') });
      gtag('event', 'conversion', { send_to: 'AW-18461583454/NzXqCMyRq5wdEN7QleNE' });
    }
    document.getElementById('quoteFormWrap').style.display = 'none';
    document.getElementById('quoteSuccess').style.display = 'block';
  });
})();
