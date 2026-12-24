import re,glob,os
D=os.path.dirname(os.path.abspath(__file__))+"/i18n/";en=open(D+"en.txt").read().rstrip("\n").split("\n");bad=0
num=lambda s:sorted(re.findall(r"\d+",re.sub(r"https?://\S+","",s)))
WORDS={"One":"1","two":"2","Three":"3"}
for f in sorted(glob.glob(D+"*.txt")):
    k=os.path.basename(f)[:-4]
    if k=="en": continue
    L=open(f).read().rstrip("\n").split("\n")
    if len(L)!=len(en): print(k,"LINES",len(L)); bad+=1; continue
    for i,(a,b) in enumerate(zip(en,L),1):
        if sorted(re.findall(r"\{\w+\}",a))!=sorted(re.findall(r"\{\w+\}",b)): print(k,i,"placeholder:",b[:80]); bad+=1
        x,y=num(a),num(b)
        if a.startswith("One month"): x=["1","2"]
        if x!=y and not(k in("zh","ja","ko") and set(x)<=set(y)): print(k,i,"numbers",x,y,b[:70]); bad+=1
        if not b.strip(): print(k,i,"empty"); bad+=1
        for w in re.findall(r"\b(?:PimEyes|FaceCheck\.ID|Lenso\.ai|Clearview AI|Google|Gmail|Outlook|YouTube|Meta|Unface|GitHub|NCMEC|FTC|ANPD|OAIC|JavaScript)\b",a):
            if w not in b: print(k,i,"name",w); bad+=1
        if len(b)>len(a)*2.1+25: print(k,i,"long",len(a),len(b))
print("languages:",len(glob.glob(D+"*.txt"))-1,"problems:",bad)
for f in sorted(glob.glob(D+"*.txt")):
    L=open(f).read().split("\n"); print(os.path.basename(f)[:-4],"title",len(L[24]),"desc",len(L[25]),end=" | ")
