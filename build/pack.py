# Makes the two store packages. Same skills in both; only the listing file differs.
#   unface-plugin.zip          for Claude   (.claude-plugin/plugin.json)
#   unface-plugin-chatgpt.zip  for ChatGPT  (plugin.json at the top, with the store listing filled in)
import json,os,re,sys,zipfile
os.chdir(os.path.dirname(os.path.abspath(__file__))); P="../plugin/"; OUT=sys.argv[1] if len(sys.argv)>1 else ".."
m=json.load(open(P+".claude-plugin/plugin.json"))
C={"$schema":"https://agent-plugins.org/schemas/1.0.0/plugin.schema.json","name":m["name"],"version":m["version"],"description":m["description"],"author":m["author"],"homepage":m["homepage"],"repository":m["repository"],"license":m["license"],"keywords":m["keywords"],"extensions":{"com.openai":{"interface":{
 "displayName":"Unface","shortDescription":"Get your photo taken down","developerName":m["author"]["name"],"category":"Productivity","capabilities":["Read","Write"],
 "longDescription":"""Unface helps you get a photo of yourself taken off a website, and stays on it until it's gone.

What it does
- Finds who to write to, from the site's own privacy or contact page.
- Writes the removal request from fixed wording, with the rule that fits where you live, or none if none fits.
- Checks the page again when you ask, or on a date you schedule if your app can do that. Then it gets the next letter or a complaint ready.
- Keeps a dated record of what was on the page and what you sent.
- Walks you through leaving PimEyes, FaceCheck.ID, Lenso.ai and Clearview AI.

Who it's for
Anyone whose photo is still up at an old employer, school, coaching institute, photographer or shop, or in a face search engine.

Limits
- Only for photos of you, your child, or someone who asked for your help. It never identifies people or searches for faces.
- It writes drafts. You check them and send them yourself.
- The website can say no.
- It isn't legal advice, and no lawyer has reviewed it.""",
 "websiteURL":"https://www.unface.tech/","supportURL":"https://github.com/adilsameer/unface/issues","privacyPolicyURL":"https://www.unface.tech/privacy/",
 "defaultPrompt":["My old company still has my photo on its team page. Get it taken down.","Help me get my face out of PimEyes and other face search sites.","A website ignored my photo removal email. What do I do next?"],
 "brandColor":"#1B3DF0","composerIcon":"./assets/icon.png","logo":"./assets/icon.png"},
 "publication":{"countries":[],"release_notes":"First public release. Drafts photo removal requests, follows them up until the photo is gone, and helps people opt out of face search engines."}}}}
I=C["extensions"]["com.openai"]["interface"]; assert len(I["displayName"])<=30 and len(I["shortDescription"])<=30 and len(I["longDescription"])<=4000 and len(C["description"])<=1024 and len(I["defaultPrompt"])==3 and all(len(x)<=128 for x in I["defaultPrompt"]) and len(C["keywords"])<=25
files=sorted(os.path.relpath(os.path.join(r,f),P) for r,_,fs in os.walk(P) for f in fs)
def pack(name,extra,skip):
    z=zipfile.ZipFile(os.path.join(OUT,name),"w",zipfile.ZIP_DEFLATED)
    for f in files:
        if f.startswith(skip): continue
        if f=="README.md" and "chatgpt" in name: z.writestr(f,re.sub(r"## Install\n.*?(?=## )","",open(P+f).read(),flags=re.S)) # the install steps there are for Claude
        else: z.write(P+f,f)
    for f,data in extra.items(): z.writestr(f,data)
    z.close(); print(name,m["version"],len(zipfile.ZipFile(os.path.join(OUT,name)).namelist()),"files")
pack("unface-plugin.zip",{},("~",))
pack("unface-plugin-chatgpt.zip",{"plugin.json":json.dumps(C,indent=2,ensure_ascii=False),"assets/icon.png":open(P+".claude-plugin/icon.png","rb").read()},(".claude-plugin",))
