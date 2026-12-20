/*! RosyBloom Studio — 1688 landed cost mini calculator widget loader.
 *  Usage:  <script src="https://rosybloomstudio.com/widget/1688-landed-cost.js"
 *               data-lang="en" data-price="58" data-fx="190"></script>
 *  Partner edition (co-branded): add data-partner="YourBrand" data-ref="<Gumroad affiliate id>"
 *  Renders an isolated iframe. All maths runs in the visitor's browser — no data is sent anywhere.
 */
(function () {
  var s = document.currentScript;
  if (!s) {
    var all = document.querySelectorAll('script[src*="1688-landed-cost.js"]');
    s = all[all.length - 1];
  }
  if (!s || !s.parentNode) return;
  var d = s.dataset || {};
  var base = s.src ? s.src.replace(/1688-landed-cost\.js(?:[?#].*)?$/, '') : 'https://rosybloomstudio.com/widget/';
  var params = [];
  function add(k, v) { if (v !== undefined && v !== null && v !== '') params.push(k + '=' + encodeURIComponent(v)); }
  add('lang', d.lang || 'en');
  add('theme', d.theme || 'light');
  add('price', d.price);
  add('qty', d.qty);
  add('ship', d.ship);
  add('duty', d.duty);
  add('vat', d.vat);
  add('fx', d.fx);
  add('fee', d.fee);
  add('target', d.target);
  add('partner', d.partner);
  add('pname', d.pname);
  add('ref', d.ref);

  var iframe = document.createElement('iframe');
  iframe.src = base + '1688-landed-cost/embed.html?' + params.join('&');
  iframe.loading = 'lazy';
  iframe.title = '1688 landed cost calculator (CNY to KRW) — powered by RosyBloom Studio';
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('scrolling', 'no');
  iframe.style.cssText = 'display:block;width:100%;max-width:100%;border:0;margin:0;padding:0;height:600px;background:transparent;color-scheme:light';
  s.parentNode.insertBefore(iframe, s.nextSibling);

  window.addEventListener('message', function (ev) {
    if (ev.source !== iframe.contentWindow) return;
    if (!ev.data || ev.data.type !== 'rb-widget-height') return;
    var h = parseInt(ev.data.height, 10);
    if (!h) return;
    iframe.style.height = Math.max(200, Math.min(2400, h)) + 'px';
  });
})();
