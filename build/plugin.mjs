process.chdir(import.meta.dirname);
// Writes the plugin's letter texts, laws and official forms from the website's rules. The plugin itself is only text.
import { execFileSync } from "child_process"; import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "fs"; import { tmpdir } from "os";
import { HOSTED, LAWS, PLATFORMS, REASONS, write } from "../rules.js"; import { DAYS, voice } from "./parts.mjs";
const P = "../plugin/skills/", R = P + "remove-my-photo/", C = P + "chase-a-photo-request/", box = t => "```text\n" + t + "\n```", cut = (file, mark) => readFileSync(file, "utf8").split(mark)[0];
mkdirSync(C + "references", { recursive: true });

const sample = write({ who: "me", home: "in", own: true, listing: true, links: ["[link to the page]"], domain: "[website]", about: "[where the photo is on the page]. The image file is [its own address]", reasons: ["wrong"], note: "[one short, true sentence from the user, such as when they left]", policy: "[link to their privacy policy]", site: "unsure", name: "[Your name]", email: "[Your email]", ref: "[code]" });
const me = voice("me"), letter = `Subject: ${sample.subject}\n\n${sample.body.replace(/Please reply by .*?\. If/, "Please reply by [date]. If").replace(me.reasons.wrong, "- [the reason line, copied from Reasons below]")}`;
const reasons = v => Object.keys(REASONS).map(r => `- \`${r}\`: ${v.reasons[r].slice(2)}`).join("\n");
const block = (v, id, title, when, more = "") => `### ${title}\n\n${when}\n\n- **Subject:** ${v.law[id].subject} (ref. [code])\n- **Reply date:** ${DAYS[id]} from today\n${more}${v.law[id].end ? `- **Last sentence of the "Please reply by" paragraph:** ${v.law[id].end}\n` : ""}- **Paragraph:**\n\n${box(v.law[id].text)}`;
const gdpr = v => { const g = v.gdpr; return `### Europe and the UK

Use this if they live in the EU, Iceland, Liechtenstein, Norway or the UK, or if the website is based in one of them.

- **Subject:** ${v.law.gdpr.subject} (ref. [code])
- **Reply date:** one month from today
- **Extra request:** ${v.share}
- **Last sentence of the "Please reply by" paragraph:** ${v.law.gdpr.end} If they live in the UK, write this instead: ${v.law.uk.end}
- **Paragraph:**

${box(`${g.first}\n[the lines that fit, from the table below, in this order]\n${g.last}`)}

For the UK, write "the UK GDPR" in place of "the General Data Protection Regulation (GDPR)". If both the EU and the UK fit, write "the EU General Data Protection Regulation (GDPR) and the UK GDPR".

| If this is true | Add this line |
|---|---|
| \`changed\` | ${g.changed} |
| \`wrong\` | ${g.wrong} |
| Always | ${g.object} |
| \`safety\` | Use this in place of the line above: ${g.risk} |
| \`noconsent\`, \`ads\`, \`fake\`, \`facesearch\`, \`intimate\` or \`child\` | ${g.basis} |
| \`facesearch\` | ${g.face} |
| \`child\` | ${g.child} |`; };
const laws = v => [gdpr(v),
  block(v, "india", "India, when the site hosts what other people post", "Use this if they live in India or the website is based there, and a user of the site put the photo up. If you can't tell who put it up, use it too, but keep the plain subject and end with this instead: " + v.unsure + " If the site put the photo up itself, leave this law out.") + `\n\nFor \`fake\` or \`intimate\`, add this at the end of the paragraph: ${v.india2h}`,
  block(v, "ccpa", "California", "Use this only if they live there. Keep the plain subject.") + `\n\nFor \`ads\`, add this at the end of the paragraph: ${v.ccpaAds}`,
  block(v, "lgpd", "Brazil", "Use this if they live in Brazil or the website is based there. Keep the plain subject.") + `\n\nFor \`changed\`, use this paragraph instead:\n\n${box(v.lgpdChanged)}`,
  block(v, "pipeda", "Canada", "Use this if they live in Canada or the website is based there. Keep the plain subject."),
  block(v, "australia", "Australia", "Use this if they live in Australia or the website is based there. Keep the plain subject."),
  block(v, "tida", "United States, nude or sexual images only", "Use this for `intimate`, if they live in the US, or the website is based there, or you don't know where it's based. Not for a page the site put up itself. Write `/s/` before their name at the end."),
  block(v, "dmca", "They took the photo themselves", "Use this only if they say they took it and are certain they own it, because it's a statement made under penalty of perjury. Ask first. Write `/s/` before their name at the end.")].join("\n\n");
const plain = t => t.replace(/- \*\*Subject:\*\* Please remove[^\n]*\n/g, "");   // these keep the letter's own subject

writeFileSync(R + "SKILL.md", cut(R + "SKILL.md", "## The whole letter") + `## The whole letter

${box(letter)}

This is the letter for a page the site put up itself, when its privacy policy covers erasure requests and no law below fits.

## Change only what fits

- **[code]:** \`UF-\`, then the first three letters of the website's name in capitals, then today's day of the month in two digits. Work it out each time. The same code goes in the subject and the last line. It's how a reply gets found later.
- **[date]:** 14 days from today, unless a law below gives another date.
- **Request 3, their name and profile:** take it out and renumber if they want to keep those, or if there's no name next to the photo.
- **No privacy policy, or it says nothing about erasure:** take out that sentence and its link. If no law fits either, put this after "I don't want it on your website.": ${me.report}
- **No second sentence from the user:** leave that line out.
- **More than one reason:** one line each, in the order of the list below.
- **More than one photo or page on the same site:** list every link, one per line, and make the words plural all the way through: "photos", "them", "Where they are", "image files", "their direct links".
- **\`facesearch\`:** add this as request 3 and renumber: ${me.face}
- **A law fits:** swap the paragraph that starts "I can be recognised" for the law's paragraph, and use its subject, reply date and last sentence. An extra request goes after request 2, and after the \`facesearch\` one.
- **More than one law fits:** use every paragraph, in the order below. Take the subject from the first of these that fits: United States, Europe and the UK, India, their own photo. Use the earliest reply date, and only the first last sentence.
- **Under 18, their child, or someone they're helping:** use the wording in \`references/for-someone-else.md\`.

## Reasons

${reasons(me)}

## Laws

If none of these fits, the letter stays as it is. That includes anyone in India whose photo was put up by the site itself, such as an employer, a school or a shop.

${plain(laws(me))}
`);

const other = (who, title, note) => { const v = voice(who); return `## ${title}\n\n${note}- **First sentence:** ${v.open}\n- **Subject, when no law gives one:** ${v.subject} (ref. [code])\n- **Request about the name and profile:** ${v.listing}\n- **\`facesearch\` request:** ${v.face}\n- **The paragraph about proof:** ${v.confirm}\n- **When no law fits:** ${v.nolaw}\n\n**Reasons**\n\n${reasons(v)}\n\n${plain(laws(v)).replace(/^### /gm, "### " + (who === "child" ? "Their child: " : "Someone else: "))}`; };
writeFileSync(R + "references/for-someone-else.md", `# When the letter isn't about the user as an adult

Start from the whole letter in \`SKILL.md\` and follow the same steps. Use these words in place of the ones there.

## The user is under 18

Only the first sentence changes: ${voice("minor").open}

If the image is nude or sexual, stop and read \`urgent.md\`. Don't write a letter.

${other("child", "Their child", "The user must be the parent or guardian.\n\n")}

${other("other", "Someone who asked for their help", "Ask for that person's name, and make sure they asked for this.\n\n")}
`);
writeFileSync(R + "references/the-laws.md", `# What each law gives\n\nTell the user the line for the law you used.\n\n${Object.values(LAWS).map(l => `- **${l.name}.** ${l.gives} ${l.when} ${l.source}`).join("\n")}\n`);
writeFileSync(R + "references/official-forms.md", `# Sites with their own route

If the page is on one of these, send the user there first. The letter is then text to paste into the form.

| Site | Where | Good to know |
|---|---|---|
${PLATFORMS.map(p => `| ${p.name} (${p.hosts.join(", ")}) | ${p.link ?? "Inside the app or site"} | ${p.note} |`).join("\n")}

**Hosted pages.** On ${HOSTED.join(", ")} the page belongs to one of the host's users. Don't guess an address at the host. Look for a contact on the page itself, or use the host's own report form.
`);
copyFileSync(R + "references/urgent.md", C + "references/urgent.md");

// The follow-up texts come from tools/case.mjs, with the sample details turned into blanks.
const tmp = mkdtempSync(tmpdir() + "/unface-") + "/case.json", at = (page, file) => ({ at: "2001-03-04T10:00:00Z", page, file });
const follow = o => {
  writeFileSync(tmp, JSON.stringify({ letter: { links: ["https://www.sitename.example/page"], who: "me", reasons: ["wrong"], home: "in", own: true, ref: "UF-ZZZZZ" }, image: "https://www.sitename.example/file.jpg", sent: "2001-02-03", today: "2001-03-04", ...o }));
  const out = execFileSync("node", ["tools/case.mjs", "next", tmp], { encoding: "utf8" }); let t = out.slice(out.indexOf("# Text\n") + 8).split("\n# Look again")[0].trim();
  for (const [a, b] of Object.entries({ "https://www.sitename.example/page": "[link to the page]", "https://www.sitename.example/file.jpg": "[address of the image file]", "sitename.example": "[website]", "UF-ZZZZZ": "[the code from their first letter]", "17 February 2001": "[the reply date in that letter]", "3 February 2001": "[the day they sent the first letter]", "12 March 2001": "[8 days from today]", "20 February 2001": "[the day they replied]", "25 February 2001": "[the day they sent the second letter]", "4 March 2001": "[today]", "THEIR REASON": "[their exact words]" })) t = t.replaceAll(a, b);
  if (/2001|sitename|ZZZZ/.test(t)) throw new Error("a blank is missing: " + t); return box(t);
};
writeFileSync(C + "SKILL.md", cut(C + "SKILL.md", "### The date passed and they never replied") + `### The date passed and they never replied

${follow({ checks: [at("there", "there")] })}

If the first letter named who they may complain to, add this after "reply by [8 days from today].": If you don't, I may send both emails to [that office].

### They agreed, but the photo is still up

${follow({ reply: "agreed", checks: [at("there", "there")] })}

### It's off the page, but the image file still opens

${follow({ checks: [at("gone", "there")] })}

### A complaint, when they refused or both dates passed

${follow({ second: "2001-02-25", reply: "refused", reply_date: "2001-02-20", reply_said: "THEIR REASON", checks: [at("there", "there")] })}

In the complaint, keep the events in date order. Take out the line about the second letter if there wasn't one. If they never answered, replace the line about their reply with "- I haven't had an answer." If the first letter named a law, add a paragraph after "What happened" that starts with "Law I relied on" and names it.
`);
