// Asha Books Wholesale — ready-made Bible sets (bible-colleges.html, churches.html)
// Prices come live from products.js (generated from Mrp.xlsx), so sets stay in sync with the catalogue.
// Each page defines window.SETS = { id: { name, unit, items: [{ isbn, qty }] } } before loading this file.
(function () {
  var MIN_ORDER = 15000;
  var SETS = window.SETS || {};
  var CATALOGUE = (typeof PRODUCTS !== 'undefined') ? PRODUCTS : [];

  function inr(n) { return '₹' + Math.round(n).toLocaleString('en-IN'); }

  // If an ISBN appears more than once in the sheet, use the higher price so we never under-quote.
  function priceOf(isbn) {
    var best = null;
    CATALOGUE.forEach(function (p) {
      if (p.isbn === isbn && p.discounted > 0 && (best === null || p.discounted > best)) best = p.discounted;
    });
    return best;
  }

  function setTotal(id) {
    var s = SETS[id];
    if (!s) return null;
    var total = 0;
    for (var i = 0; i < s.items.length; i++) {
      var p = priceOf(s.items[i].isbn);
      if (p === null) return null;
      total += p * (s.items[i].qty || 1);
    }
    return total;
  }

  // Single-title prices
  document.querySelectorAll('[data-isbn-price]').forEach(function (el) {
    var p = priceOf(el.getAttribute('data-isbn-price'));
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
    el.textContent = n + ' ' + (n === 1 ? SETS[id].unit : SETS[id].units) + ' reach the ₹15,000 wholesale minimum';
  });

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
    var items = LABEL + ': ' + setLine + estLine + (notes ? ' — ' + notes : '');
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
      gtag('event', 'quote_request', { event_category: 'lead', event_label: id });
      gtag('event', 'conversion', { send_to: 'AW-18461583454/NzXqCMyRq5wdEN7QleNE' });
    }
    document.getElementById('quoteFormWrap').style.display = 'none';
    document.getElementById('quoteSuccess').style.display = 'block';
  });
})();
