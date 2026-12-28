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

/* Utfällbara delar (<details>): höjden glider och innehållet tonar in och ut, i stället för att slå om på en gång. */
(function () {
  'use strict';
  if (!Element.prototype.animate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  Array.prototype.forEach.call(document.querySelectorAll('details:not(.langsel)'), function (d) {
    var sum = d.querySelector('summary'), run = null;
    if (!sum) return;
    function content() { return Array.prototype.filter.call(d.children, function (c) { return c !== sum; }); }
    function done() { d.style.overflow = ''; run = null; }
    sum.addEventListener('click', function (e) {
      e.preventDefault();
      if (run) { run.cancel(); run = null; }
      var opening = !d.open, from = d.offsetHeight, to;
      d.style.overflow = 'hidden';
      if (opening) { d.open = true; to = d.offsetHeight; }
      else { d.open = false; to = d.offsetHeight; d.open = true; }     // mät stängd höjd, men håll innehållet synligt under animeringen
      content().forEach(function (c) {
        c.animate(opening ? [{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 1 }, { opacity: 0 }],
          { duration: opening ? 460 : 220, easing: 'ease', delay: opening ? 90 : 0, fill: 'backwards' });
      });
      run = d.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: opening ? 420 : 320, easing: EASE });
      run.onfinish = function () { if (!opening) d.open = false; done(); };
      run.oncancel = function () { d.style.overflow = ''; };
    });
  });
})();
