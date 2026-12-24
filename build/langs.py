# Makes one full page per language from the finished English front page.
import re,json,html,subprocess,os
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+"/";I=S+"build/i18n/"
NAMES=dict(en="English",hi="हिन्दी",bn="বাংলা",mr="मराठी",te="తెలుగు",ta="தமிழ்",kn="ಕನ್ನಡ",ur="اردو",es="Español",pt="Português",fr="Français",de="Deutsch",it="Italiano",tr="Türkçe",ru="Русский",ar="العربية",id="Indonesia",zh="中文",ja="日本語",ko="한국어")
SCRIPT=dict(hi="indic",mr="indic",bn="indic",ta="indic",te="indic",kn="indic",ar="arabic",ur="arabic",ru="cyrillic",zh="cjk",ja="cjk",ko="cjk")
FONT=dict(hi="anek",mr="anek",bn="bengali",ta="tamil",te="telugu",kn="kannada",ar="arabic",ur="arabic",ru="cyrillic",tr="mona-ext")
CODE=lambda k:"zh-Hans" if k=="zh" else k
INDIA={"hi","bn","mr","te","ta","kn"}   # website owners in India mostly work in English, so the short introduction starts switched off
fixed=json.load(open(S+"build/static.json"));E=html.escape
EN=open(I+"en.txt").read().rstrip("\n").split("\n")
TITLE=next(x for x in EN if x.endswith("| Unface"));DESC=EN[EN.index(TITLE)+1]
def words(k): return dict(zip(EN,open(I+k+".txt").read().rstrip("\n").split("\n")))
GLOBE='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 2.6 4 5.7 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.7-4-9s1.2-6.4 4-9z"/></svg>'
def menu(now,label="Language"):
    up="" if now=="en" else "../"
    link=lambda k:(up or "./") if k=="en" else f"{up}{k}/"
    return f'<details class="lang" id="lang"><summary aria-label="{E(label)}: {NAMES[now]}">{GLOBE}<span lang="{CODE(now)}">{NAMES[now]}</span></summary><div>'+"".join(f'<a href="{link(k)}" hreflang="{CODE(k)}" lang="{CODE(k)}" data-l="{k}"{" aria-current=\"true\"" if k==now else ""}>{n}</a>' for k,n in NAMES.items())+'</div></details>'
def alternates(SITE): return "".join(f'<link rel="alternate" hreflang="{CODE(k)}" href="{SITE}{"" if k=="en" else k+"/"}">\n' for k in NAMES)+f'<link rel="alternate" hreflang="x-default" href="{SITE}">\n'
ROWS=[("former-employer-using-my-photo","My old company still has my photo"),("coaching-institute-using-my-photo","A coaching institute put me on a banner"),("wedding-photographer-posted-my-photos","My wedding photographer posted us"),("remove-photo-from-google","My photo shows up on Google"),("opt-out-of-face-search-sites","My face is on a face search site"),("intimate-image-shared-without-consent","Someone shared an intimate image of me"),("remove-photo-from-website-india","I'm in India"),("gdpr-photo-removal","I'm in Europe or the UK"),("photo-removal-request-letter","I just need the letter"),("website-ignored-removal-request","They ignored me")]
ENGINE={"FaceCheck.ID":"FaceCheck.ID has a free removal page. It confirms it's you with a live selfie, or an ID with details covered.","PimEyes":"PimEyes has a free opt-out form for adults. It asks for one photo per request, and an ID with details covered.","Lenso.ai":"Lenso.ai has its own opt-out page. It asks for one clear photo with only you in it.","Clearview AI":"Clearview AI has forms for people who live in 13 US states, including California and Illinois."}
JS=[s for s in EN if s not in fixed["page"] and s not in fixed["end"]]+["Where is the photo?","Add another photo on the same site","Next"]
def date(k,day): return subprocess.run(["node","-e",f'console.log(new Date("{day}T12:00:00Z").toLocaleDateString("{CODE(k)}",{{day:"numeric",month:"long",year:"numeric",timeZone:"UTC",numberingSystem:"latn"}}))'],capture_output=True,text=True,check=True).stdout.strip()
def page(k,h,SITE,DAY,ORG,PERSON,ld):
    W=words(k); C=json.load(open("i18n/counted.json")); W={**W,C["en"]:C[k]}; done=set(W.values())|{f'{W["Last checked {date}."].replace("{date}",date(k,DAY))} {W[EN[next(i for i,x in enumerate(EN) if x.endswith("expected in May 2027."))]]}'}; t=lambda s:W[s]; missing=set()
    title,desc=t(TITLE),t(DESC); url=f"{SITE}{k}/"
    # sections with links or mixed text first
    rows="".join(f'<li><a href="guides/{s}/" hreflang="en"><b>{E(t(r))}</b></a></li>' for s,r in ROWS)
    h=re.sub(r'(<section class="situations" id="guides">\s*<h2>).*?</h2>.*?</section>',lambda m:m[1]+E(t("Find your situation"))+f'</h2>\n    <p class="letter-note">{E(t("The guides are in English for now."))}</p>\n    <ul class="rows">{rows}</ul>\n  </section>',h,flags=re.S)
    h=re.sub(r'<b>([^<]+)</b><span>[^<]*</span></a></li>',lambda m:f'<b>{m[1]}</b><span>{E(t(ENGINE[m[1]]))}</span></a></li>' if m[1] in ENGINE else m[0],h)
    h=re.sub(r'<p class="fine-print">.*?</p>',lambda m:f'<p class="fine-print">{E(t("Last checked {date}.").replace("{date}",date(k,DAY)))} {E(t("India\'s newer data protection law will add a right to erasure, expected in May 2027."))}</p>',h,flags=re.S)
    h=re.sub(r'<noscript>.*?</noscript>',f'<noscript><p class="panel">{E(t("The letter writer needs JavaScript."))} <a href="guides/photo-removal-request-letter/" hreflang="en">{E(t("I just need the letter"))}</a></p></noscript>',h,flags=re.S)
    h=re.sub(r'<nav class="more-links".*?</nav>',f'<nav class="more-links" aria-label="Unface"><a href="guides/" hreflang="en">{E(t("Guides"))}</a><a href="about/" hreflang="en">{E(t("About Unface"))}</a><a href="privacy/" hreflang="en">{E(t("Privacy"))}</a></nav>',h,flags=re.S)
    h=re.sub(r'(<p><a href="https://github.com/adilsameer/unface"[^>]*>)Open source on GitHub</a></p>',lambda m:m[1]+E(t("Open source on GitHub"))+f'</a></p>\n      <p><a href="https://github.com/adilsameer/unface/issues" target="_blank" rel="noopener noreferrer">{E(t("This page was translated with the help of AI. If something sounds wrong, tell us."))}</a></p>',h)
    h=re.sub(r'<details class="lang".*?</details>',lambda m:"@@MENU@@",h,flags=re.S)
    h=re.sub(r'<script type="application/ld\+json">.*?</script>',"@@LD@@",h,flags=re.S)
    # then every remaining piece of text
    out=[];skip=0
    for tok in re.split(r'(<[^>]+>)',h):
        if tok.startswith("<"):
            if re.match(r'<(script|style|title|svg)\b',tok): skip+=1
            if re.match(r'</(script|style|title|svg)>',tok): skip-=1
            def attr(m):
                s=html.unescape(m[2])
                if s in W: return f'{m[1]}="{E(W[s])}"'
                return m[0]
            tok=re.sub(r'(placeholder|aria-label)="([^"]*)"',attr,tok)
        elif not skip and tok.strip():
            s=html.unescape(tok.strip())
            if s in W: tok=tok.replace(tok.strip(),E(W[s],quote=False))
            elif s not in done and re.search(r'[A-Za-z]{3}',s) and s not in("PimEyes","FaceCheck.ID","Lenso.ai","Clearview AI","unface","Skip to the request form") and not s.startswith("@@") and "doctype" not in s: missing.add(s)
        out.append(tok)
    h="".join(out)
    allowed={"GDPR, Article 17","IT Rules, 2021, Rule 3(2)","California Consumer Privacy Act","LGPD, Article 18","PIPEDA, principle 4.3","Privacy Act 1988","TAKE IT DOWN Act, section 3","US copyright law, section 512"}
    if missing-allowed: raise SystemExit(f"{k}: not translated: {missing-allowed}")
    h=h.replace("Skip to the request form",E(t("Write your request"))).replace('aria-label="Unface, back to top"','aria-label="Unface"').replace('aria-label="Main"','aria-label="Unface"').replace('aria-label="Step 1 of 4"',f'aria-label="{E(t("Step {n} of 4").replace("{n}","1"))}"')
    h=h.replace('<html lang="en">',f'<html lang="{CODE(k)}" dir="{"rtl" if k in("ar","ur") else "ltr"}" data-script="{SCRIPT.get(k,"latin")}">')
    h=re.sub(r'<title>.*?</title>',f'<title>{E(title)}</title>',h); h=re.sub(r'(<meta (?:name="description"|property="og:description") content=").*?"',lambda m:m[1]+E(desc)+'"',h); h=re.sub(r'(<meta property="og:title" content=").*?"',lambda m:m[1]+E(t("Get your face off their website"))+'"',h)
    h=h.replace(f'<link rel="canonical" href="{SITE}">',f'<link rel="canonical" href="{url}">').replace(f'<meta property="og:url" content="{SITE}">',f'<meta property="og:url" content="{url}">').replace(f'{SITE}assets/share.jpg',f'{SITE}assets/share/{k}.jpg')
    h=h.replace('<script src="first.js"></script>\n','')
    font=f'<link rel="preload" href="assets/{FONT[k]}.woff2" as="font" type="font/woff2" crossorigin>\n' if k in FONT else ""
    h=h.replace('<link rel="stylesheet" href="style.css">',font+'<link rel="stylesheet" href="style.css">\n<link rel="stylesheet" href="lang.css">',1)
    table={s:W[s] for s in JS}; data=f'<script type="application/json" id="words"{"" if k in INDIA else " data-hello=\"1\""}>'+json.dumps(table,ensure_ascii=False,separators=(",",":")).replace("</","<\\/")+"</script>\n"
    h=h.replace('<script type="module" src="app.js">',data+'<script type="module" src="app.js">',1)
    # one folder down
    h=re.sub(r'(href|src)="(?!https?:|#|mailto:|data:|\.\./)([^"]+)"',r'\1="../\2"',h)
    app={"@type":"WebApplication","@id":url+"#app","name":"Unface","url":url,"description":desc,"applicationCategory":"UtilitiesApplication","operatingSystem":"Any","inLanguage":CODE(k),"isAccessibleForFree":True,"offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"author":PERSON,"publisher":{"@id":SITE+"#org"}}
    web={"@type":"WebPage","@id":url,"url":url,"name":title,"description":desc,"inLanguage":CODE(k),"isPartOf":{"@id":SITE+"#site"},"translationOfWork":{"@id":SITE+"#app"},"dateModified":DAY}
    h=h.replace("@@LD@@",ld(ORG,web,app)).replace("@@MENU@@",menu(k,t("Language")))
    os.makedirs(S+k,exist_ok=True); open(S+k+"/index.html","w").write(h); return title,desc
