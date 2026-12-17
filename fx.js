// Animated neural-network background + small shared helpers
(function () {
  const c = document.createElement("canvas"); c.id = "fx";
  document.addEventListener("DOMContentLoaded", () => document.body.prepend(c));
  const x = c.getContext("2d"); let W, H, P = [], dpr = Math.min(devicePixelRatio || 1, 2);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size() {
    W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr;
    c.style.width = W + "px"; c.style.height = H + "px"; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, W * H / 16000));
    P = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6, h: Math.random() }));
  }
  addEventListener("resize", size); size();
  function frame() {
    x.clearRect(0, 0, W, H);
    for (const p of P) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
    }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { x.strokeStyle = `rgba(110,160,255,${(1 - d / 130) * .22})`; x.lineWidth = 1; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
    }
    for (const p of P) { x.fillStyle = p.h < .5 ? "rgba(62,242,255,.8)" : "rgba(180,120,255,.8)"; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); }
    if (!reduce) requestAnimationFrame(frame);
  }
  frame();
})();

window.esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

// Typewriter: writes text into el, resolves when done
window.typeOut = function (el, text, cps = 70) {
  el.textContent = ""; let i = 0; const t0 = performance.now();
  return new Promise(res => {
    function step(now) {
      const n = Math.min(text.length, Math.floor((now - t0) / 1000 * cps));
      if (n !== i) { i = n; el.textContent = text.slice(0, i); }
      if (i < text.length) requestAnimationFrame(step); else res();
    }
    requestAnimationFrame(step);
  });
};

window.makeQR = function (el, text) {
  const q = qrcode(0, "M"); q.addData(text); q.make();
  el.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
  const svg = el.querySelector("svg"); svg.style.width = "100%"; svg.style.height = "100%";
  svg.querySelectorAll("rect").forEach(r => r.setAttribute("fill", "#ffffff"));
  svg.querySelectorAll("path").forEach(p => p.setAttribute("fill", "#05070f"));
};

// Confetti burst
window.confetti = function (n = 160) {
  const cv = document.createElement("canvas"); cv.style.cssText = "position:fixed;inset:0;z-index:50;pointer-events:none";
  document.body.append(cv); const g = cv.getContext("2d"); cv.width = innerWidth; cv.height = innerHeight;
  const cols = ["#3ef2ff", "#8b5cff", "#ff3ec8", "#3dffa8", "#ffffff"];
  const ps = Array.from({ length: n }, () => ({ x: innerWidth / 2, y: innerHeight / 2.4, vx: (Math.random() - .5) * 18, vy: Math.random() * -16 - 4, s: Math.random() * 7 + 3, c: cols[Math.random() * 5 | 0], a: Math.random() * 6 }));
  let t = 0;
  (function f() {
    g.clearRect(0, 0, cv.width, cv.height); t++;
    for (const p of ps) { p.vy += .45; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.a += .2; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); }
    if (t < 220) requestAnimationFrame(f); else cv.remove();
  })();
};
