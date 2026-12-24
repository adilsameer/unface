// Language menu, and headlines that fit in every language.
const root = document.documentElement, menu = document.getElementById("lang"), h = document.querySelector(".intro h1"), box = document.querySelector(".intro");
for (const a of menu.querySelectorAll("a")) a.addEventListener("click", () => { try { localStorage.setItem("unface-language", a.dataset.l); } catch {} });
addEventListener("pointerdown", e => { if (!e.target.closest("#lang")) menu.open = false; });
menu.addEventListener("keydown", e => {
  if (e.key === "Escape") { menu.open = false; menu.querySelector("summary").focus(); }
  const all = [...menu.querySelectorAll("a")], at = all.indexOf(document.activeElement), wide = innerWidth > 900 ? 3 : 2, to = { ArrowDown: at + (at < 0 ? 1 : wide), ArrowUp: at - wide, ArrowRight: at + 1, ArrowLeft: at - 1 }[e.key];
  if (menu.open && to !== undefined) { e.preventDefault(); all.at(to % all.length).focus(); }
});
// long words in some languages need a smaller headline
function fit() {
  const phone = innerWidth <= 900, text = document.createRange(); text.selectNodeContents(h); h.style.fontSize = ""; let size = parseFloat(getComputedStyle(h).fontSize);
  const tall = () => text.getBoundingClientRect().height, line = () => tall() / parseFloat(getComputedStyle(h).lineHeight);
  while (size > 26 && (h.scrollWidth > h.clientWidth + size * .15 || line() > 3.15 || (!phone && tall() > box.clientHeight))) h.style.fontSize = (size -= 2) + "px";
}
if (root.lang !== "en") { fit(); document.fonts.ready.then(fit); addEventListener("resize", fit); }
