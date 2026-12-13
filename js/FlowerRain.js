/* Falling rose petals on one canvas, plus celebration bursts. */
window.FlowerRain = function (canvas) {
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const colors = [["#ffd9df", "#ee9aab"], ["#fbc3cf", "#d85f7c"], ["#ffe9e4", "#f4b6b0"], ["#e98a9d", "#b8324f"]];
  const sprites = colors.map(([a, b]) => {
    const c = document.createElement("canvas"); c.width = c.height = 48;
    const g = c.getContext("2d"), f = g.createLinearGradient(10, 4, 36, 44);
    f.addColorStop(0, a); f.addColorStop(1, b); g.fillStyle = f;
    g.beginPath(); g.moveTo(24, 45);
    g.bezierCurveTo(2, 32, 4, 6, 18, 5); g.quadraticCurveTo(24, 11, 30, 5);
    g.bezierCurveTo(44, 6, 46, 32, 24, 45); g.fill();
    return c;
  });
  let w, h, petals = [], bits = [], raf = 0, last = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const make = (y) => ({ x: rnd(0, w), y: y ?? rnd(-h, 0), s: rnd(10, 24), vy: rnd(28, 62), a: rnd(0, 6.3), va: rnd(-1.2, 1.2), sway: rnd(12, 40), i: (Math.random() * 4) | 0, o: rnd(0.55, 0.9) });
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    petals = still ? [] : Array.from({ length: Math.round(Math.min(34, 10 + w / 50)) }, () => make(rnd(-h, h)));
  }
  function draw(p, x, flip) {
    ctx.save(); ctx.globalAlpha = p.o; ctx.translate(x, p.y); ctx.rotate(p.a); ctx.scale(1, flip);
    if (p.spark) {
      ctx.fillStyle = "#d9ad55"; ctx.beginPath();
      for (let k = 0; k < 8; k++) { const r = k % 2 ? p.s * 0.12 : p.s * 0.5; ctx.lineTo(Math.cos(k * Math.PI / 4) * r, Math.sin(k * Math.PI / 4) * r); }
      ctx.fill();
    } else ctx.drawImage(sprites[p.i], -p.s / 2, -p.s / 2, p.s, p.s);
    ctx.restore();
  }
  function frame(t) {
    const dt = Math.min((t - last) / 1000 || 0, 0.05); last = t;
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      p.y += p.vy * dt; p.a += p.va * dt;
      if (p.y > h + 30) Object.assign(p, make(-30));
      draw(p, p.x + Math.sin(p.y / 70 + p.i) * p.sway, 0.55 + 0.45 * Math.abs(Math.cos(p.a * 1.3)));
    }
    bits = bits.filter((p) => p.life > 0);
    for (const p of bits) {
      p.life -= dt; p.vy += 260 * dt; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt * 3; p.o = Math.max(0, Math.min(1, p.life));
      draw(p, p.x, 1);
    }
    raf = requestAnimationFrame(frame);
  }
  addEventListener("resize", size);
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(raf); if (!document.hidden && !still) { last = performance.now(); raf = requestAnimationFrame(frame); }
  });
  size(); if (!still) raf = requestAnimationFrame(frame);
  return {
    burst(x, y, n = 90) {
      if (still) return;
      for (let k = 0; k < n; k++) {
        const a = rnd(0, 6.283), v = rnd(90, 430);
        bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 180, a: rnd(0, 6), va: rnd(-2, 2), s: rnd(9, 22), i: k % 4, spark: k % 3 === 0, life: rnd(1.4, 2.8), o: 1 });
      }
    }
  };
};
