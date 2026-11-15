/* ChromeWorkx: top colour stripe doubles as a scroll-progress bar.
   Stripe colours are revealed left-to-right as the page scrolls (transform only). */
(function () {
  var bar = document.querySelector('.sa-stripe-top');
  if (!bar) return;
  var cover = document.createElement('i');
  cover.setAttribute('aria-hidden', 'true');
  cover.style.cssText = 'position:absolute;inset:0;background:#0a0a0a;transform-origin:100% 50%;transform:scaleX(1);will-change:transform;pointer-events:none';
  bar.style.height = '5px';
  bar.appendChild(cover);
  var ticking = false;
  function update() {
    var max = document.documentElement.scrollHeight - innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 1;
    cover.style.transform = 'scaleX(' + (1 - p) + ')';
    ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();
