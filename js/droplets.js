/* ChromeWorkx: water-droplet intro. Canvas overlay, ~3.2s, once per session.
   Skipped for reduced-motion users. pointer-events none, removes itself when done. */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try { if (sessionStorage.getItem('cw-drops')) return; sessionStorage.setItem('cw-drops', '1'); } catch (e) {}
  var c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:9999;pointer-events:none';
  var ctx = c.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); document.body.appendChild(c);
  var N = W < 600 ? 22 : 40, drops = [], t0 = performance.now(), DUR = 4200;
  for (var i = 0; i < N; i++) drops.push({
    x: Math.random() * W, y: Math.random() * H * 0.6 - 40,
    r: 9 + Math.random() * 16, v: 0, g: 0.05 + Math.random() * 0.12,
    delay: Math.random() * 1200, a: 0, trail: []
  });
  function draw(now) {
    var el = now - t0;
    ctx.clearRect(0, 0, W, H);
    var fade = el > DUR - 900 ? Math.max(0, (DUR - el) / 900) : 1;
    drops.forEach(function (d) {
      if (el < d.delay) return;
      d.a = Math.min(1, d.a + 0.06);
      d.v += d.g * (el - d.delay > 500 ? 1 : 0.15);
      d.y += d.v;
      d.trail.push([d.x, d.y]); if (d.trail.length > 22) d.trail.shift();
      ctx.globalAlpha = d.a * fade * 0.5;
      ctx.strokeStyle = 'rgba(160,210,255,.55)'; ctx.lineWidth = d.r * 0.6; ctx.lineCap = 'round';
      ctx.beginPath();
      d.trail.forEach(function (p, k) { k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
      ctx.stroke();
      ctx.globalAlpha = d.a * fade;
      var g = ctx.createRadialGradient(d.x - d.r * .3, d.y - d.r * .35, d.r * .1, d.x, d.y, d.r);
      g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.35, 'rgba(170,215,255,.55)'); g.addColorStop(1, 'rgba(90,150,220,.25)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(d.x, d.y, d.r * .8, d.r * 1.15, 0, 0, 6.2832); ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (el < DUR) requestAnimationFrame(draw); else c.remove();
  }
  requestAnimationFrame(draw);
})();
