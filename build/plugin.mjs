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
const strip = x => x.replace(/^Subject: /, ""), extra = (o, starts) => w({ home: "in", own: true, ...o }).body.split(/\n+/).find(p => starts.test(p));
const text = `### The frame

Subject: ${strip(w({}).subject)} (ref. [code])

\`\`\`text
${date(w({}).body).replace("[link to the page]", "[link to the page]\nWhat to look for: [where the photo is on the page]. The image file is [its own address, if you know it]").replace(/$/, "\nReference: [code]").replace(why("noconsent"), "[one line for each reason, from the list below]").replace(only({}, /^I can be recognised/), "[the paragraph for where they live, from below]")}
\`\`\`

**The code** is \`UF-\` and five characters you make up from A to Z and 2 to 9, such as UF-7K2MP. Use the same one in the subject and the last line. It's how a reply gets found later.

If you add their name and profile to the request, put this between lines 2 and 3 and renumber: "${extra({ listing: true }, /name and profile/).replace(/^\d+\. /, "")}"

### Reasons

${Object.keys(REASONS).filter(r => !["mine"].includes(r)).map(r => `- \`${r}\`: ${why(r).slice(2)}`).join("\n")}

### Their own privacy policy

If you read it and it covers requests to erase personal data, add this after the law paragraph, with the link to the policy. It replaces "Please also treat this as a report under your own privacy policy and terms.", so take that sentence out:

${only({ home: "in", own: true, policy: "https://example.com/privacy" }, /^Your privacy policy covers/).split("\n")[0]}

### The law, by where they live

${parts.map(([n, o, s, d]) => `**${n}${n === "India" ? ", when the site hosts what other people post" : ""}.** Reply date: ${d}.\n\n${only(o, s)}`).join("\n\n")}

For someone in India whose photo was put up by the site itself, such as an employer or a school, use "Anywhere else".

In the GDPR text, keep only the grounds that match the reasons. Consent can only be withdrawn if they gave it before.`;
const file = R + "SKILL.md", [top] = readFileSync(file, "utf8").split("### The frame");
writeFileSync(file, top + text + "\n");
copyFileSync(R + "references/urgent.md", P + "chase-a-photo-request/references/urgent.md");
writeFileSync(R + "references/the-laws.md", `# What each law gives\n\n${Object.values(LAWS).map(l => `- **${l.name}.** ${l.gives} ${l.when} ${l.source}`).join("\n")}\n`);
