// Small helpers for the guides: the eyes follow the pointer, and letters can be copied.
{
  const face = document.getElementById("face"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (face && !calm) {
    const pupils = [...face.querySelectorAll(".pupil")];
    const look = (x, y) => { const r = face.getBoundingClientRect(), dx = x - r.left - r.width / 2, dy = y - r.top - r.height * .13, far = Math.max(1, Math.hypot(dx, dy) / 160) * 160; for (const p of pupils) p.style.transform = `translate(${dx / far * 44}px, ${dy / far * 44}px)`; };
    addEventListener("pointermove", e => look(e.clientX, e.clientY), { passive: true });
    addEventListener("touchmove", e => look(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  }
  for (const b of document.querySelectorAll("[data-copy]")) b.addEventListener("click", async () => {
    const box = b.closest(".letter"), words = box.querySelector(".text").textContent, text = b.dataset.copy === "text" ? words : box.querySelector("figcaption").textContent + "\n\n" + words, was = b.textContent;
    try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; }
    catch { const s = getSelection(), r = document.createRange(); r.selectNodeContents(box.querySelector(".text")); s.removeAllRanges(); s.addRange(r); b.textContent = "Selected. Press copy"; }
    setTimeout(() => { b.textContent = was; }, 2400);
  });
  // "Open in Claude" and "Open in ChatGPT": the link holds our ready message, and it's copied too in case the chat opens empty
  for (const a of document.querySelectorAll("[data-ask]")) a.addEventListener("click", () => {
    const box = document.createElement("textarea"); box.value = document.querySelector(`#${a.dataset.ask} .text`).textContent; box.className = "aside"; document.body.append(box); box.select();
    const done = document.execCommand("copy"); box.remove(); a.focus();
    a.closest(".opens").nextElementSibling.textContent = done ? "Message copied. If the chat opens empty, paste it." : "If the chat opens empty, copy the message from this page and paste it.";
  });
}
