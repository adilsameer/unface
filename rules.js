// The rules that turn someone's answers into a removal request.
// No network, no AI: the same answers always give the same letter.
// Law last checked: 24 December 2026.

export const CHECKED = "24 December 2026";

export const PLACES = {
  in: "India", eu: "European Union, Iceland, Liechtenstein or Norway", uk: "United Kingdom", ca_us: "United States: California",
  us: "United States: another state", br: "Brazil", ca: "Canada", au: "Australia", other: "Somewhere else",
};

export const REASONS = {
  noconsent: "I never agreed to it",
  changed: "I agreed before, but not any more",
  ads: "It's used to sell something",
  fake: "It's fake, edited or impersonates me",
  facesearch: "It's in a face search or AI database",
  child: "I was a child in it",
  wrong: "It's old or misleading",
  safety: "It puts me at risk",
  mine: "I took this photo",
  intimate: "It's a nude or sexual image",
};

export const WHO = { me: "Me, and I'm 18 or over", minor: "Me, and I'm under 18", child: "My child", other: "Someone who asked me to help" };

// Sites with their own route. Only links we have checked are listed; the rest get instructions instead.
const REPORT = "Open the post, use its Report option and choose the privacy or “it's me and I don't want it here” reason.";
export const PLATFORMS = [
  [["instagram.com", "threads.net", "threads.com"], "Instagram and Threads", "https://help.instagram.com/contact/1024543072377373", "Meta handles these through its own privacy form. You don't need an account."],
  [["facebook.com", "fb.com"], "Facebook", null, REPORT],
  [["youtube.com", "youtu.be"], "YouTube", "https://support.google.com/youtube/answer/142443", "YouTube has its own privacy complaint process."],
  [["x.com", "twitter.com"], "X", "https://help.x.com/rules-and-policies/personal-information", "X handles private photos through its own reports."],
  [["tiktok.com"], "TikTok", null, REPORT], [["reddit.com", "redd.it"], "Reddit", null, REPORT], [["linkedin.com"], "LinkedIn", null, REPORT],
  [["snapchat.com"], "Snapchat", null, REPORT], [["tumblr.com"], "Tumblr", null, REPORT], [["pinterest.com", "pin.it"], "Pinterest", null, REPORT],
  [["google.com", "bing.com", "yahoo.com", "duckduckgo.com"], "A search engine", "https://support.google.com/websearch/answer/3143948", "A search result only points to the photo. Open the result and use the link of the page the photo is on. This Google page covers what it will remove from its own results."],
  [["pimeyes.com"], "PimEyes", "https://pimeyes.com/en/opt-out-request-form", "PimEyes has a free opt-out form for adults. It asks for one photo per request, and an ID with details covered."],
  [["facecheck.id"], "FaceCheck.ID", "https://facecheck.id/en/RemoveMyPhotos", "FaceCheck.ID has a free removal page. It confirms it's you with a live selfie, or an ID with details covered."],
  [["lenso.ai"], "Lenso.ai", "https://lenso.ai/en/opt-out", "Lenso.ai has its own opt-out page. It asks for one clear photo with only you in it."],
  [["clearview.ai"], "Clearview AI", "https://www.clearview.ai/privacy-and-requests", "Clearview AI has forms for people who live in 13 US states, including California and Illinois."],
].map(([hosts, name, link, note]) => ({ hosts, name, link, note }));

export const HOSTED = ["blogspot.com", "wordpress.com", "github.io", "wixsite.com", "weebly.com", "substack.com", "medium.com", "webflow.io", "squarespace.com", "carrd.co", "netlify.app", "vercel.app", "pages.dev", "web.app", "notion.site"];
const TWO_PART = /\.(?:(?:co|org|net|ac|gov|me|ltd|plc|sch|nhs)\.uk|(?:co|net|org|gen|firm|ind|ac|edu|res|gov|nic)\.in|(?:com|net|org|gov|edu|art|blog)\.br|(?:com|net|org|edu|gov|id)\.au|(?:co|net|org|govt|ac)\.nz|(?:co|or|ne|ac|go)\.(?:jp|kr|id|th|il)|co\.za|com\.(?:mx|sg|tr|cn|hk|ar|my|pk|ng|ph|ua|tw|vn|eg|sa|co|pe|bd|np))$/;
const EU = "at be bg hr cy cz dk ee fi fr de gr hu ie it lv lt lu mt nl pl pt ro sk si es se is li no eu".split(" ");

export function readLink(text) {
  let raw = (text || "").trim();
  if (!raw) return { error: "Paste the web address of the page with your photo." };
  if (/\s/.test(raw)) return { error: "That has spaces in it. Copy the address straight from your browser's address bar." };
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) raw = "https://" + raw;
  let url; try { url = new URL(raw); } catch { return { error: "That doesn't look like a web address. It should look like https://example.com/page." }; }
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (!/^https?:$/.test(url.protocol) || !/\.[a-z][a-z0-9-]+$/.test(host) || url.username) return { error: "That doesn't look like a web address. It should look like https://example.com/page." };
  const hosted = HOSTED.find(h => host.endsWith("." + h));
  const parts = host.split("."), domain = hosted ? host : parts.slice(TWO_PART.test("." + host) ? -3 : -2).join(".");
  const platform = PLATFORMS.find(p => p.hosts.some(h => domain === h || host.endsWith("." + h))) || (/^(google|bing|yahoo)\./.test(domain) ? PLATFORMS.find(p => p.name === "A search engine") : null);
  const end = parts.at(-1), place = { uk: "uk", in: "in", br: "br", ca: "ca", au: "au", us: "us" }[end] || (EU.includes(end) ? "eu" : null);
  if (domain === "unface.tech" && /^\/practice\/[a-z]/.test(url.pathname)) return { url: url.href, host, domain: "northbridge-labs.example", hosted: null, platform: null, place: null, ending: ".example", practice: true }; // our made-up company
  return { url: url.href, host, domain, hosted, platform, place, ending: "." + end };
}

const has = (a, ...r) => r.some(x => a.reasons.includes(x));

// Who published it: "self" is the site's own page, "user" is somebody's post. It decides whether rules for hosting sites fit.
export const POSTED = { "": "I'm not sure", self: "The website itself, like a company, school or shop", user: "Someone who uses the site, like in a post or listing" };

export function lawsFor(a) {
  const from = (place, live) => a.home === place ? live : null, there = place => a.site === place ? "The website is based there" : null;
  const list = [];
  const eu = from("eu", "You live there") || there("eu"), uk = from("uk", "You live there") || there("uk");
  if (eu || uk) list.push({ id: "gdpr", eu, uk });
  if ((from("in", 1) || there("in")) && a.own !== true) list.push({ id: "india" }); // that rule is for sites hosting other people's posts
  if (a.home === "ca_us") list.push({ id: "ccpa" });
  if (from("br", 1) || there("br")) list.push({ id: "lgpd" });
  if (from("ca", 1) || there("ca")) list.push({ id: "pipeda" });
  if (from("au", 1) || there("au")) list.push({ id: "australia" });
  if (has(a, "intimate") && a.own !== true && (["us", "ca_us"].includes(a.home) || a.site === "us" || a.site === "unsure")) list.push({ id: "tida" });
  if (has(a, "mine") && a.owns) list.push({ id: "dmca" });
  return list;
}

export function addresses(link, a) {
  const d = link.domain, laws = lawsFor(a).map(l => l.id), out = [];
  if (link.hosted) return [];
  const add = (name, why) => { if (!out.some(o => o.address.startsWith(name + "@"))) out.push({ address: `${name}@${d}`, why }); };
  if (laws.includes("india")) add("grievance", "Grievance officer");
  if (laws.includes("tida") || has(a, "intimate", "fake")) add("abuse", "Abuse reports");
  add("privacy", "Privacy requests");
  if (laws.includes("gdpr") || laws.includes("lgpd")) add("dpo", "Data protection officer");
  if (laws.includes("dmca")) add("copyright", "Copyright notices");
  add("contact", "General contact"); add("support", "Support team"); add("admin", "Site administrator"); add("legal", "Legal team"); add("info", "General contact"); add("webmaster", "Whoever runs the site");
  return out.slice(0, 8);
}

const addMonth = d => { const n = new Date(d), day = n.getDate(); n.setDate(1); n.setMonth(n.getMonth() + 1); n.setDate(Math.min(day, new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate())); return n; };
const addDays = (d, k) => { const n = new Date(d); n.setDate(n.getDate() + k); return n; };
export const longDate = d => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const WAIT = { gdpr: addMonth, india: d => addDays(d, 7), ccpa: d => addDays(d, 45), lgpd: d => addDays(d, 15), pipeda: d => addDays(d, 30), australia: d => addDays(d, 30), tida: d => addDays(d, 2) };

export const URGENT = {
  minor: {
    title: "Please don't email this one",
    text: "Sexual images of anyone under 18 need a different route, even if you took them yourself. You haven't done anything wrong. Don't send, save or screenshot the image, not even as proof.",
    links: [
      ["Take It Down", "https://takeitdown.ncmec.org/", "A free service from NCMEC that helps stop sexual images taken before you were 18 from spreading. You can stay anonymous."],
      ["Internet Watch Foundation", "https://www.iwf.org.uk/", "Reports sexual images of children for removal, from the UK."],
      ["National Cyber Crime Portal, India", "https://cybercrime.gov.in/", "Or call 1930. In an emergency, call 112."],
    ],
    after: "If you're under 18, tell an adult you trust. If you're in danger now, call your local emergency number.",
  },
  adult: {
    title: "This kind of image has faster routes too",
    text: "Use them alongside your request. Never attach the image to an email.",
    links: [
      ["StopNCII", "https://stopncii.org/", "For images taken when you were 18 or over. It makes a fingerprint of the image on your device, so partner sites can block copies."],
      ["TakeItDown.ftc.gov", "https://takeitdown.ftc.gov/", "In the US, report a platform that ignores a valid request for 48 hours."],
      ["National Cyber Crime Portal, India", "https://cybercrime.gov.in/", "Or call 1930. In an emergency, call 112."],
      ["eSafety, Australia", "https://www.esafety.gov.au/report", "Can help get intimate images removed."],
    ],
    after: "If someone is threatening you with an image, keep the messages and contact the police.",
  },
};

export function urgentFor(a) { return !has(a, "intimate") ? null : ["minor", "child"].includes(a.who) || has(a, "child") ? "minor" : "adult"; }

// Who to complain to. Named in the letter, so they know what comes next.
const REGULATOR = { gdpr: "my data protection authority", india: "the Grievance Appellate Committee", ccpa: "the California Privacy Protection Agency", lgpd: "Brazil's data protection authority, the ANPD", pipeda: "the Office of the Privacy Commissioner of Canada", australia: "the Office of the Australian Information Commissioner", tida: "the Federal Trade Commission" };

// The second letter, for when the date passes with no answer.
export function remind(a, made, sent = new Date()) {
  const many = a.links.length > 1, week = addDays(made.deadline, 8);
  return { subject: `Second request: ${made.subject}`, body: ["Hello,", `On ${longDate(sent)} I asked you to take down ${many ? "photos" : "a photo"} from your website, and I haven't had an answer. My first email is below.`, `${many ? "They're" : "It's"} still here:\n${a.links.join("\n")}`, `Please remove ${many ? "them" : "it"} and reply by ${longDate(week)}.${made.regulator ? ` If you don't, I may send both emails to ${made.regulator}.` : ""}`, `Thank you,\n${(a.name || "").trim()}${a.email ? "\n" + a.email.trim() : ""}${a.ref ? `\nReference: ${a.ref}` : ""}`].join("\n\n") };
}

export function write(a, today = new Date()) {
  const me = a.who === "me" || a.who === "minor", v = (mine, theirs) => me ? mine : theirs;
  const laws = lawsFor(a), id = laws.map(l => l.id), on = x => id.includes(x), many = a.links.length > 1, it = many ? "them" : "it", photo = many ? "photos" : "photo";
  const deadline = laws.filter(l => WAIT[l.id]).map(l => WAIT[l.id](today)).sort((x, y) => x - y)[0] || addDays(today, 14);
  const p = [], person = (a.person || "").trim();

  const open = {
    me: `I'm the person shown in ${many ? "photos" : "a photo"} on your website. Please remove ${it}.`,
    minor: `I'm the person shown in ${many ? "photos" : "a photo"} on your website, and I'm under 18. Please remove ${it}.`,
    child: `I'm the parent or guardian of the child shown in ${many ? "photos" : "a photo"} on your website. On their behalf, please remove ${it}.`,
    other: `I'm writing for ${person || "someone"}, who is shown in ${many ? "photos" : "a photo"} on your website. They've asked me to have ${it} removed.`,
  }[a.who];
  p.push("Hello,", open);
  p.push(`Where ${many ? "they are" : "it is"}:\n${a.links.join("\n")}${a.about ? `\nWhat to look for: ${a.about.trim()}` : ""}`);

  const why = {
    noconsent: v("I never agreed to this being published.", "There was no permission to publish this."),
    changed: v("I agreed to this before. I'm withdrawing that consent now.", "They agreed to this before. That consent is now withdrawn."),
    ads: v("My image is being used to promote something without my permission.", "Their image is being used to promote something without permission."),
    fake: v("The image is fake, edited, or used to impersonate me.", "The image is fake, edited, or used to impersonate them."),
    facesearch: v("My face is being stored so that people can be searched for or identified.", "Their face is being stored so that people can be searched for or identified."),
    child: v("I was a child when this was taken.", "The person shown was a child when this was taken."),
    wrong: v("It's out of date, or gives a misleading picture of me.", "It's out of date, or gives a misleading picture of them."),
    safety: v("Keeping it online puts me at risk.", "Keeping it online puts them at risk."),
    mine: v("I took the photo, and I haven't given you permission to use it.", "The photo is being used without permission from the person who took it."),
    intimate: v("It's an intimate image of me, shared without my consent.", "It's an intimate image, shared without the consent of the person shown."),
  };
  p.push("Why:\n" + Object.keys(REASONS).filter(r => a.reasons.includes(r)).map(r => "- " + why[r]).concat(a.note ? "- " + a.note.trim() : []).join("\n"));

  const asks = [`Remove the ${photo} from your website, and delete the image ${many ? "files so their" : "file so its"} direct ${many ? "links stop" : "link stops"} working.`, "Delete any copies, thumbnails and cached versions you control."];
  if (has(a, "facesearch")) asks.push(`Delete any face template or other biometric data made from the ${photo}, and don't add ${v("me", "them")} again.`);
  if (on("gdpr")) asks.push(`Tell anyone you shared the ${photo} with that ${v("I've", "they've")} asked for ${it} to be erased.`);
  if (a.listing) asks.push(`Remove ${v("my", "their")} name and profile from the same page.`);
  asks.push(`Don't publish the ${photo} again, or pass ${it} to anyone else.`, "Reply to this email when it's done.");
  p.push("What I'm asking you to do:\n" + asks.map((x, i) => `${i + 1}. ${x}`).join("\n"));

  for (const l of laws) {
    if (l.id === "gdpr") {
      const name = l.eu && l.uk ? "the EU General Data Protection Regulation (GDPR) and the UK GDPR" : l.uk ? "the UK GDPR" : "the General Data Protection Regulation (GDPR)";
      const grounds = [];
      if (has(a, "changed")) grounds.push("17(1)(b), because consent is withdrawn");
      if (has(a, "wrong")) grounds.push("17(1)(a), because it's no longer needed");
      grounds.push(`17(1)(c), because ${v("I object", "they object")} under Article 21(1) to it being used${has(a, "safety") ? ", given the risk described above" : ""}`);
      if (has(a, "noconsent", "ads", "fake", "facesearch", "intimate", "child")) grounds.push(`17(1)(d), because ${v("I don't", "we don't")} believe there's a lawful basis for it`);
      p.push(`This is a request for erasure under Article 17 of ${name}, to the extent it applies to you. A ${many ? "photo" : "photo"} in which ${v("I", "someone")} can be recognised is ${v("my", "that person's")} personal data. The request relies on:\n${grounds.map(g => "- Article " + g).join("\n")}${has(a, "facesearch") ? "\nFace data used to identify someone is also biometric data, which has extra protection under Article 9." : ""}${has(a, "child") ? "\nRecital 65 gives particular weight to erasure where the person was a child at the time." : ""}\nArticle 12(3) asks you to respond without undue delay, and within one month at the latest.`);
    }
    if (l.id === "india") p.push(`If you're an intermediary under India's Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, please treat this as a complaint to your Grievance Officer under Rule 3(2). The content invades ${v("my", "the person's")} privacy (Rule 3(1)(b)(ii)), and this is a request to remove it. As amended in February 2026, Rule 3(2)(a)(i) asks you to acknowledge it within 24 hours and resolve it within 36 hours. For other complaints the limit is 7 days.${has(a, "fake", "intimate") ? ` For intimate images, impersonation and artificially morphed images, Rule 3(2)(b) asks you to remove or disable access within 2 hours.` : ""}`);
    if (l.id === "ccpa") p.push(`${v("I'm", "The person shown is")} a California resident. If the California Consumer Privacy Act applies to your business, please treat this as a request to delete ${v("my", "their")} personal information under Civil Code section 1798.105. The Act gives you 45 days to respond.${has(a, "ads") ? " Civil Code section 3344 also restricts using someone's likeness in advertising without their consent." : ""}`);
    if (l.id === "lgpd") p.push(`This is a request under Article 18 of Brazil's General Data Protection Law (LGPD, Law 13.709/2018), to the extent it applies to you. ${has(a, "changed") ? `Consent is withdrawn (Article 18, IX), and ${v("I ask", "we ask")} you to delete the data that relied on it (Article 18, VI).` : `${v("I ask", "We ask")} you to delete personal data that is unnecessary, excessive or handled unlawfully (Article 18, IV).`} Under Article 18, paragraph 5, there is no charge for this request.`);
    if (l.id === "pipeda") p.push(`If Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) applies to you, ${v("I don't consent", "the person shown doesn't consent")} to this use or disclosure of ${v("my", "their")} image, and any earlier consent is withdrawn (Schedule 1, principle 4.3).`);
    if (l.id === "australia") p.push(`If Australia's Privacy Act 1988 applies to you, a photo that identifies ${v("me", "someone")} is personal information. ${v("I don't", "The person shown doesn't")} agree to this use or disclosure (Australian Privacy Principle 6). Please remove it and destroy any copy you no longer need (Principle 11).`);
    if (l.id === "tida") p.push(`If you're a covered platform under the US TAKE IT DOWN Act, this is a removal request under section 3. ${v("I am", "The person I'm writing for is")} identifiable in the image at the address above. I have a good faith belief that it was published without ${v("my", "their")} consent. The Act requires you to remove it, and known identical copies, within 48 hours.`);
    if (l.id === "dmca") p.push(`Copyright notice (17 U.S.C. 512(c)(3)): I took the ${photo} at the ${many ? "addresses" : "address"} above and I own the copyright. I have a good faith belief that this use is not authorised by the copyright owner, its agent or the law. The information in this notice is accurate and, under penalty of perjury, I am the copyright owner or authorised to act for the owner.`);
  }
  if (!laws.length) p.push(`${v("I can", "The person shown can")} be recognised in the ${photo}, and ${v("I don't", "they don't")} want ${it} on your website. ${a.policy ? "" : "Please also treat this as a report under your own privacy policy and terms."}`.trim());
  if (a.policy) p.push(`Your privacy policy covers requests to erase personal data. Please treat this email as one.\n${a.policy}`);

  const proof = a.who === "child" ? " I can also show that I'm their parent or guardian." : a.who === "other" ? " I can also send proof that they've asked me to act for them." : "";
  p.push((a.attach
    ? "I've attached an ID with the details you don't need covered up. Please use it only to confirm who I am, then delete it."
    : "If you need to confirm who I am, tell me what you need and why. Please ask only for what's necessary.") + proof);
  const body = laws.map(l => l.id === "gdpr" && a.home === "uk" ? "the Information Commissioner's Office" : REGULATOR[l.id]).find(Boolean), maybe = a.own === "unsure" && body === REGULATOR.india;
  p.push(`Please reply by ${longDate(deadline)}. If you think you can keep the ${photo} online, tell me the legal reason in writing.${maybe ? ` If those rules cover you and I don't hear from you by then, I may complain to ${body}.` : body ? ` If I don't hear from you by then, I may complain to ${body}.` : ""}`);
  p.push("If this isn't yours to deal with, please pass it to whoever handles privacy or legal requests.");
  const sign = (a.name || "").trim();
  p.push(`Thank you,\n${on("tida") || on("dmca") ? "/s/ " : ""}${sign}${a.email ? "\n" + a.email.trim() : ""}${a.ref ? `\nReference: ${a.ref}` : ""}`);

  const title = on("tida") ? `Urgent: TAKE IT DOWN Act removal request for ${a.domain}` : on("gdpr") ? `Erasure request (Article 17 GDPR): ${photo} on ${a.domain}` : on("india") && !maybe ? `Complaint to the Grievance Officer: remove ${photo} from ${a.domain}` : on("dmca") ? `Copyright notice and removal request: ${photo} on ${a.domain}` : `Please remove ${many ? "photos of" : "a photo of"} ${v("me", a.who === "child" ? "my child" : "someone I'm helping")} from ${a.domain}`;
  const subject = title + (a.ref ? ` (ref. ${a.ref})` : "");
  return { subject, body: p.join("\n\n"), regulator: maybe ? null : body, laws: laws.map(l => ({ ...LAWS[l.id], id: l.id })), deadline, limits: limits(a, id) };
}

// What each law is, in plain words, with the official page.
export const LAWS = {
  gdpr: { name: "GDPR, Article 17", gives: "The right to ask for personal data to be erased, including a photo that identifies you.", when: "One month to respond. They can add two more if it's complex, but must tell you.", source: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", next: ["Complain to a data protection authority", "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"] },
  india: { name: "IT Rules, 2021, Rule 3(2)", gives: "The right to complain to a site's Grievance Officer. It covers sites that host what other people post.", when: "24 hours to acknowledge. 36 hours to settle a request to remove something that invades your privacy, 7 days for other complaints. 2 hours for intimate, morphed or impersonating images.", source: "https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf", next: ["Appeal to the Grievance Appellate Committee within 30 days", "https://gac.gov.in/"] },
  ccpa: { name: "California Consumer Privacy Act", gives: "The right to ask larger businesses to delete personal information they collected from you.", when: "45 days to respond. They can add 45 more if they tell you.", source: "https://oag.ca.gov/privacy/ccpa", next: ["Complain to the California Privacy Protection Agency", "https://cppa.ca.gov/"] },
  lgpd: { name: "LGPD, Article 18", gives: "The right to have unnecessary, excessive or unlawfully handled personal data deleted.", when: "The law sets no fixed deadline for deletion. We suggest 15 days.", source: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", next: ["Send a petition to the ANPD", "https://www.gov.br/pt-br/servicos/abrir-requerimento-relacionado-a-lgpd"] },
  pipeda: { name: "PIPEDA, principle 4.3", gives: "The right to withdraw consent for how a business uses your personal information, within some limits.", when: "The law sets no fixed deadline for removal. We suggest 30 days.", source: "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/", next: ["Complain to the Privacy Commissioner", "https://www.priv.gc.ca/en/report-a-concern/"] },
  australia: { name: "Privacy Act 1988", gives: "Limits on how covered organisations use your personal information. There's no general right to erasure.", when: "Give them 30 days before you complain.", source: "https://www.oaic.gov.au/privacy/your-privacy-rights/social-media-and-online-privacy/photos-and-videos", next: ["Complain to the OAIC", "https://www.oaic.gov.au/privacy/privacy-complaints"] },
  tida: { name: "TAKE IT DOWN Act, section 3", gives: "The right to have intimate images shared without consent removed from US platforms that host users' posts. It covers AI fakes too.", when: "48 hours after a valid request.", source: "https://www.ftc.gov/business-guidance/resources/complying-take-it-down-act", next: ["Report a platform that ignores you to the FTC", "https://takeitdown.ftc.gov/"] },
  dmca: { name: "US copyright law, section 512", gives: "If you took the photo, a way to have it taken down as a copyright owner.", when: "“Expeditiously”, with no set number of days.", source: "https://www.copyright.gov/512/", next: ["Find a site's copyright contact", "https://www.copyright.gov/dmca-directory/"] },
};

function limits(a, id) {
  const out = ["They can say no. News reporting, public interest, legal duties and court cases are common reasons."];
  if (id.includes("india")) out.push("India's newer data protection law also has a right to erasure, but it isn't expected to start until May 2027. That's why this letter uses the IT Rules.");
  if (a.own === true && (a.home === "in" || a.site === "in")) out.push("The site put this photo up itself, so India's IT Rules don't fit: they're for sites that host what other people post. India's newer data protection law has a right to erasure, but it isn't expected to start until May 2027. Until then this is a request, not a demand.");
  if (a.own === "unsure" && id.includes("india")) out.push("If the website put this photo up itself, India's IT Rules may not cover it. The letter allows for that.");
  if (a.policy) out.push("The letter points to their own privacy policy. That isn't a law, but it's fair to quote it back if they refuse. Read the exact words first: some policies only promise this to people with an account.");
  if (id.includes("ccpa")) out.push("California's law covers larger businesses, and leaves out a lot of publicly available information.");
  if (a.home === "us" && !id.some(x => ["gdpr", "india", "lgpd", "pipeda", "australia", "tida", "dmca"].includes(x))) out.push("Most US states don't give you a general right to have a photo removed, so this letter asks rather than demands.");
  if (id.includes("australia")) out.push("Many small Australian businesses aren't covered by the Privacy Act.");
  if (id.includes("dmca")) out.push("The copyright notice is made under penalty of perjury. Take it out if you're not certain you own the photo. A selfie is usually yours; a photo someone else took of you usually isn't.");
  if (!id.length && a.home !== "us" && a.home !== "in") out.push("We don't have specific rules for your country yet, so this is a clear, polite request. A local lawyer can tell you which law helps you.");
  return out;
}
