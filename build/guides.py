# The words of every guide. Markup is plain HTML; {{x}} pieces are filled in by build.py.
G=[]
def guide(slug,**k): k["slug"]=slug; G.append(k)

guide("remove-photo-from-website",
 title="How to remove your photo from a website (free letter)", h1="How to get your photo removed from a website", row="I don't know where to start",
 desc="Find the owner, name the right law, send one clear email and set a date. Step by step, with the deadline for each country and a free letter you can send today.",
 answer="Ask the website's owner in writing. Give the exact page link, say you're the person in the photo, give your reason, name the law that applies where you live, and set a date for a reply. If the site has its own removal form, use that first. When the photo is gone, ask Google to refresh its results.",
 cta=("","Write my letter"),
 body="""
<h2>1. Save what you need first</h2>
<p>Do this before you contact anyone, because the page may change once they read your email.</p>
<ul><li>The link to the page the photo is on.</li><li>The link to the photo itself. Right-click it and choose "Copy image address", or press and hold it on a phone.</li><li>The date, and a screenshot of the page.</li></ul>
<p>If it's a sexual image of anyone under 18, don't save or screenshot it. Go straight to <a href="../intimate-image-shared-without-consent/">the faster routes for intimate images</a>.</p>
<h2>2. Use the right door</h2>
<p><b>Social media.</b> Report the post inside the app and choose the privacy reason. An email to a big platform is slower than its own form.</p>
<p><b>Any other website.</b> Write to the owner. Look for a privacy, contact or legal page. If there isn't one, <a href="../find-website-owner-contact/">here's how to find who runs the site</a>.</p>
<p><b>A search engine.</b> Google only points at the photo. Get it off the website first, then <a href="../remove-photo-from-google/">deal with Google</a>.</p>
<h2>3. Give a reason that carries weight</h2>
<div class="scroll"><table><thead><tr><th>Your situation</th><th>Why it helps</th></tr></thead><tbody>
<tr><td>You never agreed</td><td>In many countries they need a legal basis to publish a photo that identifies you.</td></tr>
<tr><td>You agreed, but changed your mind</td><td>Where they relied on your consent, laws such as the GDPR and Canada's PIPEDA let you withdraw it.</td></tr>
<tr><td>It's used to sell something</td><td>Using your face in an advert usually needs your permission. <a href="../coaching-institute-using-my-photo/">India's coaching rules</a> are a clear example.</td></tr>
<tr><td>You were a child</td><td>The GDPR gives this extra weight, even if you're an adult now.</td></tr>
<tr><td>You took the photo</td><td>You probably own the copyright, which is a separate and often faster route.</td></tr>
</tbody></table></div>
<p>One common mistake: being <em>in</em> a photo doesn't make it yours. The copyright usually belongs to whoever took it, so don't send a copyright notice for a photo somebody else took unless you know you own it.</p>
<h2>4. Name the law, and its deadline</h2>
{{lawtable}}
<h2>5. Send it, then put the date in your calendar</h2>
<p>Send one email, from your own address, to one or two addresses at most. Don't attach your ID. If they need to check who you are, they can ask. If the date passes with no answer, use <a href="../website-ignored-removal-request/">the next letter</a>.</p>
<h2>6. Clear up after it's gone</h2>
<p>The photo can stay in Google for a while after the website deletes it. Google's <a href="https://support.google.com/websearch/answer/6349986" target="_blank" rel="noopener">refresh outdated content tool</a> speeds that up.</p>
<h2>When a website can say no</h2>
<p>None of these rights is absolute. News reporting, public interest, legal duties and court cases are common reasons to refuse. Ask them to give the reason in writing, so you have something to show a regulator.</p>""",
 sources=[("Google: remove an image","https://support.google.com/websearch/answer/4628134"),("GDPR, Article 17","https://eur-lex.europa.eu/eli/reg/2016/679/oj"),("India's IT Rules, as amended in February 2026","https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf"),("California Consumer Privacy Act","https://oag.ca.gov/privacy/ccpa")],
 next=["photo-removal-request-letter","find-website-owner-contact","remove-photo-from-google"])

guide("photo-removal-request-letter",
 title="Photo removal request letter: free templates to copy", h1="Photo removal request letters you can copy", row="I just need the letter",
 desc="Three ready-to-send emails asking a website to take down your photo: a general one, one for the GDPR and one for India's IT Rules. Free to copy and change.",
 answer="A good photo removal request has six parts: who you are, the exact link, your reason, what you want deleted, the law that applies, and a date to reply by. Keep it short, calm and factual. Copy one of the letters below, or answer four questions and get one written for your case.",
 cta=("","Write one for my case"),
 body="""
<h2>The general letter</h2>
<p>Use this if you're not sure which law applies. It asks, rather than demands.</p>
{{letter:plain}}
<h2>The GDPR letter, for the EU and UK</h2>
<p>This one is for a photo you once agreed to. If you never agreed, take out the line about withdrawing consent. In the UK, write "UK GDPR" instead. More in <a href="../gdpr-photo-removal/">the GDPR guide</a>.</p>
{{letter:gdpr}}
<h2>The letter for India</h2>
<p>Send it to the site's Grievance Officer. It's for sites that host what other people post. More in <a href="../remove-photo-from-website-india/">the India guide</a>.</p>
{{letter:india}}
<h2>What to leave out</h2>
<ul><li><b>Your ID.</b> Offer it only if they ask, and cover everything they don't need.</li><li><b>Threats you won't follow through on.</b> A date and a named law do more.</li><li><b>A copyright claim you can't back up.</b> The person who took the photo usually owns it.</li><li><b>The photo itself,</b> if it's an intimate image. The link is enough.</li></ul>
<h2>Who to send it to</h2>
<p>Use the address on the site's privacy or contact page if there is one. If not, <a href="../find-website-owner-contact/">try these addresses</a>. Some will bounce, and that's normal.</p>""",
 sources=[("GDPR, Articles 12 and 17","https://eur-lex.europa.eu/eli/reg/2016/679/oj"),("India's IT Rules, as amended in February 2026","https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf")],
 next=["remove-photo-from-website","website-ignored-removal-request","find-website-owner-contact"])

guide("remove-photo-from-google",
 title="How to remove your photo from Google Search and Images", h1="How to remove your photo from Google", row="My photo shows up on Google",
 desc="Google can hide a photo from results, but only the website can delete it. The cases Google acts on, the right form for each, and the order to do things in.",
 answer="Google can hide a photo from its results, but it can't delete it from the website it's on. Ask the website first. Google will consider removing a result itself in some cases: the person is under 18, the image is sexual, it shows private details such as an ID, the site charges money for removal, or the photo has already been deleted.",
 cta=("","Write to the website"),
 body="""
<h2>Which Google form fits you?</h2>
<div class="scroll"><table><thead><tr><th>Your situation</th><th>What to use</th></tr></thead><tbody>
<tr><td>The website already deleted the photo, but Google still shows it</td><td><a href="https://support.google.com/websearch/answer/6349986" target="_blank" rel="noopener">Refresh outdated content</a></td></tr>
<tr><td>The person in it is under 18 now</td><td><a href="https://support.google.com/websearch/answer/10949130" target="_blank" rel="noopener">Remove images of minors</a>. Send links to the image itself, not to the page. A parent can do it. Google may refuse if the image is newsworthy.</td></tr>
<tr><td>It's a sexual image of you, real or fake</td><td><a href="https://support.google.com/websearch/answer/16854698" target="_blank" rel="noopener">Remove personal sexual images</a>, straight from the image results. You need to be signed in.</td></tr>
<tr><td>It shows your ID, signature or other private details</td><td><a href="https://support.google.com/websearch/answer/9673730" target="_blank" rel="noopener">Remove my private info</a></td></tr>
<tr><td>The site wants money to take it down</td><td><a href="https://support.google.com/websearch/answer/9172218" target="_blank" rel="noopener">Exploitative removal practices</a></td></tr>
<tr><td>You're in Europe or the UK and it appears when people search your name</td><td><a href="https://support.google.com/legal/answer/10769224" target="_blank" rel="noopener">Right to be forgotten</a>. It hides the page from searches for your name only.</td></tr>
<tr><td>You took the photo</td><td><a href="https://support.google.com/legal/answer/3110420" target="_blank" rel="noopener">Google's legal help</a>, for a copyright request</td></tr>
</tbody></table></div>
<h2>Do it in this order</h2>
<ol><li><b>Open the result.</b> Copy the link of the page the photo sits on, not the Google link.</li><li><b>Write to that website.</b> If the photo goes, it goes for every search engine, not just Google.</li><li><b>Refresh Google.</b> Once the page has changed, use the outdated content tool.</li><li><b>Look for copies.</b> Search with the image itself, because other sites may have reused it.</li></ol>
<h2>What Google usually won't remove</h2>
<p>An ordinary, lawful photo of an adult that you simply don't like. That isn't on Google's list, so the website is the only one who can help. Some countries give you more: in Europe and the UK, Google has to weigh your privacy against the public's interest in finding the page.</p>
<h2>Does this work for Bing and other search engines?</h2>
<p>No. Each search engine keeps its own results and has its own forms. That's one more reason to start with the website.</p>""",
 sources=[("Google: remove an image","https://support.google.com/websearch/answer/4628134"),("Google: images of minors","https://support.google.com/websearch/answer/10949130"),("Google: right to be forgotten overview","https://support.google.com/legal/answer/10769224"),("Google: exploitative sites","https://support.google.com/websearch/answer/9172218")],
 next=["remove-photo-from-website","opt-out-of-face-search-sites","find-website-owner-contact"])

guide("remove-photo-from-website-india",
 title="Remove your photo from a website in India: the 36-hour rule", h1="How to remove your photo from a website in India", row="I'm in India",
 desc="India's IT Rules changed in February 2026. Who to write to, the 36-hour and 2-hour limits, how to appeal, and a free letter.",
 answer="If the site hosts what other people post, complain to its Grievance Officer under Rule 3(2) of the IT Rules, 2021. Since February 2026 it should confirm your complaint within 24 hours and settle a request to remove something that invades your privacy within 36 hours. For nude, morphed or impersonating images, the limit is 2 hours.",
 cta=("place=in","Write my complaint"),
 body="""
<h2>The time limits, since February 2026</h2>
<div class="scroll"><table><thead><tr><th>What you're asking for</th><th>Before</th><th>Now</th></tr></thead><tbody>
<tr><td>Confirm they got your complaint</td><td>24 hours</td><td><b>24 hours</b></td></tr>
<tr><td>Remove nude, sexual, morphed or impersonating images of you</td><td>24 hours</td><td><b>2 hours</b></td></tr>
<tr><td>Remove content that invades your privacy</td><td>72 hours</td><td><b>36 hours</b></td></tr>
<tr><td>Settle any other complaint</td><td>15 days</td><td><b>7 days</b></td></tr>
</tbody></table></div>
<p>A site may argue that your photo doesn't invade your privacy, and treat it as an ordinary complaint. Then the 7-day limit applies.</p>
<h2>Which websites have to follow this?</h2>
<p>The rule is for <b>intermediaries</b>: services that carry what other people post. Social networks, forums, marketplaces, video sites and blog hosts are examples.</p>
<p>It doesn't fit a company that put your photo on its own website. You can still write and ask. When the form asks who put the photo up, choose “The website itself”, and the letter leaves this rule out. If you're not sure, it says “if you're an intermediary” instead. If your case is a <a href="../coaching-institute-using-my-photo/">coaching institute</a> or a <a href="../wedding-photographer-posted-my-photos/">wedding photographer</a>, there's a more useful rule.</p>
<h2>How to find the Grievance Officer</h2>
<p>The rules say an intermediary must publish the officer's name and contact details. Look at the bottom of the site for "Grievance", "Contact" or "Legal", or in its terms. If there's nothing, try <code>grievance@</code> followed by the site's address.</p>
<h2>The letter</h2>
{{letter:india}}
<h2>If they ignore you or say no</h2>
<p>You can appeal to the <a href="https://gac.gov.in/" target="_blank" rel="noopener">Grievance Appellate Committee</a> online within 30 days. Keep your complaint, the date you sent it and any reply.</p>
<h2>If it's an intimate image, or someone is threatening you</h2>
<p>Report it at <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener">cybercrime.gov.in</a> or call <b>1930</b>. In an emergency, call <b>112</b>. <a href="../intimate-image-shared-without-consent/">More on intimate images</a>.</p>
<h2>What about India's new data protection law?</h2>
<p>The Digital Personal Data Protection Act includes a right to erasure, but that part isn't expected to start until May 2027. Until then, a letter that relies on it is easy to brush off. That's why Unface uses the IT Rules.</p>""",
 sources=[("IT Rules, 2021, as amended on 10 February 2026 (MeitY)","https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf"),("Grievance Appellate Committee","https://gac.gov.in/"),("Bar and Bench on the shorter time limits","https://www.barandbench.com/amp/story/news/law-policy/centre-amends-it-rules-to-regulate-ai-generated-content-takedown-timelines-reduced")],
 next=["coaching-institute-using-my-photo","wedding-photographer-posted-my-photos","website-ignored-removal-request"])

guide("gdpr-photo-removal",
 title="GDPR photo removal: how to ask for erasure (EU and UK)", h1="Using the GDPR to get your photo removed", row="I'm in Europe or the UK",
 desc="A photo that identifies you is personal data. The Article 17 grounds that fit photos, the one-month deadline, when they can refuse, and a free letter.",
 answer="A photo in which you can be recognised is personal data, so you can ask for it to be erased under Article 17 of the GDPR or the UK GDPR. They have to respond within one month. Your strongest grounds are usually that you've withdrawn consent, that you object, or that there was never a lawful reason to publish it.",
 cta=("place=eu","Write my erasure request"),
 body="""
<h2>Which ground fits your photo?</h2>
<div class="scroll"><table><thead><tr><th>Ground</th><th>Use it when</th></tr></thead><tbody>
<tr><td>Article 17(1)(a): no longer needed</td><td>You've left the job, club or school it was taken for.</td></tr>
<tr><td>Article 17(1)(b): consent withdrawn</td><td>You said yes before, and they relied on that.</td></tr>
<tr><td>Article 17(1)(c): you object</td><td>They say they have a "legitimate interest". They need strong reasons to carry on.</td></tr>
<tr><td>Article 17(1)(d): unlawful</td><td>You never agreed, and there was no other lawful basis.</td></tr>
</tbody></table></div>
<p>You can use more than one. If you were a child when it was taken, say so, because Recital 65 gives that particular weight.</p>
<h2>The letter</h2>
{{letter:gdpr}}
<h2>How long do they have?</h2>
<p>One month from the day they get it. They can add two more months if it's complicated, but they have to tell you why within the first month. It's free.</p>
<h2>When can they refuse?</h2>
<ul><li>Journalism, and other uses protected by freedom of expression.</li><li>A legal duty to keep it.</li><li>Archives and research in the public interest.</li><li>Legal claims.</li></ul>
<p>The GDPR also doesn't cover purely personal or household use, such as a friend's private album. A public page is a different matter.</p>
<h2>In the UK: complain to them first</h2>
<p>Since 19 June 2026, every organisation in the UK must have a way to take data protection complaints, and must acknowledge yours within 30 days. If that doesn't fix it, <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener">complain to the ICO</a>.</p>
<h2>In the EU: go to your regulator</h2>
<p>Complain to the data protection authority where you live or work, or where the problem happened. <a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en" target="_blank" rel="noopener">Find yours here</a>. It's free.</p>""",
 sources=[("GDPR, full text","https://eur-lex.europa.eu/eli/reg/2016/679/oj"),("ICO: new complaints law now in force, June 2026","https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/06/new-data-protection-complaints-law-now-in-force/"),("EDPB: list of data protection authorities","https://www.edpb.europa.eu/about-edpb/about-edpb/members_en")],
 next=["former-employer-using-my-photo","photo-removal-request-letter","website-ignored-removal-request"])

guide("former-employer-using-my-photo",
 title="Former employer still using your photo? How to stop it", h1="Your former employer still has your photo online", row="My old company still has my photo",
 desc="You've left, but your face is still on the team page. What regulators and courts have decided, what to ask for, and a short email to send to HR today.",
 answer="Email HR and the company's privacy contact, say when you left, list every page and post your photo is on, and ask for all of them to be removed. In Europe and the UK, regulators and courts have often sided with people who left: Belgium's authority says a few weeks is enough time to take your details and photo down.",
 cta=("why=changed,wrong&by=site","Write to my old employer"),
 body="""
<h2>What to ask for</h2>
<p>Companies often fix the team page and forget the rest. List all of it:</p>
<ul><li>The team or "about us" page</li><li>LinkedIn, Instagram, YouTube and other company accounts</li><li>Job adverts, brochures and case studies</li><li>Old versions of the page, and the image file itself</li></ul>
<h2>What regulators and courts have said</h2>
<div class="scroll"><table><thead><tr><th>Where</th><th>What happened</th></tr></thead><tbody>
<tr><td>Belgium</td><td>The data protection authority said a former worker's name, role and photo should come off the site as soon as possible. A few weeks is enough.</td></tr>
<tr><td>Denmark</td><td>The regulator seriously criticised a firm that still showed a former employee in its videos three months after he asked.</td></tr>
<tr><td>Germany</td><td>A court awarded €10,000 to a former employee whose photos and videos were still used to advertise the company.</td></tr>
<tr><td>Kenya</td><td>The data commissioner ordered an employer to pay KSh 500,000 for using a former employee's photo in marketing.</td></tr>
</tbody></table></div>
<p>Every case depends on its facts, and other countries may decide differently. Group photos are harder than a portrait of you alone.</p>
<h2>A short email that usually works</h2>
<p>Start friendly. Most of the time nobody remembered.</p>
{{custom:
Subject: Please remove my photo from the company's website and accounts
|
Hello,

I left [company] on [date]. My photo is still online here:
[link 1]
[link 2]

Please remove it from these pages and from any other company accounts, adverts and documents, and delete the image files. If I gave permission before, I'm withdrawing it now.

Please confirm by [date, about two weeks from now] that it's done.

Thank you,
[Your name]
}}
<p>If that doesn't work, send the formal version with the law in it.</p>
<h2>Did I sign something?</h2>
<p>Maybe. Check your contract and any photo release form. In Europe and the UK, consent can be withdrawn at any time, but a company may say it relied on a contract or paid you for the shoot. If money or a signed release is involved, get advice first.</p>
<h2>What if I'm in India or the US?</h2>
<p>There's no single rule that forces a company to take a former employee's photo off its own site. In California, using someone's likeness in advertising without consent is restricted by Civil Code section 3344. Elsewhere, a clear, polite request to HR is still the best first step.</p>""",
 sources=[("Fox Rothschild on the Belgian decision","https://dataprivacy.foxrothschild.com/2022/11/articles/european-union/gdpr/caveat-employer-in-the-eu-and-california-employers-must-beware/"),("Ius Laboris on the Danish decision","https://iuslaboris.com/insights/dont-forget-the-right-to-be-forgotten-employer-criticised-by-the-danish-dpa/"),("L&E Global on the German judgment","https://leglobal.law/2023/10/24/germany-employer-sentenced-to-payment-of-10-00000-eur-in-damages-for-unauthorised-use-of-photographic-material-showing-a-former-employee/"),("Kenyans.co.ke on the Kenyan ruling","https://www.kenyans.co.ke/news/127208-former-employee-wins-ksh500000-after-company-used-his-photo-marketing")],
 next=["gdpr-photo-removal","photo-removal-request-letter","website-ignored-removal-request"])

guide("coaching-institute-using-my-photo",
 title="Coaching institute using your photo? You can stop it", h1="A coaching institute is using your photo", row="A coaching institute put me on a banner",
 desc="Coaching centres in India need your written consent to use your photo, given after your selection. What to send, and where to complain if they won't stop.",
 answer="In India, a coaching centre can't use your name, photo, video or testimonial in an advert without your written consent, and that consent has to be taken after your selection, not when you joined. Ask them in writing to stop. If they don't, complain to the National Consumer Helpline on 1915.",
 cta=("place=in&why=ads,noconsent&by=site","Write a letter for their website"),
 body="""
<h2>The rule</h2>
<p>It comes from the <b>Guidelines for Prevention of Misleading Advertisement in Coaching Sector, 2024</b>, issued by the Central Consumer Protection Authority on 13 November 2024. Clause 4(2) says a successful candidate's name, photo, testimonial or video can't be used in an advert without written consent, taken after the selection.</p>
<h2>"But I signed a form when I joined"</h2>
<p>A form you signed at admission isn't enough under these guidelines. The point of the rule is that students shouldn't have to give away their photo to get a seat.</p>
<h2>Who it covers</h2>
<ul><li>Centres that teach <b>more than 50 students</b>.</li><li>Tuition, exam preparation and similar teaching.</li><li>Not sports, dance, theatre, other creative classes or counselling.</li></ul>
<p>If you weren't selected, or you never studied there and they still used your face, ask them to remove it anyway. A false claim about you may also be a misleading advert.</p>
<h2>What to send</h2>
{{custom:
Subject: Remove my photo from your advertisements
|
Hello,

You are using my name and photo in your advertising, here:
[link, or where the banner is]

I did not give you written consent for this after my selection. The Guidelines for Prevention of Misleading Advertisement in Coaching Sector, 2024, clause 4(2), require it.

Please remove my name, photo and any testimonial from your website, social media, banners and printed material within 7 days, and confirm in writing when it's done.

If you don't, I'll complain to the National Consumer Helpline and the Central Consumer Protection Authority.

[Your name]
[Course and year]
}}
<p>Take photos of the banner with the date and place before you send it.</p>
<h2>Where to complain</h2>
<ul><li><b>Call 1915</b>, the National Consumer Helpline, or use <a href="https://consumerhelpline.gov.in/" target="_blank" rel="noopener">consumerhelpline.gov.in</a>.</li><li><b>Message 8800001915</b> on WhatsApp.</li><li>If the photo is on Instagram, YouTube or Facebook, report the post there too.</li></ul>
<p>Complaints do lead somewhere. The authority has fined 24 coaching institutes a total of ₹77.6 lakh for misleading adverts.</p>""",
 sources=[("Government press release on the guidelines, 13 November 2024","https://pib.gov.in/PressReleasePage.aspx?PRID=2073013"),("Full text of the guidelines","https://livelaw.in/pdf_upload/guidelines-for-prevention-of-misleading-advertisement-in-coaching-sector-2024-571711.pdf"),("Government press release on penalties","https://www.pib.gov.in/PressReleasePage.aspx?PRID=2114829"),("National Consumer Helpline","https://consumerhelpline.gov.in/public/contact")],
 next=["remove-photo-from-website-india","photo-removal-request-letter","website-ignored-removal-request"])

guide("wedding-photographer-posted-my-photos",
 title="Wedding photographer posted your photos? Your rights", h1="Your wedding photographer posted your photos", row="My wedding photographer posted us",
 desc="Can a photographer post your wedding? It depends on your contract and country. In India and the UK the law starts on your side. What to check and send.",
 answer="Check your contract first, because a line about \"portfolio use\" may allow it. If the contract says nothing, the law is often on your side in India, where the person who paid is normally the first owner of the copyright, and in the UK, where people who commission private photos have a right to stop them being shown publicly.",
 cta=("why=noconsent&by=site","Write to the photographer"),
 body="""
<h2>Your country makes a big difference</h2>
<div class="scroll"><table><thead><tr><th>Where</th><th>If the contract says nothing</th></tr></thead><tbody>
<tr><td>India</td><td>If you paid for the photos, you're normally the first owner of the copyright. Copyright Act 1957, section 17(b).</td></tr>
<tr><td>United Kingdom</td><td>The photographer usually owns the copyright. But if you hired them for private and domestic purposes, section 85 of the Copyright, Designs and Patents Act 1988 gives you the right not to have the photos shown to the public.</td></tr>
<tr><td>European Union</td><td>The photos are your personal data, so you can object or withdraw consent under the <a href="../gdpr-photo-removal/">GDPR</a>.</td></tr>
<tr><td>United States</td><td>The photographer usually owns the copyright. Your contract matters most.</td></tr>
</tbody></table></div>
<h2>Read these parts of the contract</h2>
<p>Look for the words portfolio, marketing, social media, promotion, model release and copyright. If you agreed to portfolio use, you can still ask. Many photographers will take photos down for a client who asks nicely.</p>
<h2>What to send</h2>
{{custom:
Subject: Please take down our wedding photos
|
Hello [name],

Thank you again for photographing our wedding on [date]. We've seen some of the photos online, here:
[link]

We'd like to keep them private. Please remove them from your website, social media and anywhere else you've shared them, and don't use them in future adverts or competitions.

Our agreement doesn't give permission for this, and we didn't give it separately.

Please let us know by [date, about a week from now] that they're down.

Thank you,
[Your names]
}}
<p>Take out the last line but one if your agreement does mention portfolio use.</p>
<h2>I was a guest, not the couple</h2>
<p>The rights in India and the UK above belong to the people who hired the photographer. As a guest, ask the couple to help, or use privacy law where you live. For a photo of a child, say so clearly in the first line.</p>
<h2>A friend took the photos as a gift</h2>
<p>That may not count. In a 2012 case in England, the High Court rejected the argument that photos taken by a friend as a present had been commissioned.</p>""",
 sources=[("India: Copyright Act, 1957","https://www.indiacode.nic.in/bitstream/123456789/1367/1/a195714.pdf"),("UK: Copyright, Designs and Patents Act 1988, section 85","https://www.legislation.gov.uk/ukpga/1988/48/section/85"),("McNae's on the 2012 case","https://learninglink.oup.com/access/content/mcnaes26e-resources/mcnaes26e-chapter-29-additional-material")],
 next=["photo-removal-request-letter","remove-photo-from-website-india","gdpr-photo-removal"])

guide("opt-out-of-face-search-sites",
 title="Face search opt-out list: every site, what it asks for", h1="How to opt out of face search websites", row="My face is on a face search site",
 desc="Direct opt-out links for PimEyes, FaceCheck.ID, Lenso.ai and Clearview AI, what each one asks for, and how to cover your ID before you send it.",
 answer="Each face search site has its own opt-out, and leaving one doesn't affect the others, so do them one at a time. PimEyes and FaceCheck.ID ask you to prove it's you with a photo, a live selfie or an ID. Cover everything on your ID except your photo. Opting out hides you from that search. It doesn't delete the original photos.",
 cta=("why=facesearch","Write to the original website"),
 body="""
<h2>The opt-out pages</h2>
<div class="scroll"><table class="three"><thead><tr><th>Site</th><th>What it asks for</th><th>Step by step</th></tr></thead><tbody>
<tr><td><a href="https://pimeyes.com/en/opt-out-request-form" target="_blank" rel="noopener">PimEyes</a></td><td>One photo per request, an ID with details covered, and your email. Adults only.</td><td><a href="../pimeyes-opt-out/">PimEyes guide</a></td></tr>
<tr><td><a href="https://facecheck.id/en/RemoveMyPhotos" target="_blank" rel="noopener">FaceCheck.ID</a></td><td>A live selfie, or an ID with details covered. It's free.</td><td><a href="../facecheck-id-remove-my-photos/">FaceCheck.ID guide</a></td></tr>
<tr><td><a href="https://www.clearview.ai/privacy-and-requests" target="_blank" rel="noopener">Clearview AI</a></td><td>A form for people who live in one of 13 US states</td><td><a href="../clearview-ai-opt-out/">Clearview AI guide</a></td></tr>
<tr><td><a href="https://lenso.ai/en/opt-out" target="_blank" rel="noopener">Lenso.ai</a></td><td>One clear, unedited photo with only you in it, your name, your email and a short description. You also agree to your photo going to a company called EyeMatch AI.</td><td>Use their form</td></tr>
</tbody></table></div>
<p>You don't need to pay for any of these. <a href="../photo-removal-services-compared/">What the paid services actually do</a>.</p>
<h2>Cover your ID first</h2>
<p>If a site needs your ID, black out the number, address, date of birth and signature before you send it. Leave your photo, and only what the form says it needs. <a href="{{home}}#start">Unface</a> has a tool for this in its last step. It works on your own device, and your ID never leaves it.</p>
<h2>Then remove the source</h2>
<p>A face search only points to pages that already exist. If the photo stays on the website, another tool can find it again. Note the pages it found, then <a href="../remove-photo-from-website/">ask each website to remove the photo</a>.</p>
<h2>If they refuse or go quiet</h2>
<p>In the EU and UK, face data used to identify you is biometric data, which has extra protection under Article 9 of the GDPR. You can <a href="../gdpr-photo-removal/">send an erasure request</a> and complain to your regulator.</p>
<h2>Does Unface search for my face?</h2>
<p>No, and it never will. A tool that can find your face can find anyone's.</p>""",
 sources=[("PimEyes opt-out form","https://pimeyes.com/en/opt-out-request-form"),("FaceCheck.ID removal page","https://facecheck.id/en/RemoveMyPhotos"),("Clearview AI privacy requests","https://www.clearview.ai/privacy-and-requests"),("Lenso.ai opt-out form","https://lenso.ai/en/opt-out")],
 next=["pimeyes-opt-out","facecheck-id-remove-my-photos","find-photos-of-yourself-online"])

guide("intimate-image-shared-without-consent",
 title="Intimate image shared without consent: fastest help", h1="Someone shared an intimate image of you", row="Someone shared an intimate image of me",
 desc="You didn't do anything wrong, and there are fast, free routes. Where to report first, by age and country, and how to block copies without uploading the image.",
 answer="This isn't your fault, and you don't have to write a letter first. If you were 18 or over in the image, use StopNCII to help block copies. If you were under 18, use Take It Down, which is free and lets you stay anonymous. Then report it to the platform. In the US it has 48 hours to act. In India it has 2.",
 cta=None, urgent=True,
 body="""
<h2>Start here</h2>
<div class="scroll"><table><thead><tr><th>You were</th><th>Use this first</th></tr></thead><tbody>
<tr><td>Under 18 in the image</td><td><a href="https://takeitdown.ncmec.org/" target="_blank" rel="noopener">Take It Down</a>, from anywhere. In the UK, also the <a href="https://www.iwf.org.uk/" target="_blank" rel="noopener">Internet Watch Foundation</a>.</td></tr>
<tr><td>18 or over in the image</td><td><a href="https://stopncii.org/" target="_blank" rel="noopener">StopNCII</a>. It makes a fingerprint of the image on your own device, so partner sites can block copies. The image isn't uploaded.</td></tr>
</tbody></table></div>
<p><b>If you were under 18, don't send, save or screenshot the image,</b> not even as proof. This is true even if you took it yourself.</p>
<h2>Then report it to the site</h2>
<ul><li><b>United States.</b> Under the TAKE IT DOWN Act, platforms that host people's posts have 48 hours to remove it after a valid request. If they don't, report them at <a href="https://takeitdown.ftc.gov/" target="_blank" rel="noopener">TakeItDown.ftc.gov</a>.</li><li><b>India.</b> Platforms have 2 hours. Also report it at <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener">cybercrime.gov.in</a> or call 1930.</li><li><b>Australia.</b> <a href="https://www.esafety.gov.au/report" target="_blank" rel="noopener">eSafety</a> can help get it removed.</li><li><b>Everywhere.</b> <a href="https://support.google.com/websearch/answer/16854698" target="_blank" rel="noopener">Ask Google to hide it</a>. This covers fakes too.</li></ul>
<h2>If someone is threatening to share it</h2>
<p>Don't pay, and don't send more. Keep the messages, the usernames and the dates, stop replying, and contact the police. If you're in danger now, call your local emergency number.</p>
<h2>It's a fake or an AI image</h2>
<p>The same routes apply. Google, the US law and India's 2-hour rule all cover images that were made or edited to look like you.</p>
<h2>You don't have to do this alone</h2>
<p>Ask someone you trust to sit with you, or to fill in the forms while you look away. If you're under 18, tell an adult you trust. You won't be in trouble for asking for help.</p>""",
 sources=[("Take It Down (NCMEC)","https://takeitdown.ncmec.org/"),("StopNCII","https://stopncii.org/"),("FTC: was your intimate image shared online?","https://consumer.ftc.gov/consumer-alerts/2026/09/was-your-intimate-image-shared-online-without-your-consent-heres-what-do"),("India's IT Rules, Rule 3(2)(b)","https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf"),("Google: explicit or intimate images","https://support.google.com/websearch/answer/13650142")],
 next=["remove-photo-from-google","remove-photo-from-website-india","website-ignored-removal-request"])

guide("fake-nudes-of-me",
 title="Someone made fake nudes of me: how to remove AI images", h1="Someone made fake or AI nudes of you", row="Someone made fake nudes of me",
 desc="Fake and AI-made nudes count as real abuse in the rules that matter. What to do in the first hour, how to block copies, and how fast sites must act by country.",
 answer="You didn't cause this, and a fake is treated like a real image by the main removal routes. If you're 18 or over in it, use StopNCII to help block copies. If you're under 18, use Take It Down. Then report it to the site as a nude or sexual image shared without consent. In the US, covered platforms have 48 hours. In India they have 2.",
 cta=None, urgent=True,
 body="""
<h2>In the first hour</h2>
<ol><li><b>Don't reply, and don't pay.</b> If someone is demanding money or more photos, read <a href="../blackmailed-with-photos/">what to do about blackmail</a>.</li><li><b>Write down the links,</b> the usernames, the date and the time. If everyone in the image is 18 or over, take screenshots of the page too.</li><li><b>Block copies.</b> Use one of the two buttons above.</li><li><b>Report it to the site</b> before you block the account, so you can still see the page.</li></ol>
<p><b>If you're under 18, don't save, send or screenshot the image,</b> even though it's fake. The links and usernames are enough.</p>
<h2>How blocking copies works with a fake</h2>
<p><a href="https://stopncii.org/" target="_blank" rel="noopener">StopNCII</a> accepts AI-made and edited images if they show you nude or partly nude and you were 18 or over. You need a copy of the image, but it stays on your device. The tool turns it into a code, and partner sites use the code to spot matches.</p>
<p>It has a limit. A cropped or filtered copy can get past it, so make a new case for each version you find.</p>
<h2>What to say when you report it</h2>
<p>Choose the option for nude or sexual images shared without consent, not "I don't like it" or "spam". Then paste this:</p>
{{custom:
Fake sexual image of me, shared without my consent
|
This is a fake sexual image of me. It was made or edited to look like me, and I never agreed to it.

Link: [link to the post or image]
Account that posted it: [username]

Please remove it, along with any copies.
}}
<h2>How fast sites must act</h2>
<div class="scroll"><table><thead><tr><th>Where you are</th><th>What the rules say</th></tr></thead><tbody>
<tr><td>United States</td><td>Under the TAKE IT DOWN Act, covered platforms must remove the image and known copies within 48 hours. Deepfakes count. If they don't, tell the FTC at <a href="https://takeitdown.ftc.gov/" target="_blank" rel="noopener">TakeItDown.ftc.gov</a>.</td></tr>
<tr><td>India</td><td>Platforms have 2 hours for nude or morphed images. Also report it at <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener">cybercrime.gov.in</a>.</td></tr>
<tr><td>Australia</td><td><a href="https://www.esafety.gov.au/report/image-based-abuse" target="_blank" rel="noopener">eSafety</a> can help get it removed. You don't have to report it to the site first.</td></tr>
<tr><td>United Kingdom</td><td>The <a href="https://revengepornhelpline.org.uk/" target="_blank" rel="noopener">Revenge Porn Helpline</a> helps adults report images for removal. Under 18s can use the <a href="https://www.iwf.org.uk/" target="_blank" rel="noopener">Internet Watch Foundation</a>.</td></tr>
</tbody></table></div>
<h2>Take it out of Google too</h2>
<p>Google can <a href="https://support.google.com/accounts/answer/17045517" target="_blank" rel="noopener">hide explicit images shared without consent</a>, and that includes fakes. You can ask it to filter copies that turn up later. The image stays on the website, so do both.</p>
<h2>What if I know who did it?</h2>
<p>Don't confront them before you've saved the links. Making or sharing these images is a crime in a growing number of places, so ask the police or a lawyer what applies where you live. If it's someone at school, a parent or teacher can report it with you.</p>
<h2>You don't have to do this alone</h2>
<p>Ask someone you trust to fill in the forms while you look away. If it feels like too much, <a href="https://findahelpline.com/" target="_blank" rel="noopener">Find A Helpline</a> lists free support lines by country.</p>""",
 sources=[("StopNCII: questions about AI and edited images","https://stopncii.org/faq/"),("FTC: was your intimate image shared online?","https://consumer.ftc.gov/consumer-alerts/2026/09/was-your-intimate-image-shared-online-without-your-consent-heres-what-do"),("Google: remove explicit or intimate content","https://support.google.com/accounts/answer/17045517"),("India's IT Rules, Rule 3(2)(b)","https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf"),("eSafety: what you can report","https://www.esafety.gov.au/report/image-based-abuse")],
 next=["blackmailed-with-photos","intimate-image-shared-without-consent","fake-profile-using-my-photos"])

guide("blackmailed-with-photos",
 title="Blackmailed with photos or a video call? Do this first", h1="Someone is blackmailing you with photos", row="Someone is blackmailing me with photos",
 desc="Sextortion advice in plain words: why not to pay, what to keep, how to lock down your accounts, who to report it to, and which 'recovery' services to avoid.",
 answer="Don't pay, and don't send anything else. Stop replying, keep the messages and usernames, and report it to the platform and the police. Paying usually leads to more demands. This happens to a lot of people, it isn't your fault, and asking for help is the right thing to do.",
 cta=None, urgent=True,
 body="""
<h2>Do these in order</h2>
<ol><li><b>Don't pay.</b> If you've already paid, stop now. The UK's National Crime Agency says there's no guarantee that paying ends the threats, and they will likely ask for more.</li><li><b>Keep the proof.</b> Save the chat, the usernames, phone numbers and any payment details they gave you. Don't delete the conversation.</li><li><b>Stop replying,</b> then block them everywhere they've contacted you.</li><li><b>Hide your friends and followers lists,</b> and set your accounts to private. You can deactivate an account for a while, but don't delete it, because you could lose the evidence.</li><li><b>Report the account</b> to the app, and report the crime using the table below.</li></ol>
<p><b>If you're under 18,</b> don't send or screenshot the image itself. Tell an adult you trust today. You won't be in trouble for asking for help.</p>
<h2>Block the image before it's shared</h2>
<p>You don't have to wait for them to post it. If you have the image or video, <a href="https://stopncii.org/" target="_blank" rel="noopener">StopNCII</a> (18 or over) and <a href="https://takeitdown.ncmec.org/" target="_blank" rel="noopener">Take It Down</a> (under 18) can create a code from it on your own device, so partner sites can spot it.</p>
<h2>Where to report it</h2>
<div class="scroll"><table><thead><tr><th>Where you are</th><th>Who to tell</th></tr></thead><tbody>
<tr><td>United States</td><td>Your local police and the FBI at <a href="https://tips.fbi.gov/" target="_blank" rel="noopener">tips.fbi.gov</a>. If you're under 18, the <a href="https://report.cybertip.org/" target="_blank" rel="noopener">CyberTipline</a>.</td></tr>
<tr><td>India</td><td><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener">cybercrime.gov.in</a>. If you've sent money, call <b>1930</b> straight away.</td></tr>
<tr><td>United Kingdom</td><td>The police on 101. Adults can also talk to the <a href="https://revengepornhelpline.org.uk/" target="_blank" rel="noopener">Revenge Porn Helpline</a>.</td></tr>
<tr><td>Australia</td><td><a href="https://www.esafety.gov.au/key-issues/image-based-abuse/take-action/deal-with-sextortion" target="_blank" rel="noopener">eSafety</a>, and the police if you've lost money or feel unsafe.</td></tr>
<tr><td>Anywhere</td><td>Your local police. If you're in danger now, call your emergency number.</td></tr>
</tbody></table></div>
<h2>Be careful who offers to "fix" it</h2>
<p>Some companies charge a lot of money and promise to stop the blackmailer or delete the images. The US Federal Trade Commission has sued one, saying it made false promises to people who were being blackmailed. Every route on this page is free.</p>
<h2>If they've already shared it</h2>
<p>Go to <a href="../intimate-image-shared-without-consent/">someone shared an intimate image of you</a>. If the image is fake, go to <a href="../fake-nudes-of-me/">fake or AI nudes</a>.</p>
<h2>If this feels like too much</h2>
<p>Please talk to someone now, even if it's late. <a href="https://findahelpline.com/" target="_blank" rel="noopener">Find A Helpline</a> lists free support lines by country. People do get through this.</p>""",
 sources=[("National Crime Agency: sextortion","https://nationalcrimeagency.gov.uk/what-we-do/crime-threats/kidnap-and-extortion/sextortion"),("eSafety: deal with sexual extortion","https://www.esafety.gov.au/key-issues/image-based-abuse/take-action/deal-with-sextortion"),("FTC: avoid deceptive sextortion services","https://www.consumer.ftc.gov/consumer-alerts/2026/10/how-avoid-deceptive-sextortion-assistance-services-and-find-real-help"),("StopNCII: common questions","https://stopncii.org/faq/")],
 next=["fake-nudes-of-me","intimate-image-shared-without-consent","fake-profile-using-my-photos"])

guide("fake-profile-using-my-photos",
 title="Fake profile using your photos? How to get it removed", h1="Someone made a fake profile with your photos", row="Someone made a fake profile of me",
 desc="How to report a fake Instagram or Facebook account that uses your photos, what proof they ask for, what to do if they say no, and India's 2-hour rule.",
 answer="Save the profile link and screenshots first, then report it as someone pretending to be you. On Instagram and Facebook, use the impersonation form instead of the normal report button, because it lets you prove who you are. In India, platforms have 2 hours to act on an account that impersonates you.",
 cta=("why=fake,noconsent","Write to a site that won't act"),
 body="""
<h2>Before you report it</h2>
<ul><li>Copy the link to the profile, not only the username. Usernames can change.</li><li>Take screenshots of the profile, the photos and any messages it sent.</li><li>Tell your friends on your real account, so nobody sends it money or replies.</li></ul>
<h2>Use the right form</h2>
<div class="scroll"><table><thead><tr><th>Where it is</th><th>How to report it</th></tr></thead><tbody>
<tr><td>Instagram or Threads</td><td>The <a href="https://help.instagram.com/contact/636276399721841" target="_blank" rel="noopener">impersonation form</a>. Only you, or someone who represents you such as a parent, can send it. It asks for a photo of your ID.</td></tr>
<tr><td>Facebook</td><td>The <a href="https://www.facebook.com/help/contact/295309487309948" target="_blank" rel="noopener">impostor account form</a>. You can open it without logging in.</td></tr>
<tr><td>Dating apps and other sites</td><td>Look for "report profile", then "fake" or "using my photos". If there's no option, write to them.</td></tr>
</tbody></table></div>
<p>Before you send an ID, cover what they don't need, such as the ID number and address. The last step of <a href="{{home}}#start">Unface</a> has a free tool that does it on your own device.</p>
<h2>If you're in India</h2>
<p>Complain to the platform's Grievance Officer and say the account is <b>impersonating you</b>. Under Rule 3(2)(b) of the IT Rules, platforms have 2 hours to act on impersonation, including morphed images. You can also report it at <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener">cybercrime.gov.in</a>, which has a category for fake profiles.</p>
<h2>They said it doesn't break the rules</h2>
<p>This happens when an account uses your photos with a different name, because the platform may not see it as "pretending to be you". Try these:</p>
<ol><li>Ask for a review of the decision. Say that the photos are of you and that you didn't agree.</li><li>Report the photos one by one for privacy.</li><li>If you took the photos yourself, such as selfies, report them for copyright. You usually own the copyright in a photo you took.</li></ol>
<h2>If it's asking people for money</h2>
<p>Report it to the police as well, and warn the people it contacted. In India, anyone who has sent money should call <b>1930</b> straight away.</p>
<h2>If the profile has nude or sexual images</h2>
<p>Use the faster route: <a href="../intimate-image-shared-without-consent/">someone shared an intimate image of you</a>, or <a href="../fake-nudes-of-me/">fake or AI nudes</a>.</p>""",
 sources=[("Instagram: report an impersonation account","https://help.instagram.com/contact/636276399721841"),("Facebook: report an impostor account","https://www.facebook.com/help/contact/295309487309948"),("India's IT Rules, Rule 3(2)(b)","https://www.meity.gov.in/static/uploads/2026/02/550681ab908f8afb135b0ad42816a1c9.pdf"),("MHA: how to report other cyber crimes in India","https://www.nicdc.in/images/MHA-CitizenManualReportOtherCyberCrime-v10.pdf")],
 next=["remove-photo-from-website-india","fake-website-has-my-photo","website-ignored-removal-request"])

guide("cyberbullying-photos-and-posts",
 title="Cyberbullying: how to get photos and posts taken down", h1="Someone is bullying you with photos or posts", row="I'm being bullied online",
 desc="What to save, what to report and who can order a post taken down, for you or your child. Free official help in India, the US, the UK and Australia.",
 answer="Save the proof before you block anyone, report each post to the app as bullying or harassment, and tell one person you trust. If the app does nothing, some countries have an official body that can step in. In Australia, eSafety can order a post removed within 24 hours.",
 cta=("why=safety,noconsent","Write to the website"),
 body="""
<h2>Save it first</h2>
<p>Once you block someone or they delete a post, it's hard to prove what happened. For each post, keep:</p>
<ul><li>a screenshot that shows the username and the date</li><li>the link to the post and to their profile</li><li>a short note of when it started and who else saw it</li></ul>
<p>If the picture is a nude or sexual image of anyone under 18, don't screenshot it. Save the link only, and go to <a href="../intimate-image-shared-without-consent/">the faster route</a>.</p>
<h2>Then report each post</h2>
<p>Report the post itself, not only the account, and choose "bullying or harassment". Ask friends to report the same post. Mute the person if you want to keep watching what they do, or block them once your proof is saved.</p>
<h2>If the app does nothing</h2>
<div class="scroll"><table><thead><tr><th>Where you are</th><th>Who can help</th></tr></thead><tbody>
<tr><td>Australia</td><td>Report it to <a href="https://www.esafety.gov.au/report" target="_blank" rel="noopener">eSafety</a> if the platform hasn't removed it within 48 hours. It covers under 18s and serious abuse of adults.</td></tr>
<tr><td>United Kingdom</td><td><a href="https://reportharmfulcontent.com/" target="_blank" rel="noopener">Report Harmful Content</a> shows you the right form for each platform and when to go to the police.</td></tr>
<tr><td>India</td><td><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener">cybercrime.gov.in</a>. You can also complain to the platform's Grievance Officer: a post that invades your privacy should be dealt with within 36 hours.</td></tr>
<tr><td>United States</td><td><a href="https://www.stopbullying.gov/cyberbullying/how-to-report" target="_blank" rel="noopener">StopBullying.gov</a> explains when to tell the school, the platform or the police.</td></tr>
</tbody></table></div>
<h2>If it's happening at school</h2>
<p>Tell a teacher, or ask a parent to. Give them the screenshots with names and dates, and ask what they'll do and by when. Write down the answer.</p>
<h2>When to call the police</h2>
<p>Call them if there are threats to hurt you, if someone is following you or has posted where you live, or if they're demanding money or images. If you're in danger now, call your emergency number.</p>
<h2>If you're a parent</h2>
<p>Listen first, and don't take the phone away as a first step. Many children keep quiet because they're afraid of losing it. Save the proof together, and let them help decide who to tell.</p>
<h2>Look after yourself</h2>
<p>It isn't your fault, and it's not "just online". If it's getting to you, talk to someone. <a href="https://findahelpline.com/" target="_blank" rel="noopener">Find A Helpline</a> lists free support lines by country.</p>""",
 sources=[("eSafety: what you can report","https://www.esafety.gov.au/report/what-you-can-report-to-esafety"),("eSafety: how complaints are handled","https://www.esafety.gov.au/report/cyberbullying/how-we-handle-complaints"),("South Australia Police: dealing with online abuse","https://police.sa.gov.au/your-safety/scams-and-cybercrime/cyberbullying"),("Report Harmful Content","https://reportharmfulcontent.com/"),("StopBullying.gov","https://www.stopbullying.gov/cyberbullying/how-to-report")],
 next=["fake-profile-using-my-photos","blackmailed-with-photos","remove-photo-from-website"])

guide("fake-website-has-my-photo",
 title="Gave your photo or ID to a fake website? Do this now", h1="A fake website has your photo or ID", row="A fake website has my photo or ID",
 desc="You uploaded a selfie or ID to a scam site. How to report it, get it shut down, protect your identity, and tell if someone is using your photo.",
 answer="Don't write to the scammers, because it tells them you're worth chasing. Save the web address, report the site to Google and to your country's scam service, and contact the company that hosts it. If you gave an ID, a password or a card, deal with those today.",
 cta=("","Write to a real company"),
 body="""
<h2>First, limit the damage</h2>
<div class="scroll"><table><thead><tr><th>What you gave them</th><th>What to do today</th></tr></thead><tbody>
<tr><td>A password</td><td>Change it everywhere you use it, and turn on two-step sign-in.</td></tr>
<tr><td>Card or bank details</td><td>Call your bank. In India, also call <b>1930</b>.</td></tr>
<tr><td>A photo of your ID</td><td>Tell whoever issued it, and watch for loans or accounts you didn't open. In the US, <a href="https://www.identitytheft.gov/" target="_blank" rel="noopener">IdentityTheft.gov</a> gives you a step-by-step plan.</td></tr>
<tr><td>A selfie</td><td>Watch for fake profiles that use it. See <a href="../find-photos-of-yourself-online/">how to find photos of yourself online</a>.</td></tr>
<tr><td>A nude or intimate photo</td><td>Use <a href="../blackmailed-with-photos/">the blackmail guide</a> now, even if nobody has threatened you yet.</td></tr>
</tbody></table></div>
<h2>Then get the site shut down</h2>
<ol><li><b>Save the full web address</b> and a few screenshots.</li><li><b>Report it to Google</b> with the <a href="https://safebrowsing.google.com/safebrowsing/report_phish/" target="_blank" rel="noopener">Safe Browsing form</a>. If Google agrees, browsers can show a red warning to everyone who visits.</li><li><b>Report it in your country.</b> UK: the <a href="https://www.ncsc.gov.uk/section/about-this-website/report-scam-website" target="_blank" rel="noopener">National Cyber Security Centre</a>, which can remove scam sites. US: <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener">ReportFraud.ftc.gov</a>. India: <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener">cybercrime.gov.in</a>.</li><li><b>Tell the hosting company.</b> They can switch the site off. Here's <a href="../find-website-owner-contact/">how to find out who hosts a website</a>.</li></ol>
<h2>What to send the hosting company</h2>
{{custom:
Report of a fraudulent website on your service
|
Hello,

This website is collecting people's photos and personal details by deception:
[full web address]

It pretends to be [who or what it claims to be]. I uploaded [a selfie / my ID] on [date].

Please investigate, and suspend the site if it breaks your rules. Screenshots are attached.

Thank you,
[Your name]
}}
<h2>Should I ask them to delete my photo?</h2>
<p>If it's a real company that behaved badly, yes. <a href="{{home}}#start">Unface writes that request</a> for you. If it's a scam, no: they won't obey a letter, and your reply shows them your email address works.</p>
<h2>How to spot the next one</h2>
<ul><li>It asks for a selfie or ID before you know who runs it.</li><li>There's no company name, address or privacy policy.</li><li>The web address is almost, but not quite, a name you know.</li><li>It hurries you: "last chance", "account will be blocked".</li></ul>""",
 sources=[("Google Safe Browsing: report a page","https://safebrowsing.google.com/safebrowsing/report_phish/"),("NCSC: report a suspicious website","https://www.ncsc.gov.uk/section/about-this-website/report-scam-website"),("FTC: IdentityTheft.gov","https://www.identitytheft.gov/"),("National Cyber Crime Reporting Portal, India","https://cybercrime.gov.in/")],
 next=["fake-profile-using-my-photos","find-website-owner-contact","find-photos-of-yourself-online"])

guide("find-website-owner-contact",
 title="How to find who owns a website and how to contact them", h1="How to find a website owner's contact details", row="I can't find who runs the site",
 desc="No contact page? Where to look, which email addresses to try, how to use a domain lookup when the owner is hidden, and when to write to the hosting company.",
 answer="Check the bottom of the site for a privacy, contact or legal page first. If there's nothing, search for the site's name with \"privacy\" or \"contact\", then look the domain up at lookup.icann.org. The owner's name is often hidden there, but it still shows who registered the domain, and they can pass on a message.",
 cta=("","Get likely addresses for a site"),
 body="""
<h2>1. The page footer</h2>
<p>Look for Privacy, Contact, Legal, Terms, About, Imprint or Grievance. In Germany, Austria and Switzerland, look for <b>Impressum</b>, which names the person responsible.</p>
<h2>2. Search the site itself</h2>
<p>Type this into a search engine, with the site's own address:</p>
<p><code>site:example.com privacy contact email</code></p>
<h2>3. Addresses worth trying</h2>
<div class="scroll"><table><thead><tr><th>Address</th><th>Good for</th></tr></thead><tbody>
<tr><td>privacy@</td><td>Any privacy request</td></tr><tr><td>dpo@</td><td>Data protection officers, mostly in Europe and Brazil</td></tr><tr><td>grievance@</td><td>Grievance Officers in India</td></tr><tr><td>abuse@</td><td>Fake, sexual or harassing content</td></tr><tr><td>copyright@</td><td>Photos you took yourself</td></tr><tr><td>contact@, support@, admin@, info@</td><td>Small sites with no privacy team</td></tr>
</tbody></table></div>
<p>These are guesses, so some will bounce. Send to one or two that fit, not all of them.</p>
<h2>4. Look up the domain</h2>
<p><a href="https://lookup.icann.org/en/lookup" target="_blank" rel="noopener">ICANN Lookup</a> shows who registered a domain and when. If the owner is hidden, look for the registrar's abuse contact, or a form that forwards your message.</p>
<h2>5. Write to the hosting company</h2>
<p>If the owner doesn't answer, the company that hosts the site might act, mostly for illegal content or copyright. Google suggests the same: try the owner first, then the host.</p>
<h2>6. For a photo you took</h2>
<p>Many sites register a copyright contact in the US. Search the <a href="https://www.copyright.gov/dmca-directory/" target="_blank" rel="noopener">DMCA agent directory</a>.</p>
<h2>Please don't go further than this</h2>
<p>You need a way to reach the site, not somebody's home address. Turning up or posting their details can put you in the wrong, and may be illegal.</p>""",
 sources=[("ICANN Lookup","https://lookup.icann.org/en/lookup"),("Google: contact the site owner, then the host","https://support.google.com/websearch/answer/4628134"),("US Copyright Office: DMCA agent directory","https://www.copyright.gov/dmca-directory/")],
 next=["photo-removal-request-letter","remove-photo-from-website","website-ignored-removal-request"])

guide("website-ignored-removal-request",
 title="Website ignored your removal request? What to do next", h1="The website ignored your removal request", row="They ignored me",
 desc="Wait for the legal deadline, send one reminder, then complain to the right place. Deadlines and complaint links by country, plus a reminder letter to copy.",
 answer="Wait until their legal deadline has passed, then send one short reminder with your first email attached and a new date, about a week away. If that passes too, complain to the regulator for your country. It's free, and you don't need a lawyer. Keep every email and screenshot, because you'll need them.",
 cta=("","Write a new request"),
 body="""
<h2>Has the deadline passed?</h2>
{{lawtable:next}}
<h2>The reminder</h2>
{{custom:
Subject: Second request: remove my photo from [website]
|
Hello,

On [date] I asked you to remove my photo from this page:
[link]

The time to answer has passed and I haven't had a reply. My first email is below.

Please remove the photo and confirm by [date, about a week from now]. If I don't hear from you, I'll complain to [regulator] and include both emails.

[Your name]
}}
<h2>What to send the regulator</h2>
<ul><li>Your first request and the date you sent it</li><li>The reminder, and any reply</li><li>The link and a screenshot showing the photo is still there</li><li>Two or three sentences on how it affects you</li></ul>
<h2>Other ways to push</h2>
<ul><li><b>The host.</b> The company that hosts the site may act on illegal content or copyright. <a href="../find-website-owner-contact/">How to find it</a>.</li><li><b>Google.</b> In some cases it will <a href="../remove-photo-from-google/">hide the photo from results</a>, even if the site keeps it.</li><li><b>The platform.</b> If the site is a page on a bigger service, report it to that service.</li></ul>
<h2>When to talk to a lawyer</h2>
<p>If the photo is costing you work, putting you in danger or being used in a big advert, get advice early. Many countries have free legal aid or student law clinics.</p>
<h2>What not to do</h2>
<p>Don't send ten more emails, and don't pay a site that asks for money to remove a photo. Google may <a href="https://support.google.com/websearch/answer/9172218" target="_blank" rel="noopener">hide results from sites that charge for removal</a>.</p>""",
 sources=[("EDPB: list of data protection authorities","https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"),("ICO: organisations must acknowledge complaints within 30 days","https://ico.org.uk/for-organisations/how-to-deal-with-data-protection-complaints"),("Grievance Appellate Committee, India","https://gac.gov.in/"),("California Privacy Protection Agency","https://cppa.ca.gov/")],
 next=["photo-removal-request-letter","remove-photo-from-google","find-website-owner-contact"])

guide("pimeyes-opt-out",
 title="PimEyes opt-out: remove your face from PimEyes, free", h1="How to remove your face from PimEyes", row="My face is on PimEyes",
 desc="PimEyes opt-out, step by step: the free form, the photos and covered ID it asks for, what it can't remove, and how to get the original photo taken down.",
 answer="Use PimEyes' own opt-out form. It asks for a clear photo of your face, an ID with the details covered, and an email address. It takes one photo per request, so send a few with different angles. You don't need a paid plan. It hides your face from PimEyes results only. The photos stay on the websites they came from.",
 cta=("why=facesearch","Remove the original photo"),
 body="""
<h2>How to opt out</h2>
<ol><li><b>Save the source pages first.</b> If PimEyes has shown you where your photos come from, copy those links. You'll need them once you're hidden from its results.</li><li><b>Open the form.</b> Go to <a href="https://pimeyes.com/en/opt-out-request-form" target="_blank" rel="noopener">PimEyes' opt-out request form</a>. Type the address yourself or use this link, because copycat sites exist.</li><li><b>Add one clear photo of your face.</b> You confirm that you're over 18 and that they can use the photo to block your face.</li><li><b>Add an ID with the details covered.</b> Leave your photo showing. Black out the number, address, date of birth and signature, unless their instructions say they need one of them.</li><li><b>Give an email address and send it.</b> They use it to confirm the request and tell you the result.</li><li><b>Repeat with other photos.</b> PimEyes recommends several, from different angles, and each one needs its own request.</li></ol>
<p>Need to cover your ID? The last step of <a href="{{home}}#start">Unface</a> has a tool for it. It runs on your own device, so nobody else sees the ID.</p>
<h2>Does it cost anything?</h2>
<p>You don't need a paid plan to opt out. PimEyes' paid plans sell more searches, alerts and takedown requests to other websites. Its free plan has no takedown requests, but you can send those yourself with <a href="{{home}}?why=facesearch#start">a free letter</a>.</p>
<h2>What the opt-out does, and what it doesn't</h2>
<div class="scroll"><table><thead><tr><th>After you opt out</th><th></th></tr></thead><tbody>
<tr><td>Your face in PimEyes results</td><td>Hidden, for the photos it matches to you</td></tr>
<tr><td>The photo on the original website</td><td>Still there. PimEyes says it can't remove it.</td></tr>
<tr><td>Other face search sites</td><td>Not affected. <a href="../opt-out-of-face-search-sites/">Do each one separately</a>.</td></tr>
<tr><td>Google</td><td>Not affected. <a href="../remove-photo-from-google/">Here's how Google works</a>.</td></tr>
</tbody></table></div>
<h2>Will I come back in the results?</h2>
<p>You might. Face matching isn't exact, so one photo may not cover every picture of you. If you see yourself again, send another request with a photo closer to the one it found.</p>
<h2>Remove the photo itself</h2>
<p>This is the step that lasts. A photo that's gone from its website can't be found by the next search engine either. Paste the link into <a href="{{home}}?why=facesearch#start">Unface</a>, and it writes the request with the law where you live.</p>
<h2>If they refuse or don't answer</h2>
<p>In the EU and UK, face data used to identify you gets extra protection under Article 9 of the GDPR. Send <a href="../gdpr-photo-removal/">an erasure request</a>, wait a month, then complain to your data protection authority.</p>
<h2>What if the photo is of a child?</h2>
<p>The form asks you to confirm you're over 18. Start with the website that hosts the photo. As a parent or guardian, you can <a href="{{home}}?who=child&amp;why=child#start">write the request for your child</a>.</p>
<p class="apart">Unface isn't connected with PimEyes. The name belongs to its owner.</p>""",
 sources=[("PimEyes: opt-out request form","https://pimeyes.com/en/opt-out-request-form"),("PimEyes: plans","https://pimeyes.com/en/premium"),("GDPR, Articles 9 and 17","https://eur-lex.europa.eu/eli/reg/2016/679/oj")],
 next=["facecheck-id-remove-my-photos","remove-photo-from-website","photo-removal-services-compared"])

guide("facecheck-id-remove-my-photos",
 title="FaceCheck.ID: how to remove your photos, free", h1="How to remove your photos from FaceCheck.ID", row="My face is on FaceCheck.ID",
 desc="Remove yourself from FaceCheck.ID for free: how the selfie check works, what to do if you'd rather use an ID, how long it takes, and what it won't remove.",
 answer="FaceCheck.ID has a free removal page. You search with your own photo, choose the results that show you, and prove it's you with a live selfie. FaceCheck.ID says most selfie requests are approved instantly. If you use an ID with the details covered instead, it takes 1 to 5 business days. The photos stay on the original websites.",
 cta=("why=facesearch","Remove the original photo"),
 body="""
<h2>How to remove yourself</h2>
<ol><li><b>Open the removal page.</b> Go to <a href="https://facecheck.id/en/RemoveMyPhotos" target="_blank" rel="noopener">FaceCheck.ID's Remove My Photos page</a>.</li><li><b>Search with your own photo.</b> Use a clear one of just you.</li><li><b>Copy the source links.</b> You'll need them for the last step below, and the results disappear once you're removed.</li><li><b>Choose every photo of you.</b> Leave out anyone who isn't you.</li><li><b>Prove it's you.</b> Take the live selfie, or upload an ID with the details covered.</li></ol>
<h2>Selfie or ID?</h2>
<div class="scroll"><table class="three"><thead><tr><th></th><th>Live selfie</th><th>ID with details covered</th></tr></thead><tbody>
<tr><td>How long</td><td>Most are approved instantly, they say</td><td>1 to 5 business days</td></tr>
<tr><td>Who checks</td><td>Automatic</td><td>A person, with a link to follow progress</td></tr>
<tr><td>Before you send it</td><td>Good light, just your face</td><td>Black out the number, address, date of birth and signature</td></tr>
</tbody></table></div>
<p>FaceCheck.ID says the photos and any document you upload are permanently deleted after approval. <a href="{{home}}#start">Unface</a> has a tool that covers your ID on your own device first.</p>
<h2>Does it cost anything?</h2>
<p>No. FaceCheck.ID says removing images is always free.</p>
<h2>Can they say no?</h2>
<p>Yes. FaceCheck.ID keeps the right to refuse for people convicted of certain violent and sexual crimes. If they refuse and you think they're wrong, ask for the reason in writing.</p>
<h2>What it doesn't remove</h2>
<p>Only the FaceCheck.ID result goes. The website still has your photo, and <a href="../opt-out-of-face-search-sites/">other face search sites</a> aren't affected. Paste the source links into <a href="{{home}}?why=facesearch#start">Unface</a> to ask each website to take the photo down.</p>
<p class="apart">Unface isn't connected with FaceCheck.ID. The name belongs to its owner.</p>""",
 sources=[("FaceCheck.ID: Remove My Photos","https://facecheck.id/en/RemoveMyPhotos")],
 next=["pimeyes-opt-out","clearview-ai-opt-out","remove-photo-from-website"])

guide("clearview-ai-opt-out",
 title="Clearview AI opt-out: who can use it, and how", h1="How to opt out of Clearview AI", row="Clearview AI has my face",
 desc="Clearview AI has opt-out forms for 13 US states. See if yours is one of them, what you can ask for, and what to do in the EU, UK, India or anywhere else.",
 answer="Clearview AI has web forms for people who live in 13 US states, listed below. Choose your state on its privacy page and ask for deletion or opt-out. If you live somewhere else, there's no form for you, but you can still write to its privacy address and name the law where you live.",
 cta=("why=facesearch","Write to the original website"),
 body="""
<h2>States with a form</h2>
<p>California, Colorado, Connecticut, Delaware, Illinois, Iowa, Kentucky, Minnesota, Montana, Nebraska, New Hampshire, Utah and Virginia.</p>
<h2>What you can ask for</h2>
<div class="scroll"><table><thead><tr><th>Where you live</th><th>What the page offers</th></tr></thead><tbody>
<tr><td>Illinois</td><td>A separate opt-out form that removes you from search results. Clearview AI says it keeps the information for legal reasons.</td></tr>
<tr><td>Utah</td><td>See your data, delete it or opt out, and stop it being sold</td></tr>
<tr><td>California</td><td>See, correct and delete your data, stop it being sold or shared, and limit how sensitive information is used</td></tr>
<tr><td>The other ten</td><td>See, correct, delete or opt out, stop it being sold, and appeal if they refuse</td></tr>
</tbody></table></div>
<h2>How to do it</h2>
<ol><li>Open <a href="https://www.clearview.ai/privacy-and-requests" target="_blank" rel="noopener">Clearview AI's privacy and requests page</a>.</li><li>Find your state and follow its link to the form.</li><li>Ask for deletion if your state offers it. If it doesn't, ask to opt out.</li><li>Save the confirmation and the date.</li><li>If they refuse, look for the appeal option for your state.</li></ol>
<h2>If your state or country isn't listed</h2>
<p>The page lists privacy-requests@clearview.ai for privacy questions. Write to it, say where you live, and ask for your data to be deleted.</p>
<ul><li><b>EU and UK:</b> send <a href="../gdpr-photo-removal/">an erasure request under Article 17 of the GDPR</a>. Face data used to identify you is biometric data under Article 9. If they don't answer in a month, complain to your data protection authority.</li><li><b>Anywhere else:</b> a clear, polite request is still worth sending. They may not have to agree.</li></ul>
<h2>Can I check if I'm in it?</h2>
<p>In the listed states, except Illinois, you can ask for access to your data. Clearview AI sells its search to police and government agencies, so the public can't search it.</p>
<h2>Then remove the source</h2>
<p>Clearview AI collects photos from public web pages. Taking your photo off those pages makes it harder for anyone to collect it again. <a href="{{home}}?why=facesearch#start">Unface writes that request for you</a>.</p>
<p class="apart">Unface isn't connected with Clearview AI. The name belongs to its owner.</p>""",
 sources=[("Clearview AI: privacy and requests","https://www.clearview.ai/privacy-and-requests"),("GDPR, Articles 9 and 17","https://eur-lex.europa.eu/eli/reg/2016/679/oj")],
 next=["pimeyes-opt-out","facecheck-id-remove-my-photos","gdpr-photo-removal"])

guide("find-photos-of-yourself-online",
 title="Find photos of yourself online for free, without face search", h1="How to find photos of yourself online", row="I want to know where my photos are",
 desc="Five free ways to find your own photos online without giving your face to a search engine such as PimEyes, and what to do with each one you find.",
 answer="Search your name in quotes and open the Images tab. Check places that had a reason to photograph you: old employers, schools, events and photographers. Search Google with photos you already have to find copies, and set an alert for your name. You can do all of this without giving your face to a face search engine.",
 cta=("","Remove a photo I found"),
 body="""
<h2>1. Search your name the right way</h2>
<p>Put your name in quotes, then add something that narrows it: a city, an employer, a school, a sport. Check the Images tab too.</p>
<ul class="queries"><li>"Priya Kulkarni" Pune</li><li>"Priya Kulkarni" team</li><li>"P. Kulkarni" 2019 marathon</li></ul>
<p>Try old names, nicknames and usual misspellings. Use a private window, so your own history doesn't change the results.</p>
<h2>2. Check who had a reason to photograph you</h2>
<ul><li>Former employers: team pages, blog posts and job adverts. <a href="../former-employer-using-my-photo/">What to ask them</a>.</li><li>Schools, colleges and coaching institutes: result banners and brochures. <a href="../coaching-institute-using-my-photo/">What to ask them</a>.</li><li>Photographers: portfolios and wedding blogs. <a href="../wedding-photographer-posted-my-photos/">What to ask them</a>.</li><li>Events, clubs, gyms, charities and local news.</li></ul>
<h2>3. Look for copies of a photo you have</h2>
<p>Google can <a href="https://support.google.com/websearch/answer/1325808" target="_blank" rel="noopener">search with an image</a>. It looks for the same or similar pictures, so use your profile photos and any photo that has been published before. You're uploading the picture to Google, so don't use a private one.</p>
<h2>4. Let Google tell you about new pages</h2>
<p>A <a href="https://support.google.com/websearch/answer/4815696" target="_blank" rel="noopener">Google Alert</a> for your name emails you when a new page mentions it. Google's <a href="https://support.google.com/websearch/answer/12719076" target="_blank" rel="noopener">Results about you</a> tool does the same for your phone number, home address and email, where it's available.</p>
<h2>5. Check your tags</h2>
<p>On social media, look at the photos other people tagged you in. Turn on tag review, so new ones need your approval first.</p>
<h2>Should I use a face search engine on myself?</h2>
<p>Face search engines can find photos that never mention your name. The cost is that you upload your face to a company that matches faces. If you decide it's worth it, search only for yourself, copy the source links, and then <a href="../opt-out-of-face-search-sites/">opt out</a>. Unface doesn't search for faces, and never will.</p>
<h2>What to do with each photo</h2>
<ol><li>Copy the link to the page.</li><li>If you control it, delete it.</li><li>If you don't, <a href="{{home}}#start">ask the website to remove it</a>.</li><li>Once it's gone, <a href="../remove-photo-from-google/">refresh Google's results</a>.</li></ol>""",
 sources=[("Google: search with an image","https://support.google.com/websearch/answer/1325808"),("Google: create an alert","https://support.google.com/websearch/answer/4815696"),("Google: Results about you","https://support.google.com/websearch/answer/12719076")],
 next=["remove-photo-from-website","opt-out-of-face-search-sites","remove-photo-from-google"])

guide("photo-removal-services-compared",
 title="Photo removal services compared: free and paid", h1="Photo removal services compared", row="Should I pay someone to do this?",
 desc="PimEyes PROtect, DeleteMe, Google's own tools and Unface do different jobs. What each one removes, what's free, and when paying for help makes sense.",
 answer="Most of what you need is free. Google's tools remove search results, each face search site has its own opt-out, and Unface writes the request to the website that has your photo. Paid services save time or cover a different problem, such as data broker listings. No service can force a website to delete a photo.",
 cta=("","Write my request for free"),
 body="""
<p>We make Unface, so read this knowing that. We've linked each service's own page so you can check.</p>
<h2>What each one removes</h2>
<div class="scroll"><table class="three"><thead><tr><th>Service</th><th>What it works on</th><th>Cost</th></tr></thead><tbody>
<tr><td><b>Unface</b></td><td>The photo on the original website. It writes the request, and you send it.</td><td>Free</td></tr>
<tr><td><b><a href="https://support.google.com/websearch/answer/3143948" target="_blank" rel="noopener">Google's removal tools</a></b></td><td>Google's search results only. The website keeps the photo.</td><td>Free</td></tr>
<tr><td><b><a href="../pimeyes-opt-out/">PimEyes opt-out</a></b></td><td>Your face in PimEyes results only</td><td>Free</td></tr>
<tr><td><b><a href="https://pimeyes.com/en/premium" target="_blank" rel="noopener">PimEyes PROtect</a></b></td><td>Searches for your face, sends alerts, and includes 200 takedown requests</td><td>Paid monthly. See their page for today's price.</td></tr>
<tr><td><b><a href="https://joindeleteme.com/pricing/" target="_blank" rel="noopener">DeleteMe</a></b></td><td>Your details on data broker sites. Its plans page doesn't mention photos on other websites.</td><td>Paid. The plan terms say US residents only.</td></tr>
<tr><td><b>A lawyer</b></td><td>Any of these, with real pressure behind it</td><td>Varies</td></tr>
</tbody></table></div>
<h2>Which one do I need?</h2>
<ul><li><b>A photo on a company, school or photographer's website:</b> write to them. <a href="{{home}}#start">Unface</a> does the writing.</li><li><b>A photo that shows up on Google:</b> remove it from the website first, then <a href="../remove-photo-from-google/">use Google's tools</a>.</li><li><b>A face search site found you:</b> use <a href="../opt-out-of-face-search-sites/">the free opt-outs</a>, then remove the source.</li><li><b>Your address and phone number are on people-search sites:</b> that's a data broker problem. A service like DeleteMe may be worth it, or you can opt out of each site yourself.</li><li><b>An intimate image:</b> don't pay anyone. <a href="../intimate-image-shared-without-consent/">These routes are free and faster</a>.</li></ul>
<h2>When paying makes sense</h2>
<p>Pay for time, not for promises. It can be worth it if your photo is on a lot of sites, if you need somebody to keep checking, or if a lawyer's letter would change the answer.</p>
<h2>Warning signs</h2>
<ul><li>They promise that a photo will be deleted. Nobody can promise that.</li><li>The website that published your photo asks for money to remove it. Google may <a href="https://support.google.com/websearch/answer/9172218" target="_blank" rel="noopener">hide results from sites that do this</a>.</li><li>They ask for an ID without telling you to cover it, or want your passwords.</li></ul>
<p class="apart">Unface isn't connected with any other service on this page, and nobody paid to be listed. The names belong to their owners.</p>""",
 sources=[("PimEyes: plans","https://pimeyes.com/en/premium"),("DeleteMe: plans","https://joindeleteme.com/pricing/"),("Google: remove information from results","https://support.google.com/websearch/answer/3143948"),("Google: sites that charge for removal","https://support.google.com/websearch/answer/9172218")],
 next=["remove-photo-from-website","pimeyes-opt-out","find-photos-of-yourself-online"])
