#!/usr/bin/env node
// Turns answers (JSON on stdin, or a file) into a photo removal letter.
// Uses the same rules as unface.tech. It makes no network requests and saves nothing.
import { readFileSync } from "node:fs";
import { PLACES, REASONS, URGENT, WHO, addresses, longDate, readLink, remind, urgentFor, write } from "../../rules.js";

const args = process.argv.slice(2), second = args.includes("--second"), file = args.find(x => !x.startsWith("--"));
const stop = text => { console.log("STOP: " + text); process.exit(1); };

let given; try { given = JSON.parse(readFileSync(file ?? 0, "utf8")); } catch { stop("The answers aren't valid JSON."); }

const pages = [given.links ?? given.link ?? []].flat().map(readLink);
if (!pages.length) stop("Add the link to the page the photo is on.");
if (pages.length > 5) stop("Five links at most in one letter.");
for (const p of pages) if (p.error) stop(p.error);
const page = pages[0], reasons = [given.reasons ?? []].flat(), who = given.who ?? "me";
if (pages.some(p => p.domain !== page.domain)) stop("Those links are on different websites. Write one letter for each website.");
if (!reasons.length || reasons.some(r => !Object.hasOwn(REASONS, r))) stop("Pick at least one reason from: " + Object.keys(REASONS).join(", "));
if (!Object.hasOwn(PLACES, given.home ?? "")) stop("Say where they live, one of: " + Object.keys(PLACES).join(", "));
if (!Object.hasOwn(WHO, who)) stop("`who` is one of: " + Object.keys(WHO).join(", "));
if (who === "other" && !given.person?.trim()) stop("Add `person`, the name of the person they're helping.");
if (given.site && given.site !== "unsure" && !Object.hasOwn(PLACES, given.site)) stop("`site` is one of: unsure, " + Object.keys(PLACES).join(", "));
if (reasons.includes("mine") && given.owns !== true) console.log("NOTE: There's no copyright notice in this letter. Set `owns` to true only if they took the photo and are certain they own it.\n");

if (given.policy && !/^https:\/\//.test(given.policy)) stop("`policy` is the full link to their privacy policy, and only if it covers requests to erase personal data.");
const code = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", ref = given.ref ?? (second ? "" : "UF-" + [...crypto.getRandomValues(new Uint8Array(5))].map(n => code[n % code.length]).join(""));
const a = {
  links: pages.map(p => p.url), domain: page.domain, who, person: given.person, reasons, home: given.home, site: given.site && given.site !== "unsure" ? given.site : page.place ?? "unsure",
  about: given.about ?? "", note: given.note ?? "", own: given.own === "unsure" || given.own === true ? given.own : undefined, listing: given.listing === true, policy: /^https:\/\//.test(given.policy ?? "") ? given.policy : "", owns: given.owns === true, attach: given.attach === true, name: given.name?.trim() || "[Your name]", email: given.email?.trim() || "[Your email]", ref,
};

const urgent = urgentFor(a);
if (urgent) {
  const u = URGENT[urgent];
  console.log([`# ${u.title}`, u.text, ...u.links.map(([name, url, note]) => `- ${name}: ${url} . ${note}`), u.after, ""].join("\n"));
  if (urgent === "minor") stop("No letter for this one. Give the routes above.");
}

if (second) {
  const sent = new Date((given.sent ?? "") + "T12:00:00"); if (isNaN(sent)) stop("Add `sent`, the date of the first email, like 2026-11-20.");
  const first = write(a, sent), next = remind(a, { ...first, deadline: new Date() }, sent);
  if (first.deadline > new Date()) console.log(`WAIT: They have until ${longDate(first.deadline)}. It's too early for a second letter.\n`);
  console.log(["# Second letter, as a reply to the first", "", "Subject: " + next.subject, "", next.body, "", "# Then complain", ...first.laws.map(l => `- ${l.next[0]}: ${l.next[1]}`)].join("\n"));
  process.exit(0);
}

const made = write(a), found = [given.to ?? []].flat(), guesses = addresses(page, a);
const lines = page.practice ? ["PRACTICE: Northbridge Labs is made up, by Unface. Do everything as if it were real, then tell the user there's nothing to send: its address can't receive email. Saving a draft to try it out is fine.", ""] : [];
if (page.platform) lines.push(`# ${page.platform.name} has its own route: use it first`, page.platform.note, page.platform.link ?? "Report it inside the app.", "Paste the letter into their form if it has room.", "");
if (found.length) lines.push("# Send to (found on the site)", ...found.map(x => "- " + x), "");
else if (!page.platform && guesses.length) lines.push("# Send to (likely addresses, NOT confirmed: say so)", ...guesses.slice(0, 5).map(g => `- ${g.address} (${g.why})`), "");
else if (page.hosted) lines.push(`# Send to`, `This page is hosted by ${page.hosted}, so an address can't be guessed. Look for a contact on the page itself.`, "");
lines.push("# Letter", "", "Subject: " + made.subject, "", made.body, "", "# Tell the user");
lines.push(...(made.laws.length ? made.laws.map(l => `- ${l.name}: ${l.gives} ${l.when} Source: ${l.source}`) : ["- No specific law fits these answers, so the letter asks and doesn't claim one."]));
lines.push(`- Reply date in the letter: ${longDate(made.deadline)}`, ...made.limits.map(x => "- " + x), "- This is a draft, not legal advice.");
console.log(lines.join("\n"));
