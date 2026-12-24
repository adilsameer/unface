process.chdir(import.meta.dirname);
import { write, LAWS, CHECKED } from "../rules.js";
import { writeFileSync } from "fs";
const base = { who: "me", links: ["[link to the page]"], domain: "[website]", about: "", reasons: ["noconsent"], home: "other", site: "unsure", name: "[Your name]", email: "[Your email]" };
const make = o => { const w = write({ ...base, ...o }); return { subject: w.subject, body: w.body.replace(/Please reply by .*?\. If/, "Please reply by [date]. If") }; };
writeFileSync("letters.json", JSON.stringify({ laws: LAWS, checked: CHECKED, plain: make({}), gdpr: make({ home: "eu", reasons: ["changed"] }), uk: make({ home: "uk" }), india: make({ home: "in" }), work: make({ home: "eu", reasons: ["changed", "wrong"] }) }, null, 1));
