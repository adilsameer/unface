process.chdir(import.meta.dirname);
// Writes the fallback letter text for the plugin from the same rules, and copies the rules in.
import { write, LAWS, REASONS } from "../rules.js"; import { writeFileSync, copyFileSync } from "fs";
const P = "../plugin/skills/", R = P + "remove-my-photo/";
copyFileSync("../rules.js", R + "scripts/rules.mjs"); for (const f of ["rules.mjs", "letter.mjs"]) copyFileSync(R + "scripts/" + f, P + "chase-a-photo-request/scripts/" + f);
const base = { who: "me", links: ["[link to the page]"], domain: "[website]", about: "", reasons: ["noconsent"], home: "other", site: "unsure", name: "[Your name]", email: "[Your email]" };
const w = o => write({ ...base, ...o }), only = (o, starts) => w(o).body.split("\n\n").find(p => starts.test(p));
const date = t => t.replace(/Please reply by .*?\. If/, "Please reply by [date]. If");
const why = r => only({ reasons: [r] }, /^Why:/).split("\n")[1];
const parts = [["India", { home: "in" }, /^If you're an intermediary/, "7 days (36 hours is the rule for privacy complaints)"], ["EU, Iceland, Liechtenstein or Norway", { home: "eu", reasons: ["changed", "noconsent"] }, /^This is a request for erasure/, "one month"], ["United Kingdom", { home: "uk", reasons: ["changed", "noconsent"] }, /^This is a request for erasure/, "one month"], ["California", { home: "ca_us" }, /California resident/, "45 days"], ["Brazil", { home: "br" }, /^This is a request under Article 18/, "15 days (the law sets none)"], ["Canada", { home: "ca" }, /^If Canada's/, "30 days (the law sets none)"], ["Australia", { home: "au" }, /^If Australia's/, "30 days"], ["US, intimate images only", { home: "us", reasons: ["intimate"] }, /^If you're a covered platform/, "2 days"], ["Anywhere else", {}, /^I can be recognised/, "14 days"]];
writeFileSync(R + "references/letter-text.md", `# The letter, in parts

Use this only when \`scripts/letter.mjs\` can't run. It's made from the same rules. Copy the wording exactly, use only the parts that fit, and add nothing else. These lines are written for someone asking about themselves. If they're helping someone else, change "I" and "me" to match.

## The frame

Subject: ${w({}).subject}

\`\`\`text
${date(w({}).body).replace(why("noconsent"), "[one line for each reason, from the list below]").replace(only({}, /^I can be recognised/), "[the paragraph for where they live, from below]")}
\`\`\`

## Reasons

${Object.keys(REASONS).filter(r => !["mine"].includes(r)).map(r => `- \`${r}\`: ${why(r).slice(2)}`).join("\n")}

## The law, by where they live

${parts.map(([n, o, s, d]) => `### ${n}\n\nReply date: ${d}.\n\n${only(o, s)}`).join("\n\n")}

In the GDPR text, keep only the grounds that match the reasons. Consent can only be withdrawn if they gave it before.

## What each law gives

${Object.values(LAWS).map(l => `- **${l.name}.** ${l.gives} ${l.when} ${l.source}`).join("\n")}
`);
