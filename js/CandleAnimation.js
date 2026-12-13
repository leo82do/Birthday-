/* Candles, flames and smoke (SVG). */
window.CandleAnimation = {
  markup() {
    return [[178, 1], [214, 0], [250, 0], [286, 0], [322, 1]].map(([x, glit], n) => {
      const top = n === 2 ? 48 : n % 2 ? 58 : 52;
      return `<g class="candle" style="--i:${n}">
        <rect x="${x - 4}" y="${top}" width="8" height="90" rx="3" fill="#fffaf5" stroke="#eadbd2" stroke-width=".7"/>
        <rect x="${x - 4}" y="${top + 48}" width="8" height="102" fill="url(#${glit ? "gold" : "blush"})"/>
        <line x1="${x}" y1="${top}" x2="${x}" y2="${top - 6}" stroke="#6b4a43" stroke-width="1.6"/>
        <g transform="translate(${x} ${top - 6})">
          <g class="flame"><circle r="24" cy="-12" fill="url(#halo)"/>
            <path d="M0 2C-9-4-8-13 0-30C8-13 9-4 0 2Z" fill="#ffb43d"/>
            <path d="M0 0C-4-3-4-9 0-17C4-9 4-3 0 0Z" fill="#fff3b0"/></g>
          <path class="smoke" d="M0-6C-10-20 10-30 0-46S8-72-2-90" fill="none" stroke="#a79a9e" stroke-width="3" stroke-linecap="round"/>
        </g></g>`;
    }).join("");
  },
  blow(svg) { svg.classList.add("out"); },
  light(svg) { svg.classList.remove("out"); }
};
