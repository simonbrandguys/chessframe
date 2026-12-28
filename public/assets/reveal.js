/* Chessframe: låter innehåll längre ner på sidan tona in när det rullas fram.
   Det som redan syns när sidan laddas rörs inte, och utan skript visas allt som vanligt. */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var sel = '.how h2,.steps li,.showcase .roomfig,.showcase>div,.faq h2,.faq details,.explore h2,.cardlink,.art h2,.art .cta,.figrow figure,.gamegrid>*,.tool,.faqlist details,.fcols>div';
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  var seen = new Map();
  Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    // syskon som kommer in samtidigt får en liten förskjutning efter varandra
    var n = seen.get(el.parentNode) || 0; seen.set(el.parentNode, n + 1);
    el.style.transitionDelay = Math.min(n, 5) * 70 + 'ms';
    el.classList.add('rv'); io.observe(el);
  });
})();
