// The only thing this site ever reports: "a page was opened" or "a letter was finished".
// With a page view it also says which site you came from: its name only, never the page.
// It goes to GoatCounter as a tiny image request. No cookies, no names, no links, no answers.
// It stays quiet if your browser asks sites not to track you.
{
  const code = document.currentScript.dataset.code, quiet = navigator.globalPrivacyControl || navigator.doNotTrack === "1" || /^(localhost|127\.)/.test(location.hostname) && !window.countTest;
  // "?from=reel1" on a link we post ourselves, or else the other site's name
  const from = () => { const tag = new URLSearchParams(location.search).get("from"); if (/^[a-z0-9-]{1,20}$/.test(tag || "")) return tag; try { const u = new URL(document.referrer); return u.host === location.host ? "" : u.origin; } catch { return ""; } };
  const send = (path, event) => { if (code && !quiet) new Image().src = `https://${code}.goatcounter.com/count?p=${encodeURIComponent(path)}${event ? "&e=true" : `&r=${encodeURIComponent(from())}`}`; };
  window.count = what => send(what, true);
  // the guides about intimate images, fake nudes, blackmail and bullying are never counted
  if (!/intimate|fake-nudes|blackmailed|cyberbullying/.test(location.pathname)) send(location.pathname.replace(/index\.html$/, ""), false);
}
