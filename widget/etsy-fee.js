/*! RosyBloom Studio — Etsy fee & profit mini calculator widget loader.
 *  Usage:  <script src="https://rosybloomstudio.com/widget/etsy-fee.js" data-lang="en"></script>
 *  Options: data-country="US|GB|CA_D|CA_I|AU_D|AU_I|..." data-price="34.99" data-qty="1"
 *           data-ship="5" data-cost="9" data-offsite="0|15|12" data-vat="0"
 *  Partner edition (co-branded): add data-partner="YourBrand" data-ref="<Gumroad affiliate id>"
 *  Renders an isolated iframe. All maths runs in the visitor's browser — no data is sent anywhere.
 */
(function () {
  var s = document.currentScript;
  if (!s) {
    var all = document.querySelectorAll('script[src*="etsy-fee.js"]');
    s = all[all.length - 1];
  }
  if (!s || !s.parentNode) return;
  var d = s.dataset || {};
  var base = s.src ? s.src.replace(/etsy-fee\.js(?:[?#].*)?$/, '') : 'https://rosybloomstudio.com/widget/';
  var params = [];
  function add(k, v) { if (v !== undefined && v !== null && v !== '') params.push(k + '=' + encodeURIComponent(v)); }
  add('lang', d.lang || 'en');
  add('theme', d.theme || 'light');
  add('country', d.country);
  add('price', d.price);
  add('qty', d.qty);
  add('ship', d.ship);
  add('cost', d.cost);
  add('offsite', d.offsite);
  add('vat', d.vat);
  add('partner', d.partner);
  add('pname', d.pname);
  add('ref', d.ref);

  var iframe = document.createElement('iframe');
  iframe.src = base + 'etsy-fee/embed.html?' + params.join('&');
  iframe.loading = 'lazy';
  iframe.title = 'Etsy fee & profit calculator (2026) — powered by RosyBloom Studio';
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('scrolling', 'no');
  iframe.style.cssText = 'display:block;width:100%;max-width:100%;border:0;margin:0;padding:0;height:640px;background:transparent;color-scheme:light';
  s.parentNode.insertBefore(iframe, s.nextSibling);

  window.addEventListener('message', function (ev) {
    if (ev.source !== iframe.contentWindow) return;
    if (!ev.data || ev.data.type !== 'rb-widget-height') return;
    var h = parseInt(ev.data.height, 10);
    if (!h) return;
    iframe.style.height = Math.max(200, Math.min(2400, h)) + 'px';
  });
})();
