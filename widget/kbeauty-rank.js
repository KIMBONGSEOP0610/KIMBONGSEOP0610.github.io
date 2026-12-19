/*! RosyBloom Studio — K-Beauty Top 10 ranking widget loader.
 *  Usage:  <script src="https://rosybloomstudio.com/widget/kbeauty-rank.js"
 *               data-chart="bestseller" data-category="all" data-limit="10" data-lang="en"></script>
 *  Renders an isolated iframe (no CSS leaks, no cookies, no tracking).
 */
(function () {
  var s = document.currentScript;
  if (!s) {
    var all = document.querySelectorAll('script[src*="kbeauty-rank.js"]');
    s = all[all.length - 1];
  }
  if (!s || !s.parentNode) return;
  var d = s.dataset || {};
  var base = s.src ? s.src.replace(/kbeauty-rank\.js(?:[?#].*)?$/, '') : 'https://rosybloomstudio.com/widget/';
  var params = [];
  function add(k, v) { if (v !== undefined && v !== null && v !== '') params.push(k + '=' + encodeURIComponent(v)); }
  add('lang', d.lang || 'en');
  add('chart', d.chart || 'bestseller');
  add('cat', d.category || d.cat || 'all');
  add('limit', d.limit || '10');
  add('theme', d.theme || 'light');

  var iframe = document.createElement('iframe');
  iframe.src = base + 'kbeauty-rank/embed.html?' + params.join('&');
  iframe.loading = 'lazy';
  iframe.title = 'K-Beauty Top 10 ranking (Hwahae daily) — powered by RosyBloom Studio';
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('scrolling', 'no');
  iframe.style.cssText = 'display:block;width:100%;max-width:100%;border:0;margin:0;padding:0;height:520px;background:transparent;color-scheme:light';
  s.parentNode.insertBefore(iframe, s.nextSibling);

  window.addEventListener('message', function (ev) {
    if (ev.source !== iframe.contentWindow) return;
    if (!ev.data || ev.data.type !== 'rb-widget-height') return;
    var h = parseInt(ev.data.height, 10);
    if (!h) return;
    iframe.style.height = Math.max(160, Math.min(2400, h)) + 'px';
  });
})();
