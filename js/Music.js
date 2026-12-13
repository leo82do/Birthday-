/* Starts only after a tap. Built-in music box, or your own file from config.js. */
window.Music = function (cfg, button) {
  let ctx, out, audio, timer, on = false, started = false, step = 0, when = 0;
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  /* Happy Birthday (public domain): [midi note, beats] */
  const tune = [[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],[67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],[77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3],[0,2]];
  const bass = { 4: 48, 7: 43, 10: 43, 13: 48, 16: 48, 19: 53, 23: 48, 24: 43 };
  function note(m, t, len, vol) {
    [[1, vol], [2, vol * 0.25], [4, vol * 0.06]].forEach(([mult, v]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = hz(m) * mult;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.9);
      o.connect(g).connect(out); o.start(t); o.stop(t + len + 1);
    });
  }
  function schedule() {
    while (when < ctx.currentTime + 0.6) {
      const [m, beats] = tune[step], len = beats * 0.56;
      if (m) note(m + 12, when, len, 0.16);
      if (bass[step]) note(bass[step] + 12, when, 1.4, 0.07);
      when += len; step = (step + 1) % tune.length;
    }
  }
  function paint() {
    button.setAttribute("aria-pressed", String(on));
    button.setAttribute("aria-label", on ? "Mute music" : "Play music");
    button.textContent = on ? "♫ Music on" : "♪ Music off";
  }
  function play() {
    on = true; started = true; paint();
    if (cfg.musicFile) {
      if (!audio) { audio = new Audio(cfg.musicFile); audio.loop = true; audio.volume = 0.5; }
      audio.play().catch(() => { on = false; paint(); });
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { on = false; return paint(); }
    if (!ctx) { ctx = new AC(); out = ctx.createGain(); out.connect(ctx.destination); }
    ctx.resume(); if (when < ctx.currentTime) when = ctx.currentTime + 0.1;
    clearInterval(timer); schedule(); timer = setInterval(schedule, 200);
  }
  function pause() {
    on = false; paint(); clearInterval(timer);
    if (audio) audio.pause();
    if (ctx) ctx.suspend();
  }
  button.addEventListener("click", () => (on ? pause() : play()));
  document.addEventListener("visibilitychange", () => {
    if (!on) return;
    if (document.hidden) { pause(); on = true; } else play();
  });
  paint();
  return { startOnce() { if (!started) play(); } };
};
