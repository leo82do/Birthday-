/* Three pages, soft cross-fade, dots and #hash links. */
window.PageNavigation = function (onChange) {
  const names = { welcome: "Welcome", cake: "Cake", memories: "Memories" };
  const nav = document.getElementById("page-nav");
  let current = "welcome", busy = false;
  Object.entries(names).forEach(([id, label]) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.go = id; b.className = "dot"; b.setAttribute("aria-label", label);
    nav.appendChild(b);
  });
  const mark = () => nav.querySelectorAll(".dot").forEach((d) => d.setAttribute("aria-current", String(d.dataset.go === current)));
  function swap(id) {
    document.getElementById(current).hidden = true;
    current = id; const el = document.getElementById(id);
    el.hidden = false; scrollTo(0, 0); mark(); onChange(id);
    if (location.hash.slice(1) !== id) try { history.replaceState(null, "", "#" + id); } catch (e) {}
  }
  function go(id) {
    if (!names[id] || id === current || busy) return;
    const old = document.getElementById(current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return swap(id);
    busy = true; old.classList.add("leaving");
    setTimeout(() => { old.classList.remove("leaving"); swap(id); busy = false; }, 420);
  }
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-go]"); if (t) go(t.dataset.go); });
  addEventListener("hashchange", () => go(location.hash.slice(1)));
  mark(); if (names[location.hash.slice(1)] && location.hash !== "#welcome") swap(location.hash.slice(1));
  return { go };
};
