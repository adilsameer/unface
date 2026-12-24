# The letter in SKILL.md (for assistants that can't run the script) must match what the script writes.
import json,os,re,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__))); R="../plugin/skills/remove-my-photo/"
B="https://www.unface.tech/practice/northbridge/"; about="The last person on the page, Sam Example"; fact="I left the company in October 2026."
g={"links":[B],"who":"me","reasons":["wrong"],"note":fact,"home":"in","own":True,"listing":True,"policy":B+"privacy/","about":f"{about}. The image file is {B}sam-example.png","name":"Sam Example","ref":"UF-NOR24"}
out=subprocess.run(["node",R+"scripts/letter.mjs"],input=json.dumps(g),capture_output=True,text=True,check=True).stdout; script=out[out.index("Subject:"):out.index("\n\n# Tell the user")]
copy=re.search(r"### The whole letter\n\n```text\n(.*?)\n```",open(R+"SKILL.md").read(),re.S)[1]
fill={"[website]":"northbridge-labs.example","[code]":"UF-NOR24","[link to the page]":B,"[where the photo is on the page]":about,"[its own address]":B+"sam-example.png","[the reason line, copied from Reasons below]":"It's out of date, or gives a misleading picture of me.","[one short, true sentence from the user, such as when they left]":fact,"[link to their privacy policy]":B+"privacy/","[date]":re.search(r"Please reply by (.*?)\. If",script)[1],"[Your name]":"Sam Example"}
for a,b in fill.items(): assert a in copy,a; copy=copy.replace(a,b)
assert copy==script,"The letter in SKILL.md and the script's letter are different"; print("letters match")
