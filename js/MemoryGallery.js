/* Scrapbook layout with gentle pointer parallax. */
window.MemoryGallery = function (cfg) {
  const album = document.getElementById("album");
  const lightbox = window.PhotoLightbox(cfg.photos);
  cfg.photos.forEach((p, i) => album.appendChild(window.PhotoFrame(p, i, lightbox.open)));
  document.getElementById("closing").textContent = cfg.closing;
  if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    album.addEventListener("pointermove", (e) => {
      const r = album.getBoundingClientRect();
      album.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      album.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  }
  return lightbox;
};
