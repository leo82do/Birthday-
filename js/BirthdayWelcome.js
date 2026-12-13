/* Eight ASCII roses, drawn character by character. */
window.BirthdayWelcome = function (cfg) {
  const COLS = 46, ROWS = 30, CW = 8, CH = 12.4;
  function seeded(s) { return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

  function rose(seed, tones) {
    const rand = seeded(seed * 7919 + 13);
    const c = document.createElement("canvas"); c.width = COLS * CW * 1.5; c.height = ROWS * CH * 1.5;
    const g = c.getContext("2d"); g.scale(1.5, 1.5);
    g.font = "bold 12px ui-monospace, Menlo, Consolas, monospace"; g.textAlign = "center"; g.textBaseline = "middle";
    const cx = COLS * CW / 2, cy = ROWS * CH / 2, R = Math.min(cx, cy) * 0.82;
    const put = (i, j, ch, col) => { g.fillStyle = col; g.fillText(ch, i * CW + CW / 2, j * CH + CH / 2); };
    const leaves = [0, 1, 2].map((k) => ({ a: rand() + k * 2.2, len: R * (0.6 + rand() * 0.18) }));
    const spin = rand() * 6.28;
    /* petals listed back to front: [count, distance, depth, width, turn] */
    const petals = [];
    [[5, 0.52, 0.48, 0.64, 0], [5, 0.37, 0.36, 0.48, 0.63], [4, 0.23, 0.28, 0.36, 0.2], [3, 0.12, 0.2, 0.25, 1.1]].forEach(([n, d, h, w, turn], ring) => {
      for (let k = 0; k < n; k++) petals.push({ a: spin + turn + (k * 6.283) / n + (rand() - 0.5) * 0.25, d: d * R, h: h * R, w: w * R, ring, wave: rand() * 6 });
    });
    const line = (a) => { const t = ((a % Math.PI) + Math.PI) % Math.PI; return t < 0.39 || t > 2.75 ? "-" : t < 1.18 ? "\\" : t < 1.96 ? "|" : "/"; };
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      const x = i * CW + CW / 2 - cx, y = j * CH + CH / 2 - cy;
      const core = Math.hypot(x, y) / (R * 0.2);
      if (core < 1) {
        const s = (((core * 2.2 - Math.atan2(y, x) / 6.283 - spin) % 1) + 1) % 1;
        put(i, j, s < 0.5 ? "@" : ".", tones[0]);
        continue;
      }
      let done = false;
      for (let n = petals.length - 1; n >= 0 && !done; n--) {
        const p = petals[n];
        const dx = x - Math.cos(p.a) * p.d, dy = y - Math.sin(p.a) * p.d;
        const u = (dx * Math.cos(p.a) + dy * Math.sin(p.a)) / p.h, v = (-dx * Math.sin(p.a) + dy * Math.cos(p.a)) / p.w;
        const q = Math.hypot(u, v) * (1 - 0.05 * Math.sin(v * 7 + p.wave));
        if (q >= 1) continue;
        done = true;
        const rim = (1 - q) * Math.min(p.h, p.w);
        const tangent = Math.atan2(v / p.w, u / p.h) + p.a + Math.PI / 2;
        if (rim < 8 && u > -0.35) put(i, j, line(tangent), tones[0]);
        else if (rim < 17 && u > -0.2) put(i, j, p.ring > 1 ? "%" : ":", tones[1]);
        else if (u < -0.45) put(i, j, p.ring > 0 ? "%" : "=", tones[1]);
        else put(i, j, (i + j) % 2 ? "." : "'", tones[2]);
      }
      if (done) continue;
      for (const l of leaves) {
        const u = (x * Math.cos(l.a) + y * Math.sin(l.a) - R * 0.9) / l.len, v = (-x * Math.sin(l.a) + y * Math.cos(l.a)) / (l.len * 0.52);
        const lim = 0.95 * (1 - u * u);
        if (u > -0.9 && u < 1 && Math.abs(v) < lim) {
          const mid = Math.abs(v) < 0.09;
          put(i, j, mid ? line(l.a) : lim - Math.abs(v) < 0.18 ? "*" : v > 0 ? "/" : "\\", mid ? "#4f6b4b" : "#83a07e");
          break;
        }
      }
    }
    return c;
  }

  document.getElementById("her-name").textContent = cfg.name;
  document.getElementById("date-line").textContent = cfg.date;
  document.getElementById("welcome-text").textContent = cfg.welcome;
  const tones = [["#9d1f42", "#c84465", "#e58c9e"], ["#b83a5c", "#da6b85", "#eda6b3"], ["#c2566a", "#df8591", "#f0b4b6"]];
  const box = document.getElementById("roses");
  for (let n = 0; n < 8; n++) {
    const c = rose(n + 1, tones[[0, 2, 1, 0, 1, 0, 0, 2][n]]);
    c.className = "rose r" + (n + 1); c.style.setProperty("--d", (n * 0.13).toFixed(2) + "s");
    box.appendChild(c);
  }
};
