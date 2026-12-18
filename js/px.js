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
  // A visitor who came from a paid Meta ad keeps that credit for this visit: their Posh ticket links
  // carry ?t=metaads (the Posh label for Meta ads) in place of the site's own label. Ads 12/18/2026.
  var AD = 'metaads', q = new URLSearchParams(location.search);
  try {
    if (/^(meta|facebook|instagram|fb|ig)$/i.test(q.get('utm_source') || '') || q.has('fbclid')) sessionStorage.setItem('hsb_t', AD);
  } catch (x) {}
  var fromAd = function () { try { return sessionStorage.getItem('hsb_t') === AD; } catch (x) { return false; } };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    if (fromAd() && /(^|\.)posh\.vip$/.test(a.hostname)) { var u = new URL(a.href); u.searchParams.set('t', AD); a.href = u.toString(); }
    var h = a.href, kind = /eventbrite\.com/.test(h) ? 'eventbrite' : /posh\.vip/.test(h) ? 'posh' : /apps\.apple\.com/.test(h) ? 'app' : '';
    if (kind) window.fbq('track', 'Lead', { content_name: kind === 'app' ? 'app' : 'ticket', content_category: kind, source: 'houstonspringbreak2027.com' });
    if (kind === 'eventbrite' || kind === 'posh') window.fbq('track', 'InitiateCheckout', { content_category: kind, source: 'houstonspringbreak2027.com' });
  }, true);
})();
