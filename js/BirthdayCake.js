/* Vintage piped buttercream cake. */
window.BirthdayCake = function (cfg, rain) {
  const shell = (x, y, s, fill, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M-14 2C-14-12 6-16 14-4C18 4 8 12-2 10C-10 9-14 8-14 2Z" fill="${fill}"/>
    <path d="M-9 8C-11-3-2-9 8-7M-3 10C-5 0 3-4 12-2" fill="none" stroke="#e98488" stroke-width="1.2" opacity=".6"/></g>`;
  const ring = (y, n, s, fill, sag, rot) => Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1), x = 122 + t * 256;
    return shell(x, y + Math.sin(t * Math.PI) * sag, s, fill, rot);
  }).join("");
  const swag = (x1, x2, y, d, s) => Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    return shell(x1 + (x2 - x1) * t, y + 4 * d * t * (1 - t), s, "#ffbcbc", (t - 0.5) * -70);
  }).join("");
  const rosette = (x, y) => `<g transform="translate(${x} ${y})"><circle r="15" fill="#ffc6c4"/>
    <path d="M0 0c4-3 8 2 4 6s-13 1-11-7S4-13 10-7s6 17-4 20" fill="none" stroke="#e98488" stroke-width="1.6"/></g>`;
  const mount = document.getElementById("cake-mount");
  mount.innerHTML = `<svg id="cake-svg" viewBox="0 0 500 500" role="img" aria-label="A pink birthday cake with five candles">
    <defs>
      <linearGradient id="side" x1="0" x2="1"><stop offset="0" stop-color="#e9878d"/><stop offset=".3" stop-color="#f8a3a6"/><stop offset=".62" stop-color="#fbb0b0"/><stop offset="1" stop-color="#e58189"/></linearGradient>
      <pattern id="gold" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#d99a86"/><circle cx="1.5" cy="1.5" r="1.2" fill="#f6d3a8"/><circle cx="4" cy="4" r=".9" fill="#b97465"/></pattern>
      <pattern id="blush" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#f9c3bd"/><circle cx="2" cy="2" r="1" fill="#fff0e8"/></pattern>
      <radialGradient id="halo"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="250" cy="462" rx="205" ry="30" fill="#f3dcdc"/>
    <ellipse cx="250" cy="455" rx="205" ry="28" fill="#fdf0ee"/>
    <ellipse cx="250" cy="446" rx="152" ry="21" fill="#fffdfb"/>
    <path d="M118 200V428C150 458 350 458 382 428V200Z" fill="url(#side)"/>
    <ellipse cx="250" cy="200" rx="132" ry="26" fill="#fbb4b3"/>
    ${window.CandleAnimation.markup()}
    ${ring(200, 11, 1.15, "#ffdcd3", 22, 12)}
    ${ring(226, 17, 0.72, "#ffbebd", 19, 0)}
    ${swag(124, 250, 268, 36, 0.82)}${swag(250, 376, 268, 36, 0.82)}
    ${swag(124, 250, 296, 56, 0.9)}${swag(250, 376, 296, 56, 0.9)}
    <path d="M124 286Q187 392 250 290Q313 392 376 286" fill="none" stroke="#fff7f0" stroke-width="4" stroke-linecap="round"/>
    ${rosette(126, 274)}${rosette(250, 282)}${rosette(374, 274)}
    ${ring(392, 17, 0.8, "#ffc4c1", 24, -18)}
    ${ring(424, 11, 1.3, "#ffd3ca", 24, -28)}
  </svg>`;

  const svg = mount.firstElementChild, $ = (id) => document.getElementById(id);
  const wish = $("wish"), blow = $("blow"), again = $("relight"), next = $("to-memories"), title = $("cake-title"), sub = $("cake-sub");
  let timer;
  blow.addEventListener("click", () => {
    window.CandleAnimation.blow(svg); blow.hidden = true;
    timer = setTimeout(() => {
      title.textContent = "Happy Birthday, " + cfg.name + "!";
      sub.textContent = "Your wish is on its way.";
      wish.textContent = cfg.wish; wish.classList.add("show");
      again.hidden = next.hidden = false;
      const r = svg.getBoundingClientRect();
      rain.burst(r.left + r.width / 2, r.top + r.height * 0.3);
    }, 700);
  });
  again.addEventListener("click", reset);
  function reset() {
    clearTimeout(timer); window.CandleAnimation.light(svg);
    title.textContent = "Make a wish!"; sub.textContent = "Close your eyes, think of something lovely, then blow.";
    wish.textContent = ""; wish.classList.remove("show");
    blow.hidden = false; again.hidden = next.hidden = true;
  }
  return { reset };
};
