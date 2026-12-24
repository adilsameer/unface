// First visit to the English front page: open it in the visitor's own language if we have it. Picking a language in the menu always wins.
(() => {
  const have = "hi bn mr te ta kn ur es pt fr de it tr ru ar id zh ja ko".split(" "), known = k => k === "en" || have.includes(k);
  let saved; try { saved = localStorage.getItem("unface-language"); } catch {}
  const want = known(saved) ? saved : (navigator.languages ?? [navigator.language]).map(x => x.toLowerCase().split("-")[0]).find(known);
  if (want && want !== "en") location.replace(want + "/" + location.search + location.hash);
})();
