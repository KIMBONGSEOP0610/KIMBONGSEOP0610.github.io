/*! RosyBloom Studio — US Import Duty & Landed Cost (customs-broker edition) widget loader.
 *  Usage:  <script src="https://rosybloomstudio.com/widget/us-tariff-broker.js"></script>
 *  Options: data-partner="Firm Name" data-pname="Firm Name" data-logo="https://…/logo.png"
 *           data-ref="<Gumroad affiliate id>"  data-hts="3304.99.50" data-rate="0"
 *           data-value="5000" data-qty="1000" data-mode="air|ocean" data-entry="auto|formal|informal"
 *           data-origin="KR|OTHER" data-cat232="auto15|…" data-korus="1" data-preset="cosmetics"
 *           data-freight="0" data-broker="0" data-custom232="0"
 *  Renders an isolated iframe. All maths runs in the visitor's browser — no data is sent anywhere.
 */
(function () {
  var s = document.currentScript;
  if (!s) {
    var all = document.querySelectorAll('script[src*="us-tariff-broker.js"],script[src*="us-duty.js"]');
    s = all[all.length - 1];
  }
  if (!s || !s.parentNode) return;
  var d = s.dataset || {};
  var base = s.src ? s.src.replace(/us-(?:tariff-broker|duty)\.js(?:[?#].*)?$/, '') : 'https://rosybloomstudio.com/widget/';
  var params = [];
  function add(k, v) { if (v !== undefined && v !== null && v !== '') params.push(k + '=' + encodeURIComponent(v)); }
  add('hts', d.hts);
  add('rate', d.rate);
  add('value', d.value);
  add('qty', d.qty);
  add('mode', d.mode);
  add('entry', d.entry);
  add('origin', d.origin);
  add('cat232', d.cat232);
  add('preset', d.preset);
  add('korus', d.korus);
  add('custom232', d.custom232);
  add('freight', d.freight);
  add('broker', d.broker);
  add('partner', d.partner);
  add('pname', d.pname);
  add('logo', d.logo);
  add('ref', d.ref);

  var iframe = document.createElement('iframe');
  iframe.src = base + 'us-tariff-broker/embed.html' + (params.length ? '?' + params.join('&') : '');
  iframe.loading = 'lazy';
  iframe.title = 'US import duty & landed cost calculator (2026) — powered by RosyBloom Studio';
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('scrolling', 'no');
  iframe.style.cssText = 'display:block;width:100%;max-width:100%;border:0;margin:0;padding:0;height:980px;background:transparent;color-scheme:light';
  s.parentNode.insertBefore(iframe, s.nextSibling);

  window.addEventListener('message', function (ev) {
    if (ev.source !== iframe.contentWindow) return;
    if (!ev.data || ev.data.type !== 'rb-widget-height') return;
    var h = parseInt(ev.data.height, 10);
    if (!h) return;
    iframe.style.height = Math.max(240, Math.min(2600, h)) + 'px';
  });
})();
