process.chdir(import.meta.dirname);
// Writes the fallback letter text for the plugin from the same rules, and copies the rules in.
import { write, LAWS, REASONS } from "../rules.js"; import { writeFileSync, copyFileSync, readFileSync, mkdirSync } from "fs"; mkdirSync("../plugin/skills/chase-a-photo-request/references", { recursive: true });
const P = "../plugin/skills/", R = P + "remove-my-photo/";
copyFileSync("../rules.js", R + "scripts/rules.mjs"); for (const f of ["rules.mjs", "letter.mjs", "case.mjs"]) copyFileSync(R + "scripts/" + f, P + "chase-a-photo-request/scripts/" + f);
const base = { who: "me", links: ["[link to the page]"], domain: "[website]", about: "", reasons: ["noconsent"], home: "other", site: "unsure", name: "[Your name]", email: "[Your email]" };
const w = o => write({ ...base, ...o }), only = (o, starts) => w(o).body.split("\n\n").find(p => starts.test(p));
const date = t => t.replace(/Please reply by .*?\. If/, "Please reply by [date]. If");
const why = r => only({ reasons: [r] }, /^Why:/).split("\n")[1];
const parts = [["India", { home: "in" }, /^If you're an intermediary/, "7 days (36 hours is the rule for privacy complaints)"], ["EU, Iceland, Liechtenstein or Norway", { home: "eu", reasons: ["changed", "noconsent"] }, /^This is a request for erasure/, "one month"], ["United Kingdom", { home: "uk", reasons: ["changed", "noconsent"] }, /^This is a request for erasure/, "one month"], ["California", { home: "ca_us" }, /California resident/, "45 days"], ["Brazil", { home: "br" }, /^This is a request under Article 18/, "15 days (the law sets none)"], ["Canada", { home: "ca" }, /^If Canada's/, "30 days (the law sets none)"], ["Australia", { home: "au" }, /^If Australia's/, "30 days"], ["US, intimate images only", { home: "us", reasons: ["intimate"] }, /^If you're a covered platform/, "2 days"], ["Anywhere else", {}, /^I can be recognised/, "14 days"]];
// The letter also goes inside SKILL.md itself: some assistants can't run the script, and don't open a second file.
const CODE = "[code]", whole = w({ home: "in", own: true, listing: true, links: ["[link to the page]"], about: "[where the photo is on the page]. The image file is [its own address]", reasons: ["wrong"], note: "[one short, true sentence from the user, such as when they left]", policy: "https://policy.example", ref: CODE });
const letter = date(whole.body).replace(why("wrong"), "- [the reason line, copied from Reasons below]").replace("https://policy.example", "[link to their privacy policy]");
const lawless = only({ home: "in", own: true, policy: "https://policy.example" }, /^I can be recognised/), report = only({}, /^I can be recognised/).replace(lawless + " ", "");
const text = `### The whole letter

\`\`\`text
Subject: ${whole.subject}

${letter}
\`\`\`

This is the letter for a page the site put up itself, when its privacy policy covers erasure requests. Change only these things:

- **[code]:** \`UF-\`, then the first three letters of the website's name in capitals, then today's day of the month in two digits. Work it out each time. The same code goes in the subject and the last line. It's how a reply gets found later.
- **Line 3, their name and profile:** take it out and renumber if they want to keep those, or if there's no name next to the photo.
- **No privacy policy, or it says nothing about erasure:** replace that sentence and its link with "${report}"
- **A law fits (see the list below):** replace "${lawless}" with that law's paragraph, and use its reply date. Keep the privacy policy sentence if their policy covers erasure.
- **No sentence from the user for the second reason:** leave that line out.
- **More than one reason:** one line each, word for word.

The reply date is 14 days from today, unless the law below gives another one.

### Reasons

${Object.keys(REASONS).filter(r => !["mine"].includes(r)).map(r => `- \`${r}\`: ${why(r).slice(2)}`).join("\n")}

### The law, by where they live

${parts.filter(([n]) => n !== "Anywhere else").map(([n, o, s, d]) => `**${n}${n === "India" ? ", only when the site hosts what other people post" : ""}.** Reply date: ${d}.\n\n${only(o, s)}`).join("\n\n")}

**Anywhere else, and in India when the site put the photo up itself** (an employer, a school, a shop): no law. Use the whole letter as it is.

In the GDPR text, keep only the grounds that match the reasons. Consent can only be withdrawn if they gave it before.`;
const file = R + "SKILL.md", [top] = readFileSync(file, "utf8").split("### The whole letter");
writeFileSync(file, top + text + "\n");
copyFileSync(R + "references/urgent.md", P + "chase-a-photo-request/references/urgent.md");
writeFileSync(R + "references/the-laws.md", `# What each law gives\n\n${Object.values(LAWS).map(l => `- **${l.name}.** ${l.gives} ${l.when} ${l.source}`).join("\n")}\n`);

// The follow-up texts, taken from what case.mjs writes, with the sample details turned into blanks.
import { execFileSync } from "child_process"; import { mkdtempSync } from "fs"; import { tmpdir } from "os";
const tmp = mkdtempSync(tmpdir() + "/unface-") + "/case.json", at = (day, page, file) => ({ at: day + "T10:00:00Z", page, file });
const follow = o => {
  writeFileSync(tmp, JSON.stringify({ letter: { links: ["https://www.sitename.example/page"], who: "me", reasons: ["wrong"], home: "in", own: true, ref: "UF-ZZZZZ" }, image: "https://www.sitename.example/file.jpg", sent: "2001-02-03", today: "2001-03-04", ...o }));
  const out = execFileSync("node", [P + "chase-a-photo-request/scripts/case.mjs", "next", tmp], { encoding: "utf8" }), text = out.slice(out.indexOf("# Text\n") + 8).split("\n# Look again")[0].trim();
  const blanks = { "https://www.sitename.example/page": "[link to the page]", "https://www.sitename.example/file.jpg": "[address of the image file]", "sitename.example": "[website]", "UF-ZZZZZ": "[the code from their first letter]", "17 February 2001": "[the reply date in that letter]", "3 February 2001": "[the day they sent the first letter]", "12 March 2001": "[8 days from today]", "20 February 2001": "[the day they replied]", "25 February 2001": "[the day they sent the second letter]", "4 March 2001": "[today]", "THEIR REASON": "[their exact words]" };
  let t = text; for (const [a, b] of Object.entries(blanks)) t = t.replaceAll(a, b); if (/2001|sitename|ZZZZ/.test(t)) throw new Error("a blank is missing: " + t); return "```text\n" + t + "\n```";
};
const chase = P + "chase-a-photo-request/SKILL.md", [first] = readFileSync(chase, "utf8").split("### The date passed and they never replied");
writeFileSync(chase, first + `### The date passed and they never replied

${follow({ checks: [at("2001-03-04", "there", "there")] })}

### They agreed, but the photo is still up

${follow({ reply: "agreed", checks: [at("2001-03-04", "there", "there")] })}

### It's off the page, but the image file still opens

${follow({ checks: [at("2001-03-04", "gone", "there")] })}

### A complaint, when they refused or both dates passed

${follow({ second: "2001-02-25", reply: "refused", reply_date: "2001-02-20", reply_said: "THEIR REASON", checks: [at("2001-03-04", "there", "there")] })}

In the complaint, take out the line about the second letter if there wasn't one. If they never answered, replace the line about their reply with "- I haven't had an answer." If a law was named in the first letter, add it in its own paragraph after "What happened", starting with "Law I relied on".
`);
