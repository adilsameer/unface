process.chdir(import.meta.dirname);
// Lists every sentence the site shows, once, in a fixed order. One per line, so each language file lines up with en.txt.
import { LAWS, PLACES, POSTED, REASONS, URGENT, WHO, readLink, lawsFor, write } from "../rules.js"; import { readFileSync, writeFileSync } from "fs";
const app = readFileSync("../app.js", "utf8"), rules = readFileSync("../rules.js", "utf8"), list = [], add = (...x) => x.forEach(s => { if (s && !list.includes(s)) list.push(s); });
const fixed = JSON.parse(readFileSync("static.json", "utf8"));
add(...fixed.page);
add(...Object.values(PLACES), ...Object.values(REASONS), ...Object.values(WHO));
const inside = src => [...src.matchAll(/(?:\bt|fail|details|celebrate|toast|\bb)\(((?:[^()"]|"(?:[^"\\]|\\.)*"|\([^()]*\))*)/g)].flatMap(m => [...m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(x => JSON.parse(`"${x[1]}"`))).filter(x => /[A-Z].*[a-z]/.test(x) && !/^(button|UF-|TEXTAREA)/.test(x) && x.length > 3 || ["Back", "Next", "Undo", "Copy"].includes(x));
add(...inside(app));
const platforms = rules.slice(rules.indexOf("const REPORT"), rules.indexOf("const HOSTED")); add("A search engine", ...[...platforms.matchAll(/"([^"]{45,})"/g)].map(m => m[1]).filter(x => !x.startsWith("http")));
add(...[...rules.slice(rules.indexOf("export function readLink"), rules.indexOf("const has")).matchAll(/error: "([^"]+)"/g)].map(m => m[1]));
add(...[...rules.slice(rules.indexOf("function limits")).matchAll(/"((?:[^"\\]|\\.){40,})"/g)].map(m => m[1]).filter(x => !x.startsWith("The letter points to their own privacy policy"))); // that one is only in the plugin
for (const u of Object.values(URGENT)) add(u.title, u.text, u.after, ...u.links.map(l => l[2]));
for (const l of Object.values(LAWS)) add(l.gives, l.when, l.next[0]);
add(...fixed.end);
add("Who put the photo up?", "It changes which rule fits.", ...Object.values(POSTED));
const todo = list; writeFileSync("i18n/en.txt", todo.join("\n") + "\n");
console.log(todo.length, "lines,", todo.join(" ").split(/\s+/).length, "words");
