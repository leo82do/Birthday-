/* One taped instant-photo frame. */
window.PhotoFrame = function (photo, index, open) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "frame f" + ((index % 9) + 1);
  b.setAttribute("aria-label", "Open photo " + (index + 1));
  b.innerHTML = '<span class="tape" aria-hidden="true"></span><img alt="">';
  b.querySelector("img").src = photo.src;
  b.querySelector("img").style.objectPosition = photo.focus || "center";
  b.addEventListener("click", () => open(index, b));
  return b;
};
