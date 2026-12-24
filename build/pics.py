import os,sys;os.chdir(os.path.dirname(os.path.abspath(__file__)));S=os.path.dirname(os.getcwd())+"/"
import json
from playwright.sync_api import sync_playwright
from PIL import Image
A=S+"assets/";import os;os.makedirs(A+"share",exist_ok=True)
U="M267 10Q196 10 143 -14Q90 -38 61 -94Q32 -150 32 -244V-544H253V-284Q253 -247 260.5 -217.5Q268 -188 288.5 -171.5Q309 -155 346 -155Q382 -155 407 -170Q432 -185 445.5 -212Q459 -239 459 -273V-544H680V0H468L459 -79H450Q427 -39 376.5 -14.5Q326 10 267 10Z"
face=f'<svg viewBox="10 -800 692 822" fill="#fff"><path d="{U}"/><circle cx="226" cy="-690" r="97"/><circle cx="485" cy="-690" r="97"/><circle cx="196" cy="-664" r="40" fill="#1b3df0"/><circle cx="455" cy="-664" r="40" fill="#1b3df0"/></svg>'
css="@font-face{font-family:Mona;src:url(http://127.0.0.1:8124/assets/mona-sans.woff2);font-weight:200 900;font-stretch:75% 125%}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#1b3df0;color:#fff;font-family:Mona;position:relative;overflow:hidden}h1{position:absolute;left:64px;top:60px;width:716px;font-weight:800;font-stretch:118%;letter-spacing:-.045em;line-height:.97;text-wrap:balance;word-break:keep-all}svg{position:absolute;right:44px;bottom:-2px;width:352px}p{position:absolute;left:66px;bottom:54px;font-weight:650;font-size:31px;letter-spacing:-.01em}.dark{background:#000}"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome");g=b.new_page(viewport={"width":1200,"height":630})
    g.goto("http://127.0.0.1:8124/robots.txt")
    for s,t,dark in json.load(open("cards.json")):
        g.set_content(f"<style>{css}</style><body class='{'dark' if dark else ''}'><h1>{t}</h1>{'' if dark else face}<p>unface.tech</p>")
        g.evaluate("async dark=>{await document.fonts.load('800 80px Mona');const h=document.querySelector('h1');if(dark)h.style.width='1040px';let s=112;do{h.style.fontSize=--s+'px'}while(h.offsetHeight>430||h.scrollWidth>h.offsetWidth)}",dark);g.wait_for_timeout(120)
        g.screenshot(path="/tmp/c.png");Image.open("/tmp/c.png").convert("RGB").save(A+f"share/{s}.jpg",quality=84)
    LC=open(S+"lang.css").read(); faces="".join(x+"}" for x in LC.split("}") if "@font-face" in x).replace("url(assets/","url(http://127.0.0.1:8124/assets/")
    import langs
    for k,t in json.load(open("lang_cards.json")).items():
        lh=1.2 if langs.SCRIPT.get(k) in("indic","arabic") else 1.12 if langs.SCRIPT.get(k)=="cjk" else .97; rtl=k in("ar","ur")
        g.set_content(f"<html lang='{langs.CODE(k)}' dir='{'rtl' if rtl else 'ltr'}'><style>{css}{faces} h1{{line-height:{lh};letter-spacing:{'-.045em' if lh<1 else '0'}{';word-break:normal' if k in('ja','zh') else ''}{';left:auto;right:64px' if rtl else ''}}}{' svg{right:auto;left:44px} p{left:auto;right:66px;direction:ltr}' if rtl else ''}</style><body><h1>{t}</h1>{face}<p>unface.tech</p>")
        g.evaluate("async()=>{await document.fonts.ready;await document.fonts.load('800 80px Mona',document.querySelector('h1').textContent);const h=document.querySelector('h1');let s=112;do{h.style.fontSize=--s+'px'}while(h.offsetHeight>430||h.scrollWidth>h.offsetWidth)}");g.wait_for_timeout(150)
        g.screenshot(path="/tmp/c.png");Image.open("/tmp/c.png").convert("RGB").save(A+f"share/{k}.jpg",quality=84)
    for n in(192,512):
        g.set_viewport_size({"width":n,"height":n});g.goto("file://"+A+"icon.svg");g.screenshot(path=A+f"icon-{n}.png")
    b.close()
Image.open(A+"icon-192.png").convert("RGB").resize((48,48),Image.LANCZOS).save(S+"favicon.ico",sizes=[(48,48)])
