(function () {
  const cfg = window.CONFIG;
  const rain = window.FlowerRain(document.getElementById("flower-rain"));
  window.BirthdayWelcome(cfg);
  const cake = window.BirthdayCake(cfg, rain);
  const lightbox = window.MemoryGallery(cfg);
  const music = window.Music(cfg, document.getElementById("sound"));
  window.PageNavigation((page) => { lightbox.close(); if (page === "welcome") cake.reset(); });
  document.addEventListener("click", (e) => { if (e.target.closest("[data-go]")) music.startOnce(); });
})();
