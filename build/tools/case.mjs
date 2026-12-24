#!/usr/bin/env node
// Follows one photo request until the photo is gone. Fixed rules, no network requests.
//   node case.mjs next case.json               what to do now, and when to look again
//   node case.mjs record case.json record.html  a dated before-and-after record to keep
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { PLACES, REASONS, WHO, longDate, readLink, remind, write } from "../../rules.js";

const [mode, file, out] = process.argv.slice(2), stop = text => { console.log("STOP: " + text); process.exit(1); };
if (!["next", "record"].includes(mode) || !file || (mode === "record" && !out)) stop("Use: case.mjs next case.json, or: case.mjs record case.json record.html");
let c; try { c = JSON.parse(readFileSync(file, "utf8")); } catch { stop("The case file isn't valid JSON."); }

const day = (text, name) => { if (!text) return null; const d = new Date(/T/.test(text) ? text : text + "T12:00:00"); if (isNaN(d)) stop(`\`${name}\` should be a date like 2026-12-24.`); return d; };
const add = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; }, iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const today = day(c.today, "today") ?? new Date(), l = c.letter ?? {}, reasons = [l.reasons ?? []].flat(), who = l.who ?? "me";
const pages = [l.links ?? []].flat().map(readLink);
if (!pages.length || pages.some(p => p.error)) stop("`letter.links` needs the link to the page the photo is on.");
if (!reasons.length || reasons.some(r => !Object.hasOwn(REASONS, r)) || !Object.hasOwn(PLACES, l.home ?? "") || !Object.hasOwn(WHO, who)) stop("`letter` needs the same `who`, `reasons` and `home` as the first letter.");
if (who === "minor" && reasons.includes("intimate") || who === "child" && reasons.includes("intimate")) stop("Don't keep a file on this. Give the routes in references/urgent.md.");
if (!/^UF-[A-Z0-9]{5}$/.test(l.ref ?? "")) stop("Add `letter.ref`, the reference from the first letter. It starts with UF- and has five letters or numbers.");
if (pages[0].practice) c.example = true;
const private_ = reasons.includes("intimate"), young = who !== "me" && who !== "other" || reasons.includes("child");

const a = { links: pages.map(p => p.url), domain: pages[0].domain, who, person: l.person, reasons, home: l.home, site: l.site && l.site !== "unsure" ? l.site : pages[0].place ?? "unsure", about: l.about ?? "", note: l.note ?? "", own: l.own === "unsure" || l.own === true ? l.own : undefined, listing: l.listing === true, policy: /^https:\/\//.test(l.policy ?? "") ? l.policy : "", owns: l.owns === true, name: l.name?.trim() || "[Your name]", email: l.email?.trim() || "[Your email]", ref: l.ref };
const sent = day(c.sent, "sent"), second = day(c.second, "second"), first = write(a, sent ?? today), again = sent && remind(a, { ...first, deadline: second ?? today }, sent);
const until = first.deadline, until2 = second && add(second, 8), sign = `Thank you,\n${a.name}\n${a.email}\nReference: ${a.ref}`;

const SEEN = ["there", "gone", "unclear"], checks = (c.checks ?? []).map((x, i) => {
  if (!SEEN.includes(x.page) || (x.file && !SEEN.includes(x.file))) stop(`checks[${i}]: \`page\` and \`file\` are "there", "gone" or "unclear".`);
  return { ...x, when: day(x.at, `checks[${i}].at`) ?? stop(`checks[${i}] needs \`at\`, when you looked.`) };
}).sort((x, y) => x.when - y.when);
const last = checks.at(-1), before = checks.find(x => x.page === "there"), clear = x => x.page === "gone" && x.file !== "there" && x.file !== "unclear";
// One good look isn't enough: a page can be down for an hour. "Gone" needs two looks on different days.
const looks = []; for (const x of [...checks].reverse()) { if (!clear(x)) break; looks.push(iso(x.when)); }
const done = new Set(looks).size > 1, late = until2 ? today > until2 : today > until;

const link = c.image || "", next = (() => {
  if (!last) return { id: "look", say: "Open the page and note what you see before anything else.", at: today };
  if (done) return { id: "done", say: "The photo is gone, seen on two different days. Close the case and turn off any scheduled check.", more: "If it still shows in Google, ask Google to refresh its result: https://support.google.com/websearch/answer/6349986" };
  if (last.page === "unclear") return { id: "unclear", say: "The page couldn't be read, so nothing is known. Don't call it gone. Ask the user to open it themselves, or try again tomorrow.", at: add(today, 1) };
  if (clear(last)) return { id: "confirm", say: "It looks gone. Look once more on another day before you call it done.", at: add(last.when, 2) };
  if (last.page === "gone" && last.file === "unclear") return { id: "unclear", say: "It's off the page, but the image file's own address couldn't be read. Ask the user to open it.", at: add(today, 1) };
  if (last.page === "gone") return { id: "file", say: "It's off the page, but the image file still opens at its own address. Send this as a reply:", subject: `Re: ${first.subject}`, text: `Hello,\n\nThank you for taking the photo off the page. The image file itself still opens at this address:\n${link || "[address of the image file]"}\n\nPlease delete the file too, so that its link stops working, and reply when it's done.\n\n${sign}`, at: add(today, 7) };
  if (!sent) return { id: "send", say: "The letter hasn't been sent yet. The user checks it and sends it. Add the date to `sent` once they have.", at: null };
  if (c.reply === "asked") return { id: "asked", say: "They want proof of who the user is. Send only what they need. Cover everything else on the ID first: https://unface.tech has a tool that works on the user's own device.", at: add(today, 7) };
  if (c.reply === "agreed" && !late) return { id: "wait", say: `They agreed to remove it, but it's still up. They have until ${longDate(until2 ?? until)}.`, at: add(until2 ?? until, 1) };
  if (c.reply === "refused" || (second && late)) return { id: "complain", say: c.reply === "refused" ? "They refused. Read their reason first: news, public interest, legal duties and court cases can be fair. If it isn't fair, this is the next step." : "Both dates have passed and the photo is still up. This is the next step." };
  if (!late) return { id: "wait", say: `Too early. They have until ${longDate(until2 ?? until)}.`, at: add(until2 ?? until, 1) };
  if (c.reply === "agreed" && !second) return { id: "second", say: "They agreed, but the photo is still up and the date has passed. Send this as a reply, and add today's date to `second`:", subject: `Re: ${first.subject}`, text: `Hello,\n\nThank you for agreeing to remove the photo. It's still here:\n${a.links.join("\n")}\n\nPlease remove it by ${longDate(add(today, 8))}, and reply when it's done.\n\n${sign}`, at: add(today, 9) };
  return { id: "second", say: "The date has passed and the photo is still up. Send this as a reply to the first email, and add today's date to `second`:", subject: again.subject, text: again.body, at: add(today, 9) };
})();

const own = Object.fromEntries(Object.entries({ ...c, today: "", checks: checks.map(({ when, picture, ...x }) => x) }).filter(([, v]) => v !== "" && v != null));

if (next.id === "complain") {
  const law = first.laws.find(x => x.next), place = law?.next;
  next.where = place ? `${place[0]}: ${place[1]}` : a.own === true && a.home === "in" ? "We don't know of an official body in India that takes this kind of case yet. India's data protection law isn't expected to give a right to erasure until May 2027. Until then, a lawyer can send a formal notice. The text below and the record are what they'd ask for." : "No official body fits this case. A lawyer can send a formal notice. The text below and the record are what they'd ask for.";
  const events = [[sent, `I asked them to remove the photo and to reply by ${longDate(until)}.`, 0], second && [second, "I wrote a second time.", 2],
    ["refused", "agreed"].includes(c.reply) && [day(c.reply_date, "reply_date"), c.reply === "agreed" ? "They agreed to remove it, but didn't." : `They refused.${c.reply_said ? ` Their reason: "${c.reply_said.trim()}"` : " They gave no legal reason."}`, 1], [last.when, "The photo was still on the page.", 3]].filter(Boolean);
  const when = events.sort((x, y) => (x[0] ?? last.when) - (y[0] ?? last.when) || x[2] - y[2]).map(([d, what]) => `- ${d ? longDate(d) + ": " : ""}${what}`); if (!["refused", "agreed"].includes(c.reply)) when.splice(-1, 0, "- I haven't had an answer.");
  next.subject = `Complaint: ${a.domain} won't remove a photo of ${who === "me" || who === "minor" ? "me" : who === "child" ? "my child" : a.person}`;
  next.text = [`Website: ${a.domain}\nPage: ${a.links.join("\n")}${link ? `\nImage file: ${link}` : ""}\nReference: ${a.ref}`, `What happened\n${when.join("\n")}`,
    ...(first.laws.length ? [`Law I relied on\n${first.laws.map(x => "- " + x.name).join("\n")}`] : a.policy ? [`Their own privacy policy covers requests to erase personal data:\n${a.policy}`] : []), "What I'm asking for\nPlease have the photo, the image file and any copies removed, and tell me the result.", "Attached: both emails, any reply, and the dated record of the page.", `${a.name}\n${a.email}`].join("\n\n");
}

if (mode === "next") {
  const say = [...(pages[0].practice ? ["PRACTICE: Northbridge Labs is made up, by Unface. Do everything as if it were real, then tell the user there's nothing to send.", ""] : []), `# Now (${longDate(today)})`, next.say]; if (next.more) say.push(next.more); if (next.where) say.push("", "# Where", next.where);
  if (next.text) say.push("", "# Text", ...(next.subject ? ["", "Subject: " + next.subject] : []), "", next.text);
  if (next.at && next.id !== "send") say.push("", `# Look again: ${longDate(next.at)}`, "Offer to schedule this for that morning. It works on its own, so copy all of it:", "", "```text",
    `Check on photo request ${a.ref}, using the Unface skill chase-a-photo-request. Open ${a.links.join(" and ")}${link ? ` and the image file ${link}` : ""}. See whether ${a.about ? `this is still there: ${a.about}` : "the photo is still there"}. Don't identify anyone, don't search for faces and don't send anything. ${c.mail === true ? `I've said yes to a look in my connected email: search it only for "${a.ref}" to see if they replied, and read nothing else.` : "Don't look in my email."} Then add what you saw to this case, run the skill's next step, and tell me the result in two or three lines.`, "", JSON.stringify(own), "```");
  console.log(say.join("\n")); process.exit(0);
}

// The record: one page to keep, print or hand to a regulator or a lawyer.
const esc = x => String(x ?? "").replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]), clock = d => d.toISOString().slice(0, 16).replace("T", ", ").replace(/^(\d+)-(\d+)-(\d+)/, () => longDate(d)) + " UTC";
const KIND = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", pdf: "application/pdf" }, files = [];
for (const x of checks) for (const p of [x.picture ?? []].flat()) {
  if (private_) stop("Don't keep pictures in a case about an intimate image. Take `picture` out.");
  const type = KIND[p.split(".").pop().toLowerCase()] ?? stop(`${p} isn't a picture or PDF.`); let data; try { data = readFileSync(resolve(dirname(file), p)); } catch { stop(`Can't open ${p}.`); }
  files.push({ x, name: p.split("/").pop(), hash: createHash("sha256").update(data).digest("hex"), src: type.startsWith("image") && !young ? `data:${type};base64,${data.toString("base64")}` : "" });
}
const shot = x => files.find(f => f.x === x && f.src), was = before && (shot(before) ?? files.find(f => f.x.page === "there" && f.src)), end = last && last !== before && shot(last), word = { there: "Still there", gone: "Gone", unclear: "Couldn't be read" };
// On the same day: their reply, then what the page showed, then the letter.
const rank = x => x[1] === "They replied" ? 0 : x[3] ? 1 : 2, thanks = c.reply === "agreed" && second && c.reply_date && day(c.reply_date, "reply_date") <= second;
const line = [...checks.map(x => [x.when, `Page checked${x.by ? ` by ${x.by}` : ""}`, `Photo on the page: ${word[x.page].toLowerCase()}.${x.file ? ` Image file: ${word[x.file].toLowerCase()}.` : ""}${x.note ? ` ${x.note}` : ""}`, 1]), sent && [sent, "First letter sent", `Asked for a reply by ${longDate(until)}.`], second && [second, "Second letter sent", `Asked for a reply by ${longDate(until2)}.`], c.reply && c.reply !== "none" && c.reply_date && [day(c.reply_date, "reply_date"), "They replied", { agreed: "They agreed to remove it.", refused: "They refused.", asked: "They asked for proof of identity." }[c.reply] + (c.reply_said ? ` “${c.reply_said.trim()}”` : "")]].filter(Boolean).sort((x, y) => iso(x[0]).localeCompare(iso(y[0])) || rank(x) - rank(y) || x[0] - y[0]);
const state = done ? `Gone since ${longDate(new Date(looks.at(-1) + "T12:00:00"))}` : { look: "Not checked yet", unclear: "Couldn't be checked", confirm: "Looks gone, needs a second look", file: "Off the page, but the file still opens", send: "Online. Letter not sent yet", asked: "Still online. They asked for proof", wait: `Still online. Waiting until ${longDate(until2 ?? until)}`, second: "Still online. First date has passed", complain: "Still online. Ready for a complaint" }[next.id];
const pic = (f, title, none) => `<figure><div>${f ? `<img src="${f.src}" alt="${esc(title)}">` : `<p>${none}</p>`}</div><figcaption><b>${title}</b>${f ? `<br>${clock(f.x.when)}` : ""}</figcaption></figure>`;
writeFileSync(out, `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Photo removal record ${a.ref}</title><style>
*{box-sizing:border-box}body{margin:0;background:#fff;color:#000;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif}main{max-width:820px;margin:auto;padding:48px 24px 64px}h1{font-size:clamp(30px,6vw,46px);line-height:1.04;letter-spacing:-.03em;margin:22px 0 10px;font-weight:800}h2{font-size:21px;letter-spacing:-.01em;margin:44px 0 12px}p{margin:0 0 12px;max-width:68ch}a{color:inherit}.top{display:flex;justify-content:space-between;align-items:center;gap:16px}.top svg{height:44px}.state{display:inline-block;background:${done ? "#0b7a3e" : "#1b3df0"};color:#fff;font-weight:650;padding:8px 18px;border-radius:99px;margin:6px 0 18px}dl{display:grid;grid-template-columns:max-content 1fr;gap:6px 24px;margin:0}dt{color:#555}dd{margin:0;overflow-wrap:anywhere}.pics{display:grid;grid-template-columns:1fr 1fr;gap:20px}figure{margin:0}figure div{height:300px;border:1px solid #bbb;border-radius:12px;overflow:hidden;display:grid;place-items:center;background:#f3f4f8}figure img{width:100%;height:100%;object-fit:contain}figure p{padding:0 24px;text-align:center;color:#555;margin:0}figcaption{margin-top:8px;font-size:15px}table{width:100%;border-collapse:collapse;font-size:15px}td,th{text-align:left;vertical-align:top;padding:10px 16px 10px 0;border-top:1px solid #ccc}th{font-weight:650}code{font:13px/1.45 ui-monospace,Menlo,Consolas,monospace;overflow-wrap:anywhere}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:15px/1.5 inherit;font-family:inherit;border:1px solid #bbb;border-radius:12px;padding:18px 20px;margin:0}small{color:#555;font-size:14px}@media(max-width:560px){.pics,dl{grid-template-columns:1fr}dt{margin-top:8px}}@media print{main{padding:0}h2{break-after:avoid}figure,tr,dl{break-inside:avoid}.state{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body><main><div class="top"><svg viewBox="10 -800 692 822" role="img" aria-label="Unface"><path d="M267 10Q196 10 143 -14Q90 -38 61 -94Q32 -150 32 -244V-544H253V-284Q253 -247 260.5 -217.5Q268 -188 288.5 -171.5Q309 -155 346 -155Q382 -155 407 -170Q432 -185 445.5 -212Q459 -239 459 -273V-544H680V0H468L459 -79H450Q427 -39 376.5 -14.5Q326 10 267 10Z"/><g fill-rule="evenodd"><path d="M226-787a97 97 0 1 0 .1 0zM226-730a40 40 0 1 1-.1 0z"/><path d="M485-787a97 97 0 1 0 .1 0zM485-730a40 40 0 1 1-.1 0z"/></g></svg><small>${a.ref}</small></div>
<h1>Photo removal record</h1><div class="state">${state}</div>${c.example ? "<p><b>This is an example with a made-up website.</b></p>" : ""}
<dl><dt>Website</dt><dd>${esc(a.domain)}</dd><dt>Page</dt><dd>${a.links.map(esc).join("<br>")}</dd>${link ? `<dt>Image file</dt><dd>${esc(link)}</dd>` : ""}<dt>Requested by</dt><dd>${esc(a.name)}</dd></dl>
${private_ || young ? "" : `<h2>Before and ${done ? "after" : "now"}</h2><div class="pics">${pic(was, "Before", "No picture was saved")}${pic(end, done ? "After" : "Latest", last && last !== before ? `No picture was saved. ${word[last.page]} when checked.` : "Nothing newer yet")}</div>`}
<h2>What happened</h2><table>${line.map(([d, t, x, exact]) => `<tr><th>${exact ? clock(d) : longDate(d)}</th><td><b>${esc(t)}</b><br>${esc(x)}</td></tr>`).join("")}</table>
${files.length ? `<h2>Fingerprints of the saved files</h2><p>Each code belongs to one exact file. If the file changes at all, its code changes too. Keep the original files.</p><table>${files.map(f => `<tr><th>${esc(f.name)}</th><td>${clock(f.x.when)}<br><code>SHA-256 ${f.hash}</code></td></tr>`).join("")}</table>` : ""}
${sent ? `<h2>The first letter</h2><pre><b>${esc(first.subject)}</b>\n\n${esc(first.body)}</pre>` : ""}${second ? `<h2>The second letter</h2><pre><b>${esc(thanks ? "Re: " + first.subject : again.subject)}</b>\n\n${esc(thanks ? "A reminder that they had agreed to remove the photo." : remind(a, { ...first, deadline: second }, sent).body)}</pre>` : ""}
<h2>What this record is</h2><p>Notes taken as the case went on, with the time of each check. It isn't certified, and it isn't legal advice. The letters above are the drafts, so keep the emails you sent as well.</p>${a.home === "in" ? "<p>In India, a court asks for a certificate under section 63(4) of the Bharatiya Sakshya Adhiniyam, 2023 with electronic evidence. The certificate includes the file's hash, which is the SHA-256 code above. A lawyer can help you fill it in. A screenshot from your own phone or computer is easier for you to vouch for.</p>" : "<p>If this goes to court, a screenshot from your own phone or computer is easier for you to vouch for.</p>"}<p><small>Made ${clock(today)} with the Unface plugin, on your side only. Nothing was sent to Unface. https://unface.tech</small></p></main>
<script type="application/json" id="unface-case">${JSON.stringify(own).replace(/</g, "\\u003c")}</script></body></html>\n`);
console.log(`Saved ${out}. Status: ${state}.`);
