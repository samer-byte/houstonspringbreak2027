/* Meta pixel for houstonspringbreak2027.com: the shared More Parties DC pixel (same one as the Posh pages).
   PageView on every page; Lead (plus InitiateCheckout for tickets) when a visitor taps through to tickets (Eventbrite or Posh) or the app.
   Staged 12/1/2026 (town hall #19); live only on Juice's yes. Hosts allowed in each page's security policy. */
(function () {
  var ID = '1289038476106844';
  if (!window.fbq) {
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!window._fbq) window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    var s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
  }
  window.fbq('init', ID); window.fbq('track', 'PageView');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.href, kind = /eventbrite\.com/.test(h) ? 'eventbrite' : /posh\.vip/.test(h) ? 'posh' : /apps\.apple\.com/.test(h) ? 'app' : '';
    if (kind) window.fbq('track', 'Lead', { content_name: kind === 'app' ? 'app' : 'ticket', content_category: kind, source: 'houstonspringbreak2027.com' });
    if (kind === 'eventbrite' || kind === 'posh') window.fbq('track', 'InitiateCheckout', { content_category: kind, source: 'houstonspringbreak2027.com' });
  }, true);
})();
