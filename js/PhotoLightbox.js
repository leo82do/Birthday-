/* Enlarged view: zooms out of the tapped frame; arrows, swipe and Esc. */
window.PhotoLightbox = function (photos) {
  const box = document.getElementById("lightbox");
  box.innerHTML = '<figure><img alt=""></figure><button class="lb close" aria-label="Close">×</button><button class="lb prev" aria-label="Previous photo">‹</button><button class="lb next" aria-label="Next photo">›</button>';
  const fig = box.querySelector("figure"), img = fig.querySelector("img");
  let i = 0, origin = null, startX = null, closing = false;
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(n) {
    i = (n + photos.length) % photos.length;
    img.src = photos[i].src; img.alt = "Photo " + (i + 1);
  }
  function fromOrigin() {
    const a = origin.getBoundingClientRect(), b = fig.getBoundingClientRect();
    return `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})`;
  }
  async function open(n, el) {
    origin = el; closing = false; show(n); box.hidden = false; document.body.classList.add("locked");
    try { await img.decode(); } catch (e) {}
    if (!still()) fig.animate([{ transform: fromOrigin(), opacity: 0.4 }, { transform: "none", opacity: 1 }], { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)" });
    box.classList.add("open"); box.querySelector(".close").focus({ preventScroll: true });
  }
  function close() {
    if (box.hidden || closing) return;
    closing = true; box.classList.remove("open");
    const done = () => { box.hidden = true; closing = false; document.body.classList.remove("locked"); origin.focus({ preventScroll: true }); };
    if (still()) return done();
    origin = document.querySelectorAll(".frame")[i] || origin;
    fig.animate([{ transform: "none", opacity: 1 }, { transform: fromOrigin(), opacity: 0 }], { duration: 340, easing: "ease-in" }).onfinish = done;
  }
  box.querySelector(".close").onclick = close;
  box.querySelector(".prev").onclick = () => show(i - 1);
  box.querySelector(".next").onclick = () => show(i + 1);
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  box.addEventListener("pointerdown", (e) => { startX = e.target.closest("button") ? null : e.clientX; });
  box.addEventListener("pointerup", (e) => { if (startX !== null && Math.abs(e.clientX - startX) > 50) show(i + (e.clientX < startX ? 1 : -1)); startX = null; });
  addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
    if (e.key === "Tab") {
      const f = [...box.querySelectorAll("button")], k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  });
  return { open, close };
};
