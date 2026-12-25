// Real screenshots in place of the illustrated mock-ups.
//
// Every picture on the page is painted by drawMock(ctx, id, x, y, w, h, t,
// color, loop) from mocks.js. This file wraps it: when a project has real
// screenshots (shots/<name>-1.png ...), the screenshot is painted into the
// same box instead. Projects without screenshots keep their illustration.
// Screens show each product running with sample data.
(function () {
  // project id -> [file prefix, number of screens]
  const SHOTS = {
    p13: ['halo', 3], athena: ['halo', 3],
    p24: ['inkwell', 3],
    p01: ['audit-studio', 3],
    p02: ['signal', 3],
    p03: ['lens', 3],
    p04: ['signal-mirror', 3],
    p05: ['pulse', 2],
    p07: ['unified-timeline', 2],
    p09: ['qc-hub', 3],
    p10: ['clockwork', 3],
    p14: ['deal-assist', 2],
    p15: ['async-planner', 3],
    p17: ['transcript-search', 2],
    p18: ['review-radar', 3],
    p19: ['leadership-board', 3],
    p20: ['shiftboard', 3],
    p21: ['skill-check', 3],
    p23: ['platform-case', 3],
  };
  // Easy Remote is a phone app: three portrait screens side by side.
  const PHONES = { p25: ['easy-remote-pc', 'easy-remote-tv', 'easy-remote-ac'] };

  // Resolve pictures next to this file, so the pages in reel/ can use it too.
  const BASE = new URL('shots/', document.currentScript.src).href;

  const cache = {};
  function img(name) {
    if (!cache[name]) { const i = new Image(); i.src = BASE + name + '.png'; cache[name] = i; }
    return cache[name];
  }
  // Start loading everything now so pictures are ready by the time they show.
  Object.values(SHOTS).forEach(([n, c]) => { for (let k = 1; k <= c; k++) img(n + '-' + k); });
  Object.values(PHONES).forEach((list) => list.forEach(img));

  const ready = (i) => i.complete && i.naturalWidth > 0;
  const SNAP = [0.6, 1.7, 3.4]; // the modal's still views; mapped to screens 2, 3, 1

  function clipBox(ctx, x, y, w, h) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, Math.max(4, Math.min(w, h) * 0.03));
    ctx.clip();
  }

  const original = window.drawMock;
  window.drawMock = function (ctx, id, X, Y, W, H, t, color, loop) {
    // Same fitting as the mock-ups: a 560x360 box centred in the space given.
    const s = Math.min(W / 560, H / 360), w = 560 * s, h = 360 * s;
    const x = X + (W - w) / 2, y = Y + (H - h) / 2;

    if (PHONES[id]) {
      const list = PHONES[id].map(img);
      if (!list.every(ready)) return;
      ctx.save();
      clipBox(ctx, x, y, w, h);
      ctx.fillStyle = '#EEF0F3';
      ctx.fillRect(x, y, w, h);
      const ph = h * 0.86, pw = ph / 2, gap = w * 0.04;
      const total = pw * 3 + gap * 2;
      list.forEach((im, k) => {
        const px = x + (w - total) / 2 + k * (pw + gap), py = y + (h - ph) / 2;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = h * 0.05; ctx.shadowOffsetY = h * 0.02;
        ctx.beginPath(); ctx.roundRect(px, py, pw, ph, pw * 0.08); ctx.fillStyle = '#111'; ctx.fill();
        ctx.restore();
        ctx.save();
        ctx.beginPath(); ctx.roundRect(px, py, pw, ph, pw * 0.08); ctx.clip();
        ctx.drawImage(im, px, py, pw, ph);
        ctx.restore();
      });
      ctx.restore();
      return;
    }

    const entry = SHOTS[id];
    if (!entry) return original(ctx, id, X, Y, W, H, t, color, loop);
    const [name, count] = entry;
    const view = loop ? 0 : (SNAP.indexOf(t) + 1) % count;
    const im = img(name + '-' + (Math.max(0, view) + 1));
    if (!ready(im)) return original(ctx, id, X, Y, W, H, t, color, loop);

    // Cover the box from the top-left corner, where the app's header and
    // navigation are.
    const k = Math.max(w / im.naturalWidth, h / im.naturalHeight);
    ctx.save();
    clipBox(ctx, x, y, w, h);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(im, 0, 0, w / k, h / k, x, y, w, h);
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, Math.max(4, Math.min(w, h) * 0.03)); ctx.stroke();
    ctx.restore();
  };
})();
