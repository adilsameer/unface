import os,sys;os.chdir(os.path.dirname(os.path.abspath(__file__)));S=os.path.dirname(os.getcwd())+"/"
import re,json,os,collections
from html.parser import HTMLParser
SITE="https://www.unface.tech/";bad=[];seen=collections.defaultdict(list);ext=collections.Counter();pages=[]
for d,_,f in os.walk(S):
    for x in f:
        if x.endswith(".html"): pages.append(os.path.relpath(os.path.join(d,x),S))
class P(HTMLParser):
    def __init__(s): super().__init__(); s.links=[];s.ids=set();s.h=[];s.meta={};s.t="";s.in_t=False;s.ld=[];s.in_ld=False;s.src=[];s.canon=None;s.imgs=[]
    def handle_starttag(s,t,a):
        a=dict(a)
        if "id" in a:
            if a["id"] in s.ids: bad.append("dup id "+a["id"])
            s.ids.add(a["id"])
        if t=="a": s.links.append(a.get("href",""))
        if t in("h1","h2","h3"): s.h.append(t)
        if t=="meta": s.meta[a.get("name") or a.get("property")]=a.get("content")
        if t=="title": s.in_t=True
        if t=="script" and a.get("type")=="application/ld+json": s.in_ld=True; s.ld.append("")
        if t in("script","img") and a.get("src"): s.src.append(a["src"])
        if t=="link" and a.get("href"): s.canon=a["href"] if a.get("rel")=="canonical" else s.canon; s.src.append(a["href"]) if a.get("rel")!="canonical" else 0
        if t=="a" and a.get("target")=="_blank" and "noopener" not in a.get("rel",""): bad.append("noopener")
    def handle_endtag(s,t):
        if t=="title": s.in_t=False
        if t=="script": s.in_ld=False
    def handle_data(s,d):
        if s.in_t: s.t+=d
        if s.in_ld: s.ld[-1]+=d
D={}
for p in pages: q=P(); q.feed(open(S+p).read()); D[p]=q
def res(base,u):
    u=u.split("#")[0].split("?")[0]
    if u.startswith("/"): t=u[1:]
    else: t=os.path.normpath(os.path.join(os.path.dirname(base),u)) if u else base
    if t in(".",""): t="index.html"
    if os.path.isdir(S+t): t=os.path.join(t,"index.html")
    return t
FAKE=lambda p:p.startswith("practice/") and p!="practice/index.html"   # the made-up company: never in search results
for p,q in D.items():
    if FAKE(p) and (q.meta.get("robots")!="noindex" or "not a real company" not in q.t): bad.append(p+": must say it's made up")
    if p!="404.html" and not FAKE(p):
        if q.h.count("h1")!=1: bad.append(f"{p}: {q.h.count('h1')} h1")
        want=SITE+p.replace("index.html","")
        if q.canon!=want: bad.append(f"{p}: canonical {q.canon}")
        d=q.meta.get("description") or ""; seen["t:"+q.t].append(p); seen["d:"+d].append(p)
        L=len(p.split('/')[0])==2
        if not (25 if L else 30)<=len(q.t)<=(70 if L else 62): bad.append(f"{p}: title {len(q.t)}")
        if not (55 if L else 90)<=len(d)<=(180 if L else 162): bad.append(f"{p}: description {len(d)}")
        im=q.meta["og:image"].replace(SITE,"")
        if not os.path.exists(S+im): bad.append(p+": no "+im)
        for j in q.ld: json.loads(j)
        if not q.ld: bad.append(p+": no structured data")
    for u in q.links:
        if u.startswith("http"): ext[u]+=1; continue
        t=res(p,u)
        if t not in D: bad.append(f"{p}: broken {u}"); continue
        f=u.split("#")[1] if "#" in u else ""
        if f and f not in D[t].ids: bad.append(f"{p}: no #{f} in {t}")
    for u in q.src:
        if not u.startswith("http") and not os.path.exists(S+res(p,u)): bad.append(f"{p}: missing {u}")
for k,v in seen.items():
    if len(v)>1: bad.append("same "+k[:40]+str(v))
sm=re.findall(r"<loc>(.*?)</loc>",open(S+"sitemap.xml").read()); have={SITE+p.replace("index.html","") for p in pages if p!="404.html" and not FAKE(p)}
if set(sm)!=have: bad.append("sitemap "+str(set(sm)^have))
hidden=set(open(S+".vercelignore").read().split()) if "S" in globals() else set(open("../.vercelignore").read().split())
import glob
for p in glob.glob("../**/*.html",recursive=True):
    for x in re.findall(r'<script[^>]* src="([^":]+)"|<link rel="stylesheet" href="([^":]+)"',open(p).read()):
        if os.path.basename(x[0] or x[1]) in hidden: bad.append(f"{p}: uses {x[0] or x[1]}, which .vercelignore keeps off the live site")
print(len(pages),"pages,",len(ext),"outside links; problems:",bad)
