// Every letter rebuilt from the plugin's text must be the same as the website's letter.
import { PLACES, REASONS, longDate, write } from "../rules.js"; import { DAY, DAYS, WHOS, assemble } from "./parts.mjs";
const R = Object.keys(REASONS), P = Object.keys(PLACES); let n = 0, bad = 0;
const after = days => { const d = new Date(DAY); /month/.test(days) ? d.setMonth(d.getMonth() + 1) : d.setDate(d.getDate() + parseInt(days)); return d; };
for (const who of WHOS) for (const home of P) for (const site of [...P, "unsure"]) for (let i = 0; i < R.length; i++) for (let j = i; j < R.length; j++) for (const own of [true, undefined, "unsure"]) for (const more of [{}, { policy: "https://site.example/privacy", listing: true, note: "I left in May.", about: "Second row", owns: true }]) {
  const a = { who, home, site, own, reasons: [...new Set([R[i], R[j]])], links: ["https://site.example/page"], domain: "site.example", person: "Sam", about: "", name: "N", email: "E", ref: "[code]", ...more }, x = write(a, DAY), y = assemble(a); n++;
  const by = y.law.filter(l => l !== "dmca").map(l => after(DAYS[l])).sort((p, q) => p - q)[0] ?? after("14 days"); if (longDate(by) !== longDate(x.deadline) && !bad++) console.log("DATE", JSON.stringify(a), longDate(by), longDate(x.deadline));
  if (x.subject !== y.subject || x.body !== y.body) { if (!bad++) { console.log("DIFFERENT", JSON.stringify(a)); const p = x.body.split("\n"), q = y.body.split("\n"); console.log(x.subject, "|", y.subject); p.forEach((l, k) => l !== q[k] && console.log("  site:   ", l, "\n  plugin: ", q[k])); } }
}
console.log("letters rebuilt from text:", n, "different:", bad); process.exit(bad ? 1 : 0);
