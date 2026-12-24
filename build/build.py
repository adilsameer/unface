# Builds every page. Run: node export.mjs && python3 build.py && node plugin.mjs && python3 check.py
import os,sys;os.chdir(os.path.dirname(os.path.abspath(__file__)));S=os.path.dirname(os.getcwd())+"/"
import json,re,html,os,shutil,sys
from guides import G
import langs
SITE="https://www.unface.tech/";DAY="2026-12-24";SHOWN="24 December 2026"
D=json.load(open("letters.json"));LAWS=D["laws"];BY={g["slug"]:g for g in G}
E=html.escape
CODE=os.environ.get("COUNTER","unface")    # the GoatCounter account name. COUNTER= (empty) builds the site with no counter at all.
HOST=f" https://{CODE}.goatcounter.com/count" if CODE else ""
def counter(R): return f'<script src="{R}count.js" data-code="{CODE}" defer></script>\n' if CODE else ""
where={"gdpr":"Europe and the UK","india":"India","ccpa":"California","lgpd":"Brazil","pipeda":"Canada","australia":"Australia","tida":"United States, intimate images","dmca":"Anywhere, if you took the photo"}
home=open(S+"index.html").read()
LOGO=re.search(r'<svg viewBox="20 -780 3720 800".*?</svg>',home,re.S).group(0)
U="M267 10Q196 10 143 -14Q90 -38 61 -94Q32 -150 32 -244V-544H253V-284Q253 -247 260.5 -217.5Q268 -188 288.5 -171.5Q309 -155 346 -155Q382 -155 407 -170Q432 -185 445.5 -212Q459 -239 459 -273V-544H680V0H468L459 -79H450Q427 -39 376.5 -14.5Q326 10 267 10Z"
FACE=f'<svg class="face" id="face" viewBox="10 -800 692 822" aria-hidden="true"><path d="{U}"/><g><circle cx="226" cy="-690" r="97"/><circle class="pupil" cx="226" cy="-690" r="40"/></g><g><circle cx="485" cy="-690" r="97"/><circle class="pupil" cx="485" cy="-690" r="40"/></g></svg>'
CSP="""<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:HOSTS; connect-src 'self'; form-action 'none'; base-uri 'none'; manifest-src 'self'">"""
CSP=CSP.replace("data:HOSTS","data:"+HOST)
PERSON={"@type":"Person","name":"Adil Sameer","url":"https://github.com/adilsameer"}
QUICK='<div class="row"><a class="button light" href="https://takeitdown.ncmec.org/" target="_blank" rel="noopener noreferrer">Take It Down (under 18)</a><a class="button light" href="https://stopncii.org/" target="_blank" rel="noopener noreferrer">StopNCII (18 or over)</a></div>'
PRIVACY=("<p>There's no account and no server behind the form. Nothing you type is sent or saved. When you close the tab, it's gone. Your letter leaves only when you send it.</p>\n    <p><b>What gets counted.</b> Page visits, the visitor's country and browser type, the name of the site they came from, and the fact that a letter was finished. This uses <a href=\"https://www.goatcounter.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">GoatCounter</a>, which sets no cookies. It never includes your name, the website, your reasons or the letter. We don't count letters about children or intimate images, the guides about intimate images, blackmail and bullying, or anyone whose browser asks not to be tracked.</p>" if CODE else "<p>There's no account, no tracking and no server behind the form. The page is blocked from sending anything you type. When you close the tab, it's gone. Your letter leaves only when you send it.</p>")
ORG={"@type":"Organization","@id":SITE+"#org","name":"Unface","url":SITE,"logo":{"@type":"ImageObject","url":SITE+"assets/icon-512.png","width":512,"height":512},"sameAs":["https://github.com/adilsameer/unface"]}
def ld(*nodes): return '<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@graph":list(nodes)},ensure_ascii=False,separators=(",",":")).replace("</","<\\/")+"</script>"
def crumbs(items): return {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":u} for i,(n,u) in enumerate(items)]}
def head(title,desc,path,R,image="assets/share.jpg",extra="",kind="article"):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
{CSP}
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{SITE}{path}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SITE}{image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="{SITE}{path}">
<meta property="og:type" content="{kind}">
<meta property="og:site_name" content="Unface">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="{R}favicon.ico" sizes="48x48">
<link rel="icon" href="{R}assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{R}assets/icon-180.png">
<link rel="preload" href="{R}assets/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{R}style.css">
<link rel="stylesheet" href="{R}guides.css">
<script src="{R}guides.js" defer></script>
{counter(R)}{extra}
</head>'''
def nav(R): return f'''<body class="paper">
<a class="skip" href="#main">Skip to the guide</a>
<header class="nav glass">
  <a class="logo" href="{R}" aria-label="Unface, front page">{LOGO}</a>
  <nav aria-label="Main"><a href="{R}#how">How it works</a><a href="{R}guides/">Guides</a><a href="{R}#rights">Your rights</a></nav>
  <a class="button small" href="{R}#start">Write a request</a>
</header>'''
def foot(R): return f'''<footer class="end">
  <nav aria-label="Footer"><a href="{R}#start">Write a request</a><a href="{R}guides/">All guides</a><a href="{R}assistants/">Claude and ChatGPT</a><a href="{R}practice/">Practice page</a><a href="{R}about/">About Unface</a><a href="{R}privacy/">Privacy</a><a href="https://github.com/adilsameer/unface" target="_blank" rel="noopener">GitHub</a></nav>
  <p>Unface writes drafts. It isn't a law firm, and this isn't legal advice.</p>
</footer>
</body>
</html>
'''
def letter(subject,body):
    return f'<figure class="letter"><figcaption>{E(subject)}</figcaption><div class="text">{E(body.strip())}</div><button type="button" class="button small" data-copy>Copy this letter</button></figure>'
def table(kind):
    rows=[]
    for k in ("gdpr","india","ccpa","lgpd","pipeda","australia","tida"):
        l=LAWS[k]; last=f'<a href="{l["next"][1]}" target="_blank" rel="noopener">{E(l["next"][0])}</a>' if kind=="next" else f'<a href="{l["source"]}" target="_blank" rel="noopener">{E(l["name"])}</a>'
        if kind=="next" and k=="gdpr": last+='. In the UK, <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener">the ICO</a>.'
        rows.append(f'<tr><td>{where[k]}</td><td>{E(l["when"])}</td><td>{last}</td></tr>')
    return f'<div class="scroll"><table class="three"><thead><tr><th>Where</th><th>How long they have</th><th>{"Where to complain" if kind=="next" else "The law"}</th></tr></thead><tbody>{"".join(rows)}</tbody></table></div>'
def fill(t,R):
    t=re.sub(r'\{\{letter:(\w+)\}\}',lambda m:letter("Subject: "+D[m[1]]["subject"],D[m[1]]["body"]),t)
    t=re.sub(r'\{\{custom:\n(.*?)\n\|\n(.*?)\n\}\}',lambda m:letter(m[1],m[2]),t,flags=re.S)
    t=re.sub(r'\{\{lawtable(:next)?\}\}',lambda m:table("next" if m[1] else "law"),t).replace("{{home}}",R)
    return t.replace('target="_blank" rel="noopener"','target="_blank" rel="noopener noreferrer"')
slug=lambda t:re.sub(r'[^a-z0-9]+','-',re.sub('<[^>]+>','',t).lower().replace("'","")).strip('-')
def write(path,text):
    p=S+path; os.makedirs(os.path.dirname(p) or ".",exist_ok=True); open(p,"w").write(text)

for g in G:
    R="../../"; path=f'guides/{g["slug"]}/'; body=fill(g["body"],R); toc=[]
    def mark(m): i=slug(m[1]); toc.append((i,re.sub('<[^>]+>','',m[1]))); return f'<h2 id="{i}">{m[1]}</h2>'
    body=re.sub(r'<h2>(.*?)</h2>',mark,body); urgent=g.get("urgent"); cta=g["cta"]
    go=f'{R}?{cta[0]}#start' if cta and cta[0] else f'{R}#start'; go=go.replace("&","&amp;")
    art={"@type":"Article","@id":SITE+path+"#article","headline":g["h1"],"description":g["desc"],"image":f'{SITE}assets/share/{g["slug"]}.jpg',"datePublished":DAY,"dateModified":DAY,"author":PERSON,"publisher":{"@id":SITE+"#org"},"mainEntityOfPage":SITE+path,"inLanguage":"en","isAccessibleForFree":True,"citation":[u for _,u in g["sources"]]}
    doc=head(g["title"],g["desc"],path,R,f'assets/share/{g["slug"]}.jpg',ld(ORG,art,crumbs([("Unface",SITE),("Guides",SITE+"guides/"),(g["h1"],SITE+path)])))+"\n"+nav(R)+f'''
<main id="main" class="guide">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="{R}">Unface</a><a href="../">Guides</a></nav>
  <h1>{E(g["h1"])}</h1>
  <div class="answer{" plain" if urgent else ""}"><div><p>{E(g["answer"])}</p>{QUICK if urgent else f'<a class="button light" href="{go}">{E(cta[1])}</a>'}</div>{"" if urgent else FACE}</div>
  <p class="by">By <a href="{R}about/">Adil Sameer</a>. Laws and links checked on <time datetime="{DAY}">{SHOWN}</time>. General information, not legal advice.</p>
  <div class="cols">
    <nav class="toc" aria-label="On this page"><b>On this page</b><ul>{"".join(f'<li><a href="#{i}">{t}</a></li>' for i,t in toc)}</ul></nav>
    <article class="read">{body.strip()}
      <h2 id="sources">Sources</h2>
      <ul class="sources">{"".join(f'<li><a href="{E(u)}" target="_blank" rel="noopener noreferrer">{E(t)}</a></li>' for t,u in g["sources"])}</ul>
    </article>
  </div>
  <section class="next" aria-labelledby="next"><h2 id="next">Read next</h2><ul class="rows">{"".join(f'<li><a href="../{n}/"><b>{E(BY[n]["row"])}</b><span>{E(BY[n]["h1"])}</span></a></li>' for n in g["next"])}</ul></section>
</main>
'''+foot(R)
    write(path+"index.html",doc)

GROUPS=[("I need help now",["intimate-image-shared-without-consent","fake-nudes-of-me","blackmailed-with-photos","fake-profile-using-my-photos","cyberbullying-photos-and-posts","fake-website-has-my-photo"]),
 ("Someone has my photo up",["former-employer-using-my-photo","coaching-institute-using-my-photo","wedding-photographer-posted-my-photos","remove-photo-from-website","remove-photo-from-website-india","gdpr-photo-removal"]),
 ("My face is in a search",["remove-photo-from-google","opt-out-of-face-search-sites","pimeyes-opt-out","facecheck-id-remove-my-photos","clearview-ai-opt-out","find-photos-of-yourself-online"]),
 ("Writing and chasing",["photo-removal-request-letter","find-website-owner-contact","website-ignored-removal-request","photo-removal-services-compared"])]
ORDER=[s for _,g in GROUPS for s in g]
HOME=["former-employer-using-my-photo","remove-photo-from-google","opt-out-of-face-search-sites","coaching-institute-using-my-photo","wedding-photographer-posted-my-photos","intimate-image-shared-without-consent","fake-nudes-of-me","blackmailed-with-photos","fake-profile-using-my-photos","cyberbullying-photos-and-posts"]
rows=lambda P,L:"".join(f'<li><a href="{P}{s}/"><b>{E(BY[s]["row"])}</b><span>{E(BY[s]["h1"])}</span></a></li>' for s in L)
desc="Free, plain guides for getting your photo taken down: old employers, coaching institutes, wedding photographers, Google, face search sites, and what to do if they ignore you."
write("guides/index.html",head("Help with photos online: fakes, blackmail, removal","Free, plain guides for when your photo is used against you: fake nudes, blackmail, fake profiles, bullying, old employers, Google and face search sites.","guides/","../",extra=ld(ORG,{"@type":"CollectionPage","name":"Guides: help with your photos online","url":SITE+"guides/","inLanguage":"en","mainEntity":{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"url":f"{SITE}guides/{s}/","name":BY[s]["h1"]} for i,s in enumerate(ORDER)]}},crumbs([("Unface",SITE),("Guides",SITE+"guides/")])),kind="website")+"\n"+nav("../")+f'''
<main id="main" class="guide">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../">Unface</a></nav>
  <h1>Find your situation</h1>
  <p class="intro-text">Each guide says what to do first, which rule helps you, how long they have to answer, and gives you words you can send today.</p>
  {"".join(f'<section class="group"><h2>{t}</h2><ul class="rows">{rows("",L)}</ul></section>' for t,L in GROUPS)}
</main>
'''+foot("../"))

write("about/index.html",head("About Unface: who makes it and how it works","Unface is a free website that writes photo removal requests. Who makes it, how the laws are checked, what happens to your information, and what it can't do.","about/","../",extra=ld(ORG,{"@type":"AboutPage","name":"About Unface","url":SITE+"about/","mainEntity":{"@id":SITE+"#org"},"inLanguage":"en"},crumbs([("Unface",SITE),("About",SITE+"about/")])),kind="website")+"\n"+nav("../")+f'''
<main id="main" class="guide">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../">Unface</a></nav>
  <h1>About Unface</h1>
  <div class="answer"><div><p>Unface is a free website that writes the email asking another website to take your photo down. You paste a link, say what's wrong and where you live, and it picks the law that fits. You check the letter and send it yourself.</p><a class="button light" href="../#start">Write my request</a></div>{FACE}</div>
  <div class="cols"><nav class="toc" aria-label="On this page"><b>On this page</b><ul><li><a href="#who">Who makes it</a></li><li><a href="#laws">How the laws are checked</a></li><li><a href="#privacy">Your information</a></li><li><a href="#assistants">Use it inside an AI assistant</a></li><li><a href="#languages">Languages</a></li><li><a href="#not">What it isn't</a></li><li><a href="#wrong">Found a mistake?</a></li></ul></nav>
  <article class="read">
    <h2 id="who">Who makes it</h2>
    <p>Unface is made by <a href="https://github.com/adilsameer" target="_blank" rel="noopener noreferrer">Adil Sameer</a>, a software engineer in India. It's free and has no ads. The code is open, so anyone can read how a letter gets written.</p>
    <h2 id="laws">How the laws are checked</h2>
    <p>Every rule comes from the law itself, a regulator, or a law firm's summary when the official text is hard to read. Each guide lists its sources and the date they were checked. The last full check was on <time datetime="{DAY}">{SHOWN}</time>.</p>
    <p>Adil isn't a lawyer, and no lawyer has reviewed the letters. Read yours before you send it. If a lot is at stake, ask a lawyer or a legal aid service.</p>
    <h2 id="privacy">Your information</h2>
    {PRIVACY}
    <p>The full version is in the <a href="../privacy/">privacy policy</a>.</p>
    <h2 id="assistants">Use it inside an AI assistant</h2>
    <p>There's also a free Unface plugin. You describe the problem in a chat, and the assistant finds the site's real contact, uses the same rules as this website, and writes the same letter. The difference is privacy: here, nothing you type leaves your device. In a chat, the company behind the assistant sees what you type. <a href="../assistants/">How to use it in Claude or ChatGPT</a>, or <a href="../practice/">try it on a made-up company</a> first.</p>
    <h2 id="languages">Languages</h2>
    <p>The form works in {len(langs.NAMES)} languages. The translations were made with the help of AI and haven't all been checked by native speakers, so <a href="https://github.com/adilsameer/unface/issues" target="_blank" rel="noopener noreferrer">tell us</a> if something sounds wrong. The letter itself is in English, with a short introduction in your language if you want one.</p>
    <h2 id="not">What it isn't</h2>
    <ul><li><b>Not a photo editor.</b> It doesn't cut or blur faces out of pictures.</li><li><b>Not a face search.</b> It never asks for your photo, and it can't find people.</li><li><b>Not a deletion button.</b> The website decides, and sometimes it's allowed to say no.</li><li><b>Not a law firm.</b> It writes a draft to help you start.</li></ul>
    <h2 id="wrong">Found a mistake?</h2>
    <p>If a law has changed or a link has moved, <a href="https://github.com/adilsameer/unface/issues" target="_blank" rel="noopener noreferrer">say so on GitHub</a>. Please include the official source.</p>
  </article></div>
</main>
'''+foot("../"))

HOSTED="The site is hosted by <a href=\"https://vercel.com/legal/privacy-policy\" target=\"_blank\" rel=\"noopener noreferrer\">Vercel</a>. Like any web host, it handles your IP address and browser type to deliver the page, and may keep technical logs for a short time. We don't use those logs to track anyone."
COUNTED="<p>We also count page visits, the visitor's country and browser type, the name of the site they came from, and the fact that a letter was finished, using <a href=\"https://www.goatcounter.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">GoatCounter</a>. It sets no cookies. It never includes your name, the website, your reasons or the letter. We don't count letters about children or intimate images, the guides about intimate images, blackmail and bullying, or anyone whose browser asks not to be tracked.</p>" if CODE else "<p>There are no analytics, no cookies and no adverts.</p>"
write("privacy/index.html",head("Privacy policy: what Unface sees, and what it doesn't","Nothing you type on Unface is sent or saved. What the website, the Chrome extension and the AI plugin each handle, who sees it, and how long it's kept.","privacy/","../",extra=ld(ORG,{"@type":"WebPage","name":"Unface privacy policy","url":SITE+"privacy/","inLanguage":"en","dateModified":DAY},crumbs([("Unface",SITE),("Privacy",SITE+"privacy/")])),kind="website")+"\n"+nav("../")+f'''
<main id="main" class="guide">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../">Unface</a></nav>
  <h1>Privacy policy</h1>
  <div class="answer plain"><div><p>The website doesn't collect what you type. There's no account and no server behind the form. Your letter leaves your device only when you send it. The Chrome extension writes the letter on your computer too. The plugin is different: the AI assistant you use it in sees what you type.</p></div></div>
  <p class="by">Last changed <time datetime="{DAY}">{SHOWN}</time>.</p>
  <div class="cols"><nav class="toc" aria-label="On this page"><b>On this page</b><ul><li><a href="#website">The website</a></li><li><a href="#plugin">The plugin</a></li><li><a href="#extension">The Chrome extension</a></li><li><a href="#send">When you send a letter</a></li><li><a href="#children">Children</a></li><li><a href="#ask">Questions and changes</a></li></ul></nav>
  <article class="read">
    <h2 id="website">The website</h2>
    <p><b>What you type.</b> Your link, reasons, name, email and letter stay in the page. {'We never send them anywhere.' if CODE else 'The page is technically blocked from sending them anywhere.'} Close the tab and they're gone.</p>
    <p><b>If you continue in Claude or ChatGPT.</b> The button copies your letter to your clipboard and opens their site. Your letter isn't in the link. They only get it if you paste it there.</p>
    <p><b>Your ID.</b> The tool that covers an ID works on your device. The picture is never uploaded.</p>
    <p><b>Your language.</b> If you pick a language, your browser remembers it on your device. You can clear it with your browser's site data.</p>
    {COUNTED}
    <p><b>Our host.</b> {HOSTED}</p>
    <h2 id="plugin">The plugin for AI assistants</h2>
    <p><b>What it uses.</b> The link, your reasons, where you live, and your name and email if you give them. It uses them for one thing: writing your letter and finding who to send it to. If you ask it to follow the case, it also uses the dates and what it saw on the page.</p>
    <p><b>Your email.</b> Only if you connect it to your assistant. With your yes, the plugin saves drafts there and searches for your request's reference code, nothing else. It never sends.</p>
    <p><b>Who sees it.</b> The company behind your assistant, such as Anthropic or OpenAI, under its own privacy policy. Your assistant may also open the website you want to write to. Unface receives nothing. The plugin has no server and no code. It's only written instructions.</p>
    <p><b>How long it's kept.</b> Unface keeps nothing. Your assistant keeps the chat according to your settings there, and you can delete it there. If you ask it to check back on a date, your link, dates, name and email stay in that scheduled task until you delete it. The case record is a file only you have.</p>
    <p><b>Your choices.</b> You can leave out your name and email and fill them in later. Email drafts, the case record and scheduled checks each need your yes. You can delete the chat, the drafts, the scheduled task and the record at any time.</p>
    <p><b>What it never asks for.</b> The photo, your ID, your date of birth or your home address. Please don't paste them.</p>
    <h2 id="extension">The Chrome extension</h2>
    <p><b>When it runs.</b> Only on the tab where you choose it from the right-click menu or press its button. It can't see your other tabs or your browsing history.</p>
    <p><b>What it reads.</b> The address of that page, the photos on it, and email addresses printed on it. To find who to write to, it also opens up to four of the same website's privacy, contact and legal pages, without your cookies. The website sees an ordinary visit from your connection.</p>
    <p><b>What you type.</b> Your reasons, where you live, your name and your email go into the letter, which is written on your computer. We never receive any of it. The extension has no server, no adverts and no visit counting.</p>
    <p><b>What it remembers.</b> Your name, email and country, only if you tick the box. They stay in Chrome on that computer until you press “Forget them” or remove the extension. The page's address and the photo you picked are held in memory, and go when you close the tab or Chrome.</p>
    <p><b>Who else sees it.</b> Nobody, until you choose. If you press Gmail, Outlook or your email app, the letter opens there as a draft, so that service has it. Links to unface.tech open the website, which counts visits as described above.</p>
    <p><b>Google's rules.</b> We don't sell what the extension handles, share it, or use it for anything except writing your request. Its use of information follows the <a href="https://developer.chrome.com/docs/webstore/program-policies/user-data" target="_blank" rel="noopener noreferrer">Chrome Web Store User Data Policy</a>, including the Limited Use requirements.</p>
    <h2 id="send">When you send a letter</h2>
    <p>The letter goes from your own email account to the website you chose. That website, and your email provider, will then have what's in it. The letter asks them to use your details only to handle the request.</p>
    <h2 id="children">Children</h2>
    <p>Unface isn't aimed at children under 13. If you're under 18, you can use it, and a parent or an adult you trust can help. Sexual images of anyone under 18 need <a href="../guides/intimate-image-shared-without-consent/">a different route</a>.</p>
    <h2 id="ask">Questions and changes</h2>
    <p>Unface is run by <a href="https://github.com/adilsameer" target="_blank" rel="noopener noreferrer">Adil Sameer</a> in India. Ask anything about this policy <a href="https://github.com/adilsameer/unface/issues" target="_blank" rel="noopener noreferrer">on GitHub</a>. Issues there are public, so don't include private details. If this policy changes, the date at the top changes, and the old version stays in the public history of the code.</p>
  </article></div>
</main>
'''+foot("../"))

exec(open("practice.py").read())
exec(open("assistants.py").read())

# ---------- the front page ----------
h=home
def cut(a,b,new):
    global h
    i=h.index(a); j=h.index(b,i); h=h[:i]+new+h[j:]
T="Remove your photo from a website: free request letter | Unface";DS="Paste a link to a photo of you. Unface writes a free removal request using the law where you live, and tells you who to send it to. No sign-up, nothing saved."
h=re.sub(r'<title>.*?</title>',f'<title>{E(T)}</title>',h); h=re.sub(r'(<meta name="description" content=").*?"',lambda m:m[1]+E(DS)+'"',h); h=re.sub(r'(<meta property="og:title" content=").*?"',lambda m:m[1]+E("Get your face off their website")+'"',h); h=re.sub(r'(<meta property="og:description" content=").*?"',lambda m:m[1]+E(DS)+'"',h)
h=re.sub(r"base-uri 'none'(; manifest-src 'self')?","base-uri 'none'; manifest-src 'self'",h)
cut('<link rel="icon" href="assets/icon.svg"' if 'favicon.ico' not in h else '<link rel="icon" href="favicon.ico"','<link rel="preload"','<link rel="icon" href="favicon.ico" sizes="48x48">\n<link rel="icon" href="assets/icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="assets/icon-180.png">\n<link rel="manifest" href="site.webmanifest">\n')
if 'name="robots"' not in h: h=h.replace('<meta property="og:title"','<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">\n<meta property="og:site_name" content="Unface">\n<meta property="og:title"',1)
app={"@type":"WebApplication","@id":SITE+"#app","name":"Unface","url":SITE,"description":"A free website that writes a photo removal request. It picks the law from where you live, drafts the email and suggests who to send it to. It does not edit photos or search for faces.","applicationCategory":"UtilitiesApplication","operatingSystem":"Any","browserRequirements":"Needs JavaScript","inLanguage":"en","isAccessibleForFree":True,"offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"image":SITE+"assets/share.jpg","author":PERSON,"publisher":{"@id":SITE+"#org"},"featureList":["Writes a photo removal email","Chooses between GDPR, India's IT Rules, CCPA, LGPD, PIPEDA, Australia's Privacy Act, the TAKE IT DOWN Act and US copyright law","Suggests likely contact addresses for the website","Covers details on an ID before you send it","Works without an account"]}
h=re.sub(r'<script type="application/ld\+json">.*?</script>\n','',h,flags=re.S); h=h.replace('<script type="module" src="app.js"></script>',ld(ORG,{"@type":"WebSite","@id":SITE+"#site","name":"Unface","alternateName":"unface.tech","url":SITE,"inLanguage":"en","publisher":{"@id":SITE+"#org"}},app)+'\n<script type="module" src="app.js"></script>',1)
h=h.replace('<nav aria-label="Main"><a href="#how">How it works</a><a href="#rights">Your rights</a><a href="#questions">Questions</a></nav>','<nav aria-label="Main"><a href="#how">How it works</a><a href="guides/">Guides</a><a href="#rights">Your rights</a><a href="#questions">Questions</a></nav>')
laws="".join(f'''
      <details{" open" if k=="gdpr" else ""}><summary><div>{where[k]}<span>{E(l["name"])}</span></div></summary><dl><div><dt>What you get</dt><dd>{E(l["gives"])}</dd></div><div><dt>How long they have</dt><dd>{E(l["when"])}</dd></div><div><dt>If they ignore you</dt><dd><a href="{l["next"][1]}" target="_blank" rel="noopener noreferrer">{E(l["next"][0])}</a></dd></div><div><dt>Read it</dt><dd><a href="{l["source"]}" target="_blank" rel="noopener noreferrer">Official page</a></dd></div></dl></details>''' for k,l in LAWS.items())
cut('<div id="laws">','<p class="fine-print">',f'<div id="laws">{laws}\n    </div>\n    '); h=re.sub(r'Last checked <span id="checked">.*?</span>',f'Last checked <span id="checked">{SHOWN}</span>',h)
sec=f'''  <section class="situations" id="guides">
    <h2>Find your situation</h2>
    <ul class="rows">{rows("guides/",HOME)}</ul>
    <p class="row"><a class="button" href="guides/">See all {len(ORDER)} guides</a></p>
  </section>

'''
if 'id="guides"' in h: cut('  <section class="situations"','  <section class="questions"',sec)
else: h=h.replace('  <section class="questions"',sec+'  <section class="questions"',1)
if "What is Unface?" not in h: h=h.replace('<details><summary>Does this delete my photo?','<details><summary>What is Unface?</summary><p>Unface is a free website that writes the email asking another website to take your photo down. It uses the law where you live and suggests who to send it to. It isn\'t a photo editor, and it doesn\'t search for faces.</p></details>\n      <details><summary>Does this delete my photo?',1)
if "<noscript>" not in h: h=h.replace('<form class="panel glass"','<noscript><p class="panel">The letter writer needs JavaScript. You can also <a href="guides/photo-removal-request-letter/">copy a ready-made letter</a>.</p></noscript>\n    <form class="panel glass"',1)
if 'class="more-links"' not in h: h=h.replace('<div class="small-print">','<nav class="more-links" aria-label="More"><a href="guides/">All guides</a><a href="guides/photo-removal-request-letter/">Letter templates</a><a href="about/">About Unface</a></nav>\n    <div class="small-print">',1)
h=re.sub(r"img-src 'self' blob: data:[^;]*;",f"img-src 'self' blob: data:{HOST};",h); h=re.sub(r'<script src="count.js"[^>]*></script>\n','',h)
if CODE: h=h.replace('<script type="module" src="app.js">',counter("")+'<script type="module" src="app.js">',1)
said="Nowhere. There is no server behind the form, and the page is blocked from sending data anywhere. Your request leaves only when you send the email, or open it in Gmail or Outlook."; counted=json.load(open("i18n/counted.json"))["en"]
h=h.replace(said,counted) if CODE else h.replace(counted,said); assert (counted if CODE else said) in h
h=re.sub(r"<!-- This page may not contact.*?-->","<!-- This page may only contact one address, an anonymous counter. See count.js for everything it's told. -->" if CODE else "<!-- This page may not contact any server, so nothing you type can be sent from it. -->",h) if "This page may not contact" in h or not CODE else h
h=re.sub(r"<!-- This page may only contact.*?-->","<!-- This page may not contact any server, so nothing you type can be sent from it. -->",h) if not CODE else h
for x in ('<script src="first.js"></script>\n','<script type="module" src="lang.js"></script>\n'): h=h.replace(x,"")
h=re.sub(r'<link rel="alternate" hreflang=[^>]*>\n','',h); h=re.sub(r'\s*<details class="lang".*?</details>','',h,flags=re.S)
h=re.sub(r'<link rel="canonical" href="[^"]*">\n',f'<link rel="canonical" href="{SITE}">\n'+langs.alternates(SITE),h); h=re.sub(r'(<meta property="og:url" content=")[^"]*"',lambda m:m[1]+SITE+'"',h); h=re.sub(r'(<meta property="og:image" content=")[^"]*"',lambda m:m[1]+SITE+'assets/share.jpg"',h)
h=h.replace('<link rel="stylesheet" href="style.css">','<link rel="stylesheet" href="style.css">\n<script src="first.js"></script>',1).replace('<script type="module" src="app.js"></script>','<script type="module" src="app.js"></script>\n<script type="module" src="lang.js"></script>',1)
h=re.sub(r'(<nav aria-label="Main">.*?</nav>)',lambda m:m[1]+"\n  "+langs.menu("en"),h,count=1,flags=re.S)
h=re.sub(r'<nav class="more-links".*?</nav>','<nav class="more-links" aria-label="More"><a href="guides/">All guides</a><a href="guides/photo-removal-request-letter/">Letter templates</a><a href="assistants/">Use it in Claude or ChatGPT</a><a href="about/">About Unface</a><a href="privacy/">Privacy</a></nav>',h,flags=re.S)
open(S+"index.html","w").write(h)
TITLES={k:langs.page(k,h,SITE,DAY,ORG,PERSON,ld) for k in langs.NAMES if k!="en"}

urls=[""]+["guides/"]+[f"guides/{s}/" for s in ORDER]+["assistants/","practice/","about/","privacy/"]
alt="".join(f'<xhtml:link rel="alternate" hreflang="{langs.CODE(k)}" href="{SITE}{"" if k=="en" else k+"/"}"/>' for k in langs.NAMES)+f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE}"/>'
write("sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+"".join(f"  <url><loc>{SITE}{'' if k=='en' else k+'/'}</loc><lastmod>{DAY}</lastmod>{alt}</url>\n" for k in langs.NAMES)+"".join(f"  <url><loc>{SITE}{u}</loc><lastmod>{DAY}</lastmod></url>\n" for u in urls if u)+"</urlset>\n")
write("robots.txt",f"# Everyone is welcome here, AI assistants included.\nUser-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n")
write("llms.txt",f"# Unface\n\n> Unface ({SITE}) is a free website that writes a photo removal request: the email asking another website to take down a photo of you. It uses fixed rules, not AI, to pick the law from where the person and the website are. Nothing typed is sent or saved. It is not a photo editor and it does not search for faces. It also has free guides for people dealing with fake or AI nudes, sextortion, fake profiles, cyberbullying and scam websites, each with official reporting links by country. It gives general information, not legal advice.\n\nLaws and links last checked: {SHOWN}.\n\n## Tool\n\n- [Write a photo removal request]({SITE}#start): free, no account, {len(langs.NAMES)} languages\n- [Use Unface in Claude or ChatGPT]({SITE}assistants/): a ready message to paste, and how to add the plugin\n- [Practice page]({SITE}practice/): try the plugin for AI assistants on a made-up company\n\n## Languages\n\nThe form is available in: "+", ".join(f"[{n}]({SITE}{'' if k=='en' else k+'/'})" for k,n in langs.NAMES.items())+"\n\n## Guides\n\n"+"".join(f"- [{BY[s]['h1']}]({SITE}guides/{s}/): {BY[s]['desc']}\n" for s in ORDER)+f"\n## About\n\n- [About Unface]({SITE}about/): who makes it, how laws are checked, privacy\n- [Privacy policy]({SITE}privacy/)\n- [Plugin for AI assistants](https://github.com/adilsameer/unface/tree/master/plugin): the same rules inside a chat\n- [Source code](https://github.com/adilsameer/unface)\n")
write("site.webmanifest",json.dumps({"name":"Unface","short_name":"Unface","description":DS,"start_url":"./","display":"browser","background_color":"#ffffff","theme_color":"#1b3df0","icons":[{"src":"assets/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"assets/icon-512.png","sizes":"512x512","type":"image/png"}]},indent=1))
write("404.html",f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found | Unface</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/guides.css">
<script src="/guides.js" defer></script>
</head>
<body class="paper lost">
<main id="main">
  {FACE}
  <h1>This page was taken down.</h1>
  <p>That's usually the goal. If you were looking for something here, the address may be wrong or the page may have moved.</p>
  <p class="row"><a class="button" href="/">Go to the front page</a><a href="/guides/">See all guides</a></p>
</main>
</body>
</html>
''')
json.dump([[s,BY[s]["h1"],bool(BY[s].get("urgent"))] for s in ORDER]+[["assistants","Get your photo taken down with Claude or ChatGPT",False]],open("cards.json","w"))
json.dump({k:langs.words(k)["Get your face off their website"] for k in TITLES},open("lang_cards.json","w"),ensure_ascii=False)
print(len(urls)+len(TITLES),"pages")
