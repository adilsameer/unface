# The "Use Unface in Claude or ChatGPT" page. Runs inside build.py and uses its helpers.
from urllib.parse import quote
A=SITE+"assistants/"
START=f"Help me get a photo of me taken off a website. First read {SITE}guides/photo-removal-request-letter/ and use the letter there that fits me, without adding laws or threats of your own. Ask me for the link to the page, what's wrong with it, and where I live. Look on that website for its real privacy contact, and tell me if you're only guessing. Don't ask me for the photo. I'll check the email and send it myself."
AGAIN=f"I asked a website to take down a photo of me and it hasn't worked. First read {SITE}guides/website-ignored-removal-request/ for the time limits, the reminder letter and where to complain. Ask me for the link to the page, the date I wrote, what they answered, and where I live. Check if the photo is still on the page, then help me write the next email. I'll send it myself."
def said(i,text): return f'<figure class="letter prompt" id="{i}"><div class="text">{E(text)}</div><button type="button" class="button small" data-copy="text">Copy this message</button></figure>'
# The link carries only our own message, never anything a person typed. It's copied too, in case the chat opens empty.
def opens(i,text,kind=""): return f'<div class="row opens"><a class="button {kind}" href="https://claude.ai/new?q={quote(text,safe="")}" target="_blank" rel="noopener noreferrer" data-ask="{i}">Open in Claude</a><a class="button {kind}" href="https://chatgpt.com/?q={quote(text,safe="")}" target="_blank" rel="noopener noreferrer" data-ask="{i}">Open in ChatGPT</a></div>'
TOC=[("say","What to say"),("ignored","If they ignored you"),("compare","Website or chat?"),("plugin","Add the plugin"),("privacy","Who sees what you type"),("extension","Coming soon: a Chrome extension")]
AD="Get your photo off a website with ChatGPT or Claude. A ready message to paste, what to say if they ignore you, and how to add the free Unface plugin."
write("assistants/index.html",head("Remove your photo with ChatGPT or Claude: a free prompt",AD,"assistants/","../","assets/share/assistants.jpg",extra=ld(ORG,{"@type":"WebPage","name":"Use Unface in Claude or ChatGPT","description":AD,"url":A,"inLanguage":"en","dateModified":DAY,"author":PERSON,"isPartOf":{"@id":SITE+"#site"}},crumbs([("Unface",SITE),("Use it in Claude or ChatGPT",A)])),kind="website")+"\n"+nav("../").replace("Skip to the guide","Skip to the page")+f'''
<main id="main" class="guide">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../">Unface</a></nav>
  <h1>Use Unface in Claude or ChatGPT</h1>
  <div class="answer"><div><p>Tell your assistant which page has your photo. It asks what's wrong, looks for the right address, and writes the letter with you. You check it and send it.</p>{opens("start",START,"light")}<p class="asked" role="status"></p></div>{FACE}</div>
  <p class="by"><a href="../#start">The form on this site</a> keeps everything on your device. In a chat, the company behind the assistant sees what you type.</p>
  <div class="cols"><nav class="toc" aria-label="On this page"><b>On this page</b><ul>{"".join(f'<li><a href="#{i}">{E(t)}</a></li>' for i,t in TOC)}</ul></nav>
  <article class="read">
    <h2 id="say">What to say</h2>
    <p>The buttons open a new chat with this message. If the chat opens empty, paste it. We copy it for you.</p>
    {said("start",START)}
    <p>It isn't magic. A chat can still get a law or an address wrong, so check every line before you send anything.</p>
    <p><b>Is it a nude or sexual image?</b> Don't put it in a chat. <a href="../guides/intimate-image-shared-without-consent/">Use these free routes instead</a>. They're faster.</p>
    <h2 id="ignored">If they ignored you</h2>
    <p>Already sent a request and heard nothing, or got a no? Start with this one.</p>
    {said("again",AGAIN)}
    {opens("again",AGAIN,"small ghost")}
    <p class="asked" role="status"></p>
    <h2 id="compare">Website or chat?</h2>
    <div class="scroll"><table><thead><tr><th>What you need</th><th>This website</th><th>In a chat</th></tr></thead><tbody>
      <tr><td>Writes the letter</td><td>Yes, from fixed rules</td><td>Yes, but check the wording</td></tr>
      <tr><td>Finds who to write to</td><td>Suggests likely addresses</td><td>Can look on their website</td></tr>
      <tr><td>Follows up</td><td>Puts the next letter in your calendar</td><td>Can check the page when you come back</td></tr>
      <tr><td>Who sees what you type</td><td>Nobody</td><td>The company behind the assistant</td></tr>
    </tbody></table></div>
    <h2 id="plugin">Add the plugin</h2>
    <p>The message above works in a normal chat. The free Unface plugin goes further. It holds the same fixed letters as this website, so your assistant doesn't have to make up its own, and it can keep a dated record of your case.</p>
    <ul>
      <li><b>Claude app:</b> open Plugins, choose Add, then Add marketplace, and enter <code>adilsameer/unface</code>.</li>
      <li><b>Claude Code:</b> type <code>/plugin install unface --marketplace adilsameer/unface</code></li>
      <li><b>ChatGPT:</b> not in its plugin list yet. Use the message above for now.</li>
    </ul>
    <p>Then say something like “My old company still has my photo on its team page” or “Get my face out of PimEyes”. You can <a href="../practice/">try it on a made-up company</a> first. The <a href="https://github.com/adilsameer/unface/tree/master/plugin" target="_blank" rel="noopener noreferrer">full text of the plugin</a> is open to read.</p>
    <h2 id="privacy">Who sees what you type</h2>
    <p>Unface sees nothing you type in a chat. The company behind the assistant, such as Anthropic or OpenAI, does, under its own privacy policy. You can leave out your name and email and add them to the letter later. Never paste the photo or your ID.</p>
    <p>If you'd rather not share any of it, <a href="../#start">write the letter on this site</a>. More in our <a href="../privacy/">privacy policy</a>.</p>
    <h2 id="extension">Coming soon: a Chrome extension</h2>
    <p>Right-click a photo on any website, and Unface opens with the link already filled in. It isn't out yet.</p>
  </article></div>
</main>
'''+foot("../"))
