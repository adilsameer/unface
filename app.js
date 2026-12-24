import { createScene } from "./scene.js";
import { LAWS, remind as second, PLACES, POSTED, REASONS, URGENT, WHO, addresses, lawsFor, longDate, readLink, urgentFor, write } from "./rules.js";

const $ = id => document.getElementById(id), root = document.documentElement;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k != null)); return e; };
const out = (text, href) => el("a", { href, target: "_blank", rel: "noopener noreferrer", textContent: text });
// Each language page carries its own words (see the "words" block in its HTML). English is the fallback. The letter itself stays in English.
const words = JSON.parse($("words")?.textContent || "{}"), t = (s, v = {}) => (words[s] ?? s).replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m), english = root.lang === "en";
const localDate = d => english ? longDate(d) : d.toLocaleDateString(root.lang, { day: "numeric", month: "long", year: "numeric" });
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// If the anonymous counter is on (count.js), say that a letter was finished. Never which site, why, or who. Never for intimate images or children.
const told = new Set(), tell = what => { if (told.has(what) || urgentFor(answers()) || ["minor", "child"].includes($("who").value) || reasons().includes("child")) return; told.add(what); window.count?.(what); };

/* ---------- The form ---------- */

const form = $("form"), steps = [...form.querySelectorAll("[data-step]")];
let step = 1, sent = false, scene = null, linkCount = 0, letter = null, edited = false;

for (const [id, label] of Object.entries(REASONS)) $("reasons").append(el("label", { className: "chip" }, el("input", { type: "checkbox", value: id, id: "reason-" + id }), el("span", { textContent: t(label) })));
for (const [id, label] of Object.entries(WHO)) $("who").add(new Option(t(label), id));
for (const [id, label] of Object.entries(POSTED)) $("posted").add(new Option(t(label), id));
$("based").add(new Option(t("I'm not sure"), "unsure"));
for (const [id, label] of Object.entries(PLACES)) { $("home").add(new Option(t(label), id)); $("based").add(new Option(t(label), id)); }

function addLink() {
  const n = ++linkCount, id = "link-" + n, first = n === 1;
  const input = el("input", { id, type: "url", inputMode: "url", autocomplete: "off", spellcheck: false, placeholder: "https://example.com/page" });
  input.setAttribute("autocapitalize", "off"); input.setAttribute("aria-label", t(first ? "Where is the photo?" : "Add another photo on the same site"));
  const row = el("div", { className: "linkrow" }, input);
  if (!first) row.append(el("button", { type: "button", className: "link", textContent: t("Remove"), onclick: () => { row.remove(); showSite(); } }));
  input.oninput = () => { input.removeAttribute("aria-invalid"); say(""); showSite(); };
  $("links").append(row); if (!first) input.focus();
  $("addLink").hidden = $("links").children.length >= 5;
}
$("addLink").onclick = addLink;
const linkInputs = () => [...$("links").querySelectorAll("input")];
const site = () => { const r = readLink(linkInputs()[0]?.value); return r.error ? null : r; };

function showSite() {
  const s = site(), box = $("site"); box.replaceChildren(); $("addLink").hidden = linkInputs().length >= 5;
  if (!s) return;
  box.append(el("b", { textContent: s.platform ? t(s.platform.name) : s.domain }));
  if (s.platform) {
    box.append(el("p", { textContent: t(s.platform.note) }));
    if (s.platform.link) box.append(Object.assign(out(t("Open the official page"), s.platform.link), { className: "button small" }));
    box.append(el("p", { className: "note", textContent: t("You can still write a letter here and paste it into their form.") }));
  } else if (s.hosted) box.append(el("p", { textContent: t("This page is hosted by {site}, so we can't guess the owner's email. Look for a contact page on the site.", { site: s.hosted }) }));
  else box.append(el("p", { textContent: t("We'll suggest addresses for this site in the last step.") }));
  if (!$("based").dataset.touched) $("based").value = s.place || "unsure";
  $("basedHelp").textContent = s.place ? t("The address ends in {ending}, so it may be based there. Check the site's contact or legal page.", { ending: s.ending }) : t("Often shown on the contact, imprint or privacy page. It can bring in a stronger law.");
}
$("based").onchange = () => { $("based").dataset.touched = 1; };

const reasons = () => [...$("reasons").querySelectorAll("input:checked")].map(i => i.value);
const answers = () => ({
  who: $("who").value, person: $("person").value, reasons: reasons(), owns: $("owns").checked, about: $("about").value, home: $("home").value, site: $("based").value,
  own: ownPage(), name: $("name").value, email: $("email").value, domain: site()?.domain || "", attach: letter?.attach || false,
  links: linkInputs().map(i => readLink(i.value)).filter(r => !r.error).map(r => r.url),
});

// Only ask who put the photo up when the answer changes the letter. On social media and hosted blogs, it's always a user.
const usersPost = () => { const s = site(); return !!(s?.platform || s?.hosted); };
const ownPage = () => usersPost() ? false : $("postedBox").hidden ? undefined : { self: true, user: false }[$("posted").value] ?? "unsure";
function showPosted() { $("postedBox").hidden = usersPost() || !lawsFor({ home: $("home").value, site: $("based").value, reasons: reasons() }).some(l => l.id === "india" || l.id === "tida"); }
form.addEventListener("change", showPosted);

function showUrgent() {
  const a = answers(), kind = urgentFor(a), box = $("urgent"); box.replaceChildren();
  $("ownsBox").hidden = !a.reasons.includes("mine"); if ($("ownsBox").hidden) $("owns").checked = false;
  if (!kind) return;
  requestAnimationFrame(() => box.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" }));
  const u = URGENT[kind];
  box.append(el("h3", { textContent: t(u.title) }), el("p", { textContent: t(u.text) }), el("ul", {}, ...u.links.map(([name, href, note]) => el("li", {}, out(name, href), el("span", { textContent: t(note) })))), el("p", { textContent: t(u.after) }));
}
$("reasons").onchange = () => { say(""); showUrgent(); };
$("who").onchange = () => {
  const w = $("who").value; $("personBox").hidden = w !== "other";
  $("homeLabel").textContent = t(w === "child" ? "Where does your child live?" : w === "other" ? "Where do they live?" : "Where do you live?");
  $("trueText").textContent = t(w === "child" ? "Everything here is true, and I'm this child's parent or guardian." : w === "other" ? "Everything here is true, and they've asked me to send this." : "Everything here is true, and I'm the person in the photo.");
  $("true").checked = false; showUrgent();
};

const say = text => { $("error").textContent = text; };
const fail = (input, text) => { say(t(text)); if (input) { input.setAttribute("aria-invalid", "true"); input.focus(); } return false; };
form.addEventListener("input", e => e.target.removeAttribute("aria-invalid"));

function valid() {
  say("");
  if (step === 1) {
    let domain;
    for (const input of linkInputs()) {
      const r = readLink(input.value); if (r.error) return fail(input, r.error);
      if (domain && r.domain !== domain) return fail(input, t("That's on a different site. Finish the request for {site} first, then write another.", { site: domain }));
      domain = r.domain;
    }
  }
  if (step === 2 && !reasons().length) return fail(null, "Pick at least one reason.");
  if (step === 2 && urgentFor(answers()) === "minor") return fail(null, "Use the links above for this image instead of an email.");
  if (step === 3) {
    if ($("who").value === "other" && !$("person").value.trim()) return fail($("person"), "Add the name of the person you're helping.");
    if (!$("home").value) return fail($("home"), "Choose a place. It decides which law the letter uses.");
    if (!$("name").value.trim()) return fail($("name"), "Add your name. The letter needs to be signed.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($("email").value.trim())) return fail($("email"), "Add an email address they can reply to, like name@example.com.");
    if (urgentFor(answers()) === "minor") { go(2); showUrgent(); return fail(null, "Use the links above for this image instead of an email."); }
    if (!$("true").checked) return fail($("true"), "Tick the box to confirm this is true.");
  }
  return true;
}

function go(to) {
  const from = form.offsetHeight; steps.forEach(s => { s.hidden = +s.dataset.step !== to; });
  step = to; showPosted(); $("back").hidden = to === 1; $("next").hidden = to === 4; $("next").textContent = t(to === 3 ? "Write my letter" : "Next"); say("");
  $("progress").setAttribute("aria-label", t("Step {n} of 4", { n: to })); [...$("progress").children].forEach((bar, i) => bar.classList.toggle("on", i < to));
  if (to === 4) { showLetter(); tell("letter-finished"); }
  const after = form.offsetHeight;
  if (!calm) form.animate([{ height: from + "px", overflow: "clip" }, { height: after + "px", overflow: "clip" }], { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" });
  const top = form.getBoundingClientRect().top; if (top < 88 || top > innerHeight * .6) form.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  steps[to - 1].querySelector("legend").focus({ preventScroll: true });
  sent = false; place();
}
form.onsubmit = e => { e.preventDefault(); if (step < 4 && valid()) go(step + 1); };
$("back").onclick = () => go(step - 1);

/* ---------- The finished letter ---------- */

function showLetter() {
  const a = answers(), s = site(), box = $("result"), old = letter; letter = { attach: old?.attach || false, ref: old?.ref || reference(), hello: old?.hello ?? !!$("words")?.dataset.hello }; a.attach = letter.attach; a.ref = letter.ref;
  const made = write(a), options = addresses(s, a); edited = false;
  // On a language page, a short note in that language can go above the English letter.
  const hello = () => english || !letter.hello ? "" : t("Hello. This is a request to remove a photo from your website. The details and the law are below, in English. Please reply by {date}.", { date: localDate(made.deadline) }) + "\n\n";
  const chosen = new Set(options.filter(o => /^(grievance|abuse|privacy)@/.test(o.address)).slice(0, 2).map(o => o.address)); if (chosen.size < 2 && options.length) chosen.add(options.find(o => /^contact@/.test(o.address)).address);
  const extra = el("input", { className: "extra", id: "extra", type: "email", placeholder: t("Add an address you found on the site"), inputMode: "email", autocomplete: "off" }); extra.setAttribute("aria-label", t("Add an address you found on the site"));
  const subject = el("input", { id: "subject", value: made.subject }), body = el("textarea", { id: "body", value: hello() + made.body, spellcheck: true });
  const fit = () => { body.style.height = "auto"; body.style.height = body.scrollHeight + 2 + "px"; }; body.oninput = () => { edited = true; fit(); };
  const to = () => [...chosen, ...extra.value.split(/[\s,;]+/).filter(x => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x))];
  const chips = options.map(o => { const i = el("input", { type: "checkbox", checked: chosen.has(o.address), onchange: () => { i.checked ? chosen.add(o.address) : chosen.delete(o.address); links(); } }); const c = el("label", { className: "chip", title: o.why }, i, el("span", { textContent: o.address })); return c; });
  const mailApp = el("a", { className: "button", textContent: t("Open in my email app") }), gmail = Object.assign(out("Gmail", "#"), { className: "button ghost" }), outlook = Object.assign(out("Outlook", "#"), { className: "button ghost" });
  const links = () => {
    const t = to().join(","), q = encodeURIComponent;
    mailApp.href = `mailto:${to().map(q).join(",").replaceAll("%40", "@")}?subject=${q(subject.value)}&body=${q(body.value.replace(/\n/g, "\r\n"))}`;
    gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${q(t)}&su=${q(subject.value)}&body=${q(body.value)}`;
    outlook.href = `https://outlook.live.com/mail/0/deeplink/compose?to=${q(t)}&subject=${q(subject.value)}&body=${q(body.value)}`;
  };
  for (const i of [extra, subject, body]) i.addEventListener("input", links); links();
  for (const l of [mailApp, gmail, outlook]) l.addEventListener("click", () => celebrate(t("Check it once more in your email, then send it.")));
  const copy = el("button", { type: "button", className: "button ghost", textContent: t("Copy"), onclick: async () => {
    const text = `To: ${to().join(", ")}\nSubject: ${subject.value}\n\n${body.value}`;
    try { await navigator.clipboard.writeText(text); celebrate(t("Copied. Paste it into an email or their form.")); } catch { body.focus(); body.select(); toast(t("Press copy: the letter is selected.")); }
  } });

  // Claude and ChatGPT get nothing from us. The letter is only copied, and you decide whether to paste it there.
  const chase = (name, href) => Object.assign(out(t("Continue in {name}", { name }), href), { className: "button light small", onclick: e => {
    const box = el("textarea", { className: "aside", value: `${t("Help me follow up this photo removal request. Check if the photo is still on the page, and use https://www.unface.tech/guides/website-ignored-removal-request/ for the time limits and the next letter. Here is what I sent.")}\n\nTo: ${to().join(", ")}\nSubject: ${subject.value}\n\n${body.value}` });
    e.target.after(box); box.select(); const done = document.execCommand("copy"); box.remove(); if (done) { e.target.focus({ preventScroll: true }); toast(t("Copied. Now paste it into the chat.")); } else { e.preventDefault(); body.focus(); body.select(); toast(t("Press copy: the letter is selected.")); }
  } });
  const adult = !urgentFor(a) && !["minor", "child"].includes(a.who) && !reasons().includes("child"); // never for letters about children or intimate images

  const attach = el("input", { type: "checkbox", id: "attach", checked: letter.attach, onchange: () => {
    letter.attach = attach.checked; const fresh = write({ ...a, attach: attach.checked }).body, before = write({ ...a, attach: !attach.checked }).body;
    const line = (all, other) => all.split("\n\n").find(x => !other.split("\n\n").includes(x)); body.value = edited ? body.value.replace(line(before, fresh), line(fresh, before)) : hello() + fresh; fit(); links();
  } });
  const greet = english ? null : el("input", { type: "checkbox", id: "hello", checked: letter.hello, onchange: () => { const was = hello(); letter.hello = greet.checked; body.value = was && body.value.startsWith(was) ? body.value.slice(was.length) : hello() + body.value; fit(); links(); } });
  const details = (title, ...kids) => el("details", {}, el("summary", { textContent: t(title) }), ...kids);
  const search = `https://duckduckgo.com/?q=${encodeURIComponent(`site:${s.domain} privacy contact email`)}`;

  box.replaceChildren(...[
    el("p", { className: "warn" }, el("b", { textContent: t("This is a draft, not legal advice.") + " " }), t("Check every line. If a lot is at stake, ask a lawyer before you send it.")),
    s.platform ? el("div", { className: "found" }, el("b", { textContent: t(s.platform.link ? "Use the official route for {site}" : "Report it on {site} itself", { site: t(s.platform.name) }) }), el("p", { textContent: t(s.platform.note) + " " + t("Copy the letter and paste in the parts their form asks for.") }), s.platform.link ? Object.assign(out(t("Open the official page"), s.platform.link), { className: "button small" }) : null) : null,
    el("div", { className: "mail" },
      s.platform ? null : el("div", {}, el("label", { htmlFor: "extra", textContent: t(options.length ? "To: these are common addresses, not confirmed ones. Some may bounce." : "To: find the owner's address on the site's contact page.") }), el("div", { className: "to" }, ...chips), extra),
      el("div", {}, el("label", { htmlFor: "subject", textContent: t("Subject") }), subject), el("div", {}, el("label", { htmlFor: "body", textContent: t("Message") }), body)),
    english ? null : el("label", { className: "check" }, greet, el("span", { textContent: t("Add a short introduction in my language. The rest of the letter is in English, so any website's owner can deal with it.") })),
    el("div", { className: "sends" }, s.platform ? null : mailApp, s.platform ? null : gmail, s.platform ? null : outlook, copy),
    s.platform ? null : el("p", { className: "note", textContent: t("If your email app opens empty, use Copy instead.") }),
    s.platform || !adult ? null : el("div", { className: "chase" }, el("h3", { textContent: t("Want it chased until the photo is gone?") }), el("p", { textContent: t("Go back to the chat after the reply date, and Claude or ChatGPT can check the page again and help with the next letter. We copy your letter and you paste it in, so the company behind the assistant sees it.") }), el("div", { className: "row" }, chase("Claude", "https://claude.ai/new"), chase("ChatGPT", "https://chatgpt.com/"))),
    el("div", { className: "more" },
      s.platform ? null : details("Find the real address", el("p", { textContent: t("A confirmed address beats a guess.") }), el("ul", {}, el("li", {}, out(t("Search this site for its privacy contact"), search)), el("li", {}, out(t("Look up who registered the domain"), `https://lookup.icann.org/en/lookup?name=${encodeURIComponent(s.domain)}`)), made.laws.some(l => l.id === "dmca") ? el("li", {}, out(t(LAWS.dmca.next[0]), LAWS.dmca.next[1])) : null)),
      details("Why these laws", made.laws.length ? el("ul", {}, ...made.laws.map(l => el("li", {}, out(l.name, l.source), ". " + t(l.gives)))) : el("p", { textContent: t("No specific law fits what you told us, so the letter doesn't claim one.") }), el("ul", {}, ...made.limits.map(x => el("li", { textContent: t(x) })))),
      details("If they don't reply", el("p", { textContent: t("Wait until {date}. Then send one short reminder, and complain if that doesn't work.", { date: localDate(made.deadline) }) }), made.laws.length ? el("ul", {}, ...made.laws.map(l => el("li", {}, out(t(l.next[0]), l.next[1])))) : null,
        el("button", { type: "button", className: "button small", textContent: t("Save a calendar reminder"), onclick: () => remind(made.deadline, s.domain, urgentFor(a) ? null : second(a, made)) }),
        urgentFor(a) ? null : el("p", { className: "note", textContent: t("Nothing is saved here, so your follow-up letter goes inside the reminder, ready to send on the day.") }),
        el("p", {}, out(t("Once the photo is gone, ask Google to refresh its results."), "https://support.google.com/websearch/answer/6349986"))),
      details("Cover your ID before you send it", el("p", { textContent: t("Only send ID if they ask. Choose a photo of it, then drag over everything they don't need. It stays on your device.") }), coverTool(), el("label", { className: "check" }, attach, el("span", { textContent: t("I'm attaching a covered ID. Say so in the letter. (You'll need to attach the file yourself.)") })))),
    el("p", {}, el("button", { type: "button", className: "link", textContent: t("Start another request"), onclick: again })),
  ].filter(Boolean));
  fit(); requestAnimationFrame(fit);
}

function again() {
  form.reset(); $("links").replaceChildren(); linkCount = 0; addLink(); letter = null; delete $("based").dataset.touched; $("site").replaceChildren(); $("result").replaceChildren(); $("who").onchange(); showUrgent(); showPosted(); go(1); linkInputs()[0].focus();
}

function save(blob, name) { const l = el("a", { href: URL.createObjectURL(blob), download: name }); l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 9000); }
// A short code, made on this device, so replies can be matched to the request.
function reference() { const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; return "UF-" + [...crypto.getRandomValues(new Uint8Array(5))].map(n => abc[n % abc.length]).join(""); }
// Calendar files need long lines folded and punctuation escaped.
const fold = line => { const out = []; let now = "", size = 0; for (const c of line) { const n = new TextEncoder().encode(c).length; if (size + n > 73) { out.push(now); now = " "; size = 1; } now += c; size += n; } return [...out, now].join("\r\n"); };
const plain = t => t.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
function remind(day, domain, next) {
  const d = n => { const x = new Date(day); x.setDate(x.getDate() + n); return `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, "0")}${String(x.getDate()).padStart(2, "0")}`; }, stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  save(new Blob([["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Unface//EN", "BEGIN:VEVENT", `UID:${stamp}@unface.tech`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d(1)}`, `DTEND;VALUE=DATE:${d(2)}`, next ? fold(`SUMMARY:${plain(t("Check if {site} removed the photo", { site: domain }))}`) : fold(`SUMMARY:${plain(t("Follow up on my request"))}`), ...(next ? [fold(`DESCRIPTION:${plain(`${t("Is the photo still there? Reply to your first email with this:")}\n\nSubject: ${next.subject}\n\n${next.body}`)}`)] : []), "END:VEVENT", "END:VCALENDAR", ""].join("\r\n")], { type: "text/calendar" }), "unface-reminder.ics");
}

// Black out parts of an ID. The picture never leaves the page, and saving redraws it, which drops hidden data such as location.
function coverTool() {
  const canvas = el("canvas", { hidden: true }), pen = canvas.getContext("2d"), file = el("input", { type: "file", accept: "image/*", id: "idFile" }), problem = el("p", { className: "error" }), bar = el("div", { className: "sends", hidden: true });
  let picture, boxes = [], drag = null; canvas.setAttribute("aria-label", t("Cover your ID before you send it")); file.setAttribute("aria-label", t("Cover your ID before you send it"));
  const paint = () => { pen.drawImage(picture, 0, 0, canvas.width, canvas.height); for (const b of drag ? [...boxes, drag] : boxes) pen.fillRect(...b); };
  const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height]; };
  const close = () => { picture = null; boxes = []; canvas.width = canvas.height = 1; canvas.hidden = bar.hidden = true; file.value = ""; };
  file.onchange = async () => {
    if (!file.files[0]) return; problem.textContent = "";
    try { picture = await createImageBitmap(file.files[0], { imageOrientation: "from-image" }); } catch { close(); problem.textContent = t("That file couldn't be opened. Try a JPG or PNG."); return; }
    const k = Math.min(1, 1800 / Math.max(picture.width, picture.height)); canvas.width = Math.round(picture.width * k); canvas.height = Math.round(picture.height * k); boxes = []; canvas.hidden = bar.hidden = false; paint();
  };
  canvas.onpointerdown = e => { canvas.setPointerCapture(e.pointerId); drag = [...at(e), 0, 0]; };
  canvas.onpointermove = e => { if (drag) { const [x, y] = at(e); drag[2] = x - drag[0]; drag[3] = y - drag[1]; paint(); } };
  canvas.onpointerup = () => { if (drag && Math.abs(drag[2]) > 4 && Math.abs(drag[3]) > 4) boxes.push(drag); drag = null; paint(); }; canvas.onpointercancel = () => { drag = null; paint(); };
  const b = (name, f, c = "button small ghost") => el("button", { type: "button", className: c, textContent: t(name), onclick: f });
  bar.append(b("Save covered copy", () => canvas.toBlob(x => save(x, "id-covered.png")), "button small"), b("Undo", () => { boxes.pop(); paint(); }), b("Remove photo", close));
  return el("div", { id: "cover", className: "drop" }, file, problem, canvas, bar);
}

let toastTimer; const toast = text => { $("toast").textContent = text; $("toast").classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("on"), 4500); };
function celebrate(text) { tell("letter-taken"); toast(text); sent = true; if (!calm) scene?.splash(); place(); }

/* ---------- Arriving from a guide: ?place=in&why=ads ticks those answers for you ---------- */

{
  const ask = new URLSearchParams(location.search), place = ask.get("place"), who = ask.get("who"); if (ask.get("by") === "site") $("posted").value = "self";
  if (Object.hasOwn(WHO, who ?? "")) { $("who").value = who; $("who").onchange(); } if (Object.hasOwn(PLACES, place ?? "")) $("home").value = place;
  for (const r of (ask.get("why") || "").split(",")) if (Object.hasOwn(REASONS, r)) $("reason-" + r).checked = true;
  if (place || who || ask.get("why")) showUrgent();
}

/* ---------- The picture behind the page ---------- */

const word = $("word"), hero = word.parentElement, how = $("how"), tool = $("start"), foot = document.querySelector("footer");
word.replaceChildren(...[..."unface"].map(c => el("span", { textContent: c })));
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
let sheet = null, sheetWidth = 0, dots = null;

function drawWord() {
  const box = word.getBoundingClientRect(), size = parseFloat(getComputedStyle(word).fontSize), k = Math.min(2, devicePixelRatio || 1), top = size * .95;
  sheet ??= el("canvas"); sheet.width = Math.ceil(box.width * k); sheet.height = Math.ceil(size * 1.1 * k); sheetWidth = box.width;
  const x = sheet.getContext("2d", { willReadFrequently: true }), first = word.children[0].getBoundingClientRect().left - box.left; x.scale(k, k); x.fillStyle = "#000"; x.fillRect(0, 0, box.width, size * 1.1); x.fillStyle = "#fff";
  // the same outlines as the logo, so it looks the same whatever fonts the browser has
  x.translate(first, size * .82); x.scale(size / 1000, size / 1000); x.fill(new Path2D(document.querySelector(".logo path").getAttribute("d")));
  // where the baseline sits inside the element: measured with an empty inline box
  const probe = el("i"); probe.style.cssText = "display:inline-block;width:0;height:0"; word.append(probe); const base = probe.getBoundingClientRect().bottom - box.top; probe.remove();
  dots = { left: first, base, size, h: size * 1.1, top: base - size * .82 };
  // the first letter again, large, for the rest of the page
  const u = el("canvas", { width: 1024, height: 1024 }), y = u.getContext("2d", { willReadFrequently: true }); y.fillStyle = "#000"; y.fillRect(0, 0, 1024, 1024); y.fillStyle = "#fff";
  y.scale(1024 / 720, 1024 / 720); y.translate(0, 600); y.fill(new Path2D(document.querySelector(".logo path").getAttribute("d").split("Z")[0] + "Z"));
  scene.setInk(sheet, u);
}

function place() {
  if (!scene || !dots) return;
  const W = innerWidth, H = innerHeight, phone = W <= 900, w = word.getBoundingClientRect(), s = dots.size, want = scene.want;
  const h = how.getBoundingClientRect(), t = tool.getBoundingClientRect(), f = foot.getBoundingClientRect(), p = $("perch").getBoundingClientRect(), panel = form.getBoundingClientRect();
  const a = smooth(clamp(1 - h.top / H)), b = smooth(clamp(1 - (t.top - H * .15) / (H * .7))), inFoot = f.top < H * .75;

  // the name: its two dots float off as you leave, and the liquid in it rises
  scene.setWord([w.left, w.top + dots.top, w.width, dots.h], [w.left + dots.left, w.top + dots.base, s, phone ? 0 : 1]);
  want.nameGone = clamp((scrollY / H - .04) / .4); want.level = .16 + .5 * clamp(scrollY / H / .7);
  root.classList.toggle("faceless", scrollY > H * .2 && !inFoot);

  // the big letter: beside the steps, then beside the form
  const card = how.querySelector("li").getBoundingClientRect(), centre = smooth(clamp(1 - (card.top - H * .35) / (H * .6))), rtl = root.dir === "rtl", room = rtl ? panel.left : W - panel.right;
  const one = phone ? { x: W / 2, y: w.top - (w.top + scrollY - 100) * .5 + 8, em: Math.min(W * 1.12, (w.top + scrollY - 100) * 1.16) } : { x: W * .74, y: H * 1.6, em: H * .8 };
  const two = phone ? { x: W / 2, y: H * mix(.72, .34, centre), em: Math.min(H * .52, W * 1.12) } : { x: mix(W * .74, W * .5, centre), y: H * .57, em: Math.min(H * .92, W * .62) };
  const three = phone ? { x: W / 2, y: p.top + 104, em: 236 } : { x: rtl ? room / 2 : panel.right + room / 2, y: H * .54, em: Math.min(H * .84, room * 1.02) };
  for (const k in one) want[k] = mix(mix(one[k], two[k], a), three[k], b);
  if (phone && ((a < .02 && b < .02) || (b > .98 && f.top > H))) scene.now.y = want.y;
  const through = clamp((H * .55 - h.top) / Math.max(1, h.height - H * .75));
  want.fill = mix(.12, .62, through); want.gone = b > .5 && (sent || urgentFor(answers())) ? 1 : 0;
  want.show = (t.bottom > H * .25 && (phone || a > .01) && !(phone && t.top < 0 && p.bottom < -40)) || inFoot ? 1 : 0;
  if (inFoot) { Object.assign(want, { x: phone ? W * .5 : W * .80, y: f.top + f.height * (phone ? .30 : .47), em: phone ? W * .8 : Math.min(H * .72, W * .40), gone: 0 }); scene.now.y = want.y; if (!place.foot) Object.assign(scene.now, want); }
  place.foot = inFoot;
  const pool = f.top < H * 1.3 ? [f.top + H * .10, f.bottom + H] : [t.top + H * .07, t.bottom - H * .08]; want.top = scene.now.top = pool[0]; want.bottom = scene.now.bottom = pool[1];
  scene.redraw();
}

// No graphics chip, or too slow for the animation: a still picture of the letter instead.
function stillPicture() {
  if (root.classList.contains("no-scene")) return;
  scene = null; root.classList.remove("scene", "faceless"); root.classList.add("no-scene"); const home = new URL("assets/", import.meta.url);
  document.querySelector(".hero").prepend(el("img", { className: "still", src: home + "u.svg", alt: "" })); document.querySelector(".tool").append(el("img", { className: "still", src: home + "u-white.svg", alt: "" }));
}

async function startScene() {
  try { await document.fonts.load("900 expanded 100px Mona"); scene = await createScene($("scene"), { still: calm }); } catch (e) { console.warn(e); }
  if (!scene) return stillPicture();
  scene.onstop = stillPicture; root.classList.add("scene"); drawWord(); place(); Object.assign(scene.now, scene.want, { level: -.2 });
  // the eyes watch the field you're filling in
  scene.gaze = () => { const e = document.activeElement; if (!form.contains(e) || !e.matches("input, select, textarea") || scene.now.y > innerHeight * 1.2) return null; const r = e.getBoundingClientRect(); return [r.left + Math.min(r.width / 2, 20 + (e.value?.length || 0) * 9), r.top + Math.min(r.height / 2, innerHeight)]; };
  if (!calm) scene.onframe = place; else addEventListener("scroll", place, { passive: true });
  new ResizeObserver(() => { if (scene && word.offsetWidth !== sheetWidth) { drawWord(); place(); } }).observe(hero);
  let wiped = 0;
  addEventListener("pointermove", e => { scene?.move(e.clientX, e.clientY); wiped++; }, { passive: true });
  addEventListener("pointerdown", e => { scene?.move(e.clientX, e.clientY, true); scene?.drop(e.clientX, e.clientY); }, { passive: true });
  addEventListener("touchmove", e => { const t = e.touches[0]; scene?.move(t.clientX, t.clientY); }, { passive: true });
  // run a finger across the name once, to show what it does
  if (!calm && scrollY < 50) setTimeout(() => {
    const t0 = performance.now(), run = now => { const t = (now - t0) / 1500; if (!scene || t > 1 || wiped > 3 || scrollY > 80) return; const r = word.getBoundingClientRect(); scene.move(r.left + r.width * (.02 + smooth(t) * .96), r.top + dots.base - dots.size * (.26 + Math.sin(t * 7) * .12), t < .02); requestAnimationFrame(run); }; requestAnimationFrame(run);
  }, 2400);
}

/* ---------- Glass that bends what's behind it (Chromium only, others keep the blur) ---------- */

function bend(node, id, depth = 26) {
  const w = node.offsetWidth, h = node.offsetHeight, r = Math.min(parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0, h / 2, w / 2); if (!w || !h) return;
  const c = el("canvas", { width: w, height: h }), x = c.getContext("2d"), img = x.createImageData(w, h);
  for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) {
    const px = Math.abs(k + .5 - w / 2) - (w / 2 - r), py = Math.abs(j + .5 - h / 2) - (h / 2 - r), l = Math.hypot(Math.max(px, 0), Math.max(py, 0)), d = -(l + Math.min(Math.max(px, py), 0) - r);
    const e = clamp(1 - d / depth), m = e * e * e; let nx = l ? Math.max(px, 0) / l : px > py ? 1 : 0, ny = l ? Math.max(py, 0) / l : px > py ? 0 : 1; if (k < w / 2) nx = -nx; if (j < h / 2) ny = -ny;
    img.data[i] = 128 - nx * m * 127; img.data[i + 1] = 128 - ny * m * 127; img.data[i + 2] = 128; img.data[i + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const ns = "http://www.w3.org/2000/svg", make = (t, a) => { const e = document.createElementNS(ns, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  document.getElementById("svg-" + id)?.remove();
  const f = make("filter", { id, x: 0, y: 0, width: w, height: h, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
  f.append(make("feImage", { href: c.toDataURL(), x: 0, y: 0, width: w, height: h, result: "map" }), make("feGaussianBlur", { in: "SourceGraphic", stdDeviation: 5, result: "soft" }), make("feDisplacementMap", { in: "soft", in2: "map", scale: 58, xChannelSelector: "R", yChannelSelector: "G" }));
  const s = make("svg", { id: "svg-" + id, width: 0, height: 0, "aria-hidden": "true" }); s.style.position = "absolute"; s.append(f); document.body.append(s);
  node.style.backdropFilter = `url(#${id}) saturate(1.5)`;
}
if (navigator.userAgentData?.brands?.some(b => b.brand === "Chromium")) {
  const nodes = [document.querySelector(".nav"), ...document.querySelectorAll(".how li")], redo = new ResizeObserver(all => all.forEach(o => { const i = nodes.indexOf(o.target); bend(o.target, "bend" + i, i ? 34 : 24); })); nodes.forEach(n => redo.observe(n));
}
addEventListener("pointermove", e => { const b = e.target.closest?.(".button"); if (b) { const r = b.getBoundingClientRect(); b.style.setProperty("--mx", e.clientX - r.left + "px"); b.style.setProperty("--my", e.clientY - r.top + "px"); } }, { passive: true });

addLink(); $("who").onchange(); [...$("progress").children][0].classList.add("on");
// words first, animation once the page is ready
(window.requestIdleCallback ?? (f => setTimeout(f, 200)))(startScene, { timeout: 900 });
