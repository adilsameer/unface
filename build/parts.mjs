// Takes the website's letter apart into the pieces the plugin lists as text, and puts it back together the way the plugin tells an assistant to.
// plugin.mjs prints the pieces. plugin_test.mjs checks that every rebuilt letter is the same as the website's.
import { REASONS, lawsFor, longDate, write } from "../rules.js";
export const DAY = new Date("2026-12-24T12:00:00"), WHOS = ["me", "minor", "child", "other"];
const base = { links: ["https://site.example/page"], domain: "site.example", person: "[their name]", about: "", site: "other", home: "other", reasons: ["safety"], name: "N", email: "E" };
const paras = a => write({ ...base, ...a }, DAY).body.split("\n\n"), middle = a => paras(a).slice(5, -4), asks = a => paras(a)[4].split("\n").slice(1).map(x => x.replace(/^\d+\. /, ""));
const ending = a => paras(a).at(-3).split("legal reason in writing.")[1].trim(), subject = a => write({ ...base, ...a }, DAY).subject.replace("site.example", "[website]");
const LIVES = { gdpr: { home: "eu" }, uk: { home: "uk" }, india: { home: "in" }, ccpa: { home: "ca_us" }, lgpd: { home: "br" }, pipeda: { home: "ca" }, australia: { home: "au" }, tida: { home: "us", reasons: ["intimate"] }, dmca: { reasons: ["mine"], owns: true } };
export const ORDER = Object.keys(LIVES);
export const voice = who => {
  const w = o => ({ who, ...o }), v = { open: paras(w({}))[1], subject: subject(w({})), confirm: paras(w({})).at(-4), nolaw: middle(w({ policy: "https://x.example" }))[0], report: middle(w({}))[0].replace(middle(w({ policy: "https://x.example" }))[0], "").trim(), listing: asks(w({ listing: true }))[2], face: asks(w({ reasons: ["facesearch"] }))[2], share: asks(w({ home: "eu" }))[2], reasons: {}, law: {} };
  for (const r of Object.keys(REASONS)) v.reasons[r] = paras(w({ reasons: [r] }))[3].split("\n")[1];
  for (const id of ORDER) { const a = w(LIVES[id]); v.law[id] = { subject: subject(a), text: middle(a)[0], end: ending(a) }; }
  const lines = r => middle(w({ home: "eu", reasons: [r] }))[0].split("\n"), g = { first: lines("safety")[0], changed: lines("changed")[1], wrong: lines("wrong")[1], object: lines("wrong")[2], risk: lines("safety")[1], basis: lines("noconsent")[2], face: lines("facesearch")[3], child: lines("child")[3], last: lines("safety").at(-1) };
  v.gdpr = g; const more = (home, r) => middle(w({ home, reasons: [r] }))[0].slice(middle(w({ home }))[0].length).trim();
  v.india2h = more("in", "fake"); v.ccpaAds = more("ca_us", "ads"); v.lgpdChanged = middle(w({ home: "br", reasons: ["changed"] }))[0]; v.unsure = ending(w({ home: "in", own: "unsure" })); return v;
};
export const DAYS = { gdpr: "one month", uk: "one month", india: "7 days", ccpa: "45 days", lgpd: "15 days", pipeda: "30 days", australia: "30 days", tida: "2 days", dmca: "14 days" };
const NAMES = { eu: "the General Data Protection Regulation (GDPR)", uk: "the UK GDPR", both: "the EU General Data Protection Regulation (GDPR) and the UK GDPR" };
const V = Object.fromEntries(WHOS.map(w => [w, voice(w)]));

// Follows the written steps, using only the pieces above.
export function assemble(a) {
  const v = V[a.who], has = (...r) => r.some(x => a.reasons.includes(x)), fits = new Set(), eu = a.home === "eu" || a.site === "eu", uk = a.home === "uk" || a.site === "uk";
  if (eu || uk) fits.add("gdpr"); if ((a.home === "in" || a.site === "in") && a.own !== true) fits.add("india"); if (a.home === "ca_us") fits.add("ccpa"); if (a.home === "br" || a.site === "br") fits.add("lgpd"); if (a.home === "ca" || a.site === "ca") fits.add("pipeda"); if (a.home === "au" || a.site === "au") fits.add("australia");
  if (has("intimate") && a.own !== true && (["us", "ca_us"].includes(a.home) || ["us", "unsure"].includes(a.site))) fits.add("tida"); if (has("mine") && a.owns) fits.add("dmca");
  const law = ORDER.filter(x => fits.has(x)), unsure = fits.has("india") && a.own === "unsure", text = [];
  for (const id of law) {
    if (id === "gdpr") { const g = v.gdpr; text.push([g.first.replace(NAMES.eu, eu && uk ? NAMES.both : uk ? NAMES.uk : NAMES.eu), has("changed") && g.changed, has("wrong") && g.wrong, has("safety") ? g.risk : g.object, has("noconsent", "ads", "fake", "facesearch", "intimate", "child") && g.basis, has("facesearch") && g.face, has("child") && g.child, g.last].filter(Boolean).join("\n")); }
    else if (id === "lgpd" && has("changed")) text.push(v.lgpdChanged);
    else text.push(v.law[id].text + (id === "india" && has("fake", "intimate") && !v.law[id].text.includes(v.india2h) ? " " + v.india2h : "") + (id === "ccpa" && has("ads") ? " " + v.ccpaAds : ""));
  }
  if (!law.length) text.push(v.nolaw + (a.policy ? "" : " " + v.report)); if (a.policy) text.push("Your privacy policy covers requests to erase personal data. Please treat this email as one.\n" + a.policy);
  const list = ["Remove the photo from your website, and delete the image file so its direct link stops working.", "Delete any copies, thumbnails and cached versions you control.", has("facesearch") && v.face, fits.has("gdpr") && v.share, a.listing && v.listing, "Don't publish the photo again, or pass it to anyone else.", "Reply to this email when it's done."].filter(Boolean);
  const first = ["tida", "gdpr", !unsure && "india", "dmca"].find(x => fits.has(x)), complain = law.find(x => x !== "dmca");
  const end = !complain ? "" : complain === "india" && unsure ? v.unsure : complain === "gdpr" ? (a.home === "uk" ? v.law.uk : v.law.gdpr).end : v.law[complain].end;
  return { subject: ((first ? v.law[first].subject : v.subject) + " (ref. [code])").replace("[website]", a.domain), body: ["Hello,", v.open.replace("[their name]", a.person), "Where it is:\n" + a.links[0] + (a.about ? "\nWhat to look for: " + a.about : ""), "Why:\n" + Object.keys(REASONS).filter(r => a.reasons.includes(r)).map(r => v.reasons[r]).concat(a.note ? "- " + a.note : []).join("\n"), "What I'm asking you to do:\n" + list.map((x, i) => `${i + 1}. ${x}`).join("\n"), ...text, v.confirm, `Please reply by ${longDate(write(a, DAY).deadline)}. If you think you can keep the photo online, tell me the legal reason in writing.${end ? " " + end : ""}`, "If this isn't yours to deal with, please pass it to whoever handles privacy or legal requests.", `Thank you,\n${fits.has("tida") || fits.has("dmca") ? "/s/ " : ""}${a.name}\n${a.email}\nReference: ${a.ref}`].join("\n\n"), law };
}
