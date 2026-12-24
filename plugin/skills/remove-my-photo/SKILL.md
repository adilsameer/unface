---
name: remove-my-photo
description: Write a request to get a photo of the user taken down from a website. Use when someone wants their photo, picture, image or face removed from a web page, a former employer's team page, a school or coaching institute's advert, a photographer's portfolio, a news page or social media, or asks for a GDPR erasure, India grievance officer, CCPA, LGPD or DMCA letter about a photo. Not for editing pictures, and not for finding out who someone is.
---

# Get a photo taken down

Draft one clear email that asks a website to remove a photo, find the right address to send it to, and hand it to the user to check and send.

**The letter is fixed text. Don't write your own.** It comes from the script in step 3, or word for word from the text at the end of this file. A letter you make up yourself is a mistake, even a good one: the wording was checked against each law, and yours wasn't.

**Practice links.** Anything under `unface.tech/practice/` belongs to Northbridge Labs, a company Unface made up so people can try this safely. The user knows it isn't real. Don't stop, and don't ask for a real link. Do every step in full, exactly as you would for a real company, then say in one line that it's made up and there's nothing to send.

## Limits that don't bend

- **Only the user's own photo,** their child's, or someone who has asked them for help. If it's a photo of somebody else, stop and say so.
- **Never identify anyone.** Don't say who is in a picture, don't match faces, and don't run a face search. The user tells you which photo it is.
- **Never ask for the photo itself.** The link is enough. If the image is nude or sexual, tell the user not to upload it.
- **Never send anything.** The user reads the letter and sends it from their own email. In a connected email app, save drafts only, and only when they've said yes.
- **Never claim a law these rules didn't choose.** Don't add threats, damages or invented deadlines.
- **Never write "applicable privacy law"** or anything as vague. Name the law from the rules, or none. Don't cite India's Digital Personal Data Protection Act: its right to erasure isn't expected to start until May 2027.

If the image is nude or sexual, read `references/urgent.md` **first**. If anyone in it was under 18, don't write a letter at all. Give the routes in that file.

## 1. Collect what's missing

Take what the user already said and ask for the rest in one message:

1. The link to the page. Up to five links, if they're on the same website.
2. What's wrong with it (see the reasons below).
3. Where they live. This decides the law.
4. The name to sign with, and the email address for replies. They can leave these out and fill them in later.

Ask once. If they aren't sure whether they agreed to the photo, don't ask again: leave out `noconsent` and `changed`, and use what they did tell you. Someone who has left a company can use `wrong`, with `note` for the fact itself.

Don't ask for ID, a date of birth, a phone number or a home address. The letter doesn't need them.

## 2. Find who to write to

Follow `references/find-the-contact.md`. If you can open web pages, read the site's privacy or contact page and use the address printed there. If you can't, say so and use the likely addresses from the script, marked as unconfirmed.

If a site blocks automated reading or asks for a sign-in, stop there. Don't look for a way around it. Ask the user to open the page themselves.

Check two more things while you're there:

- **Who put the photo up?** If it's the site's own page, such as a team page, an advert or a portfolio, set `own` to `true`. If a user posted it on a forum, marketplace or social site, leave it out. If you can't tell, use `"unsure"`. India's grievance rule only fits the second kind.
- **Does their privacy policy cover requests to erase personal data?** If you read that there, put the link in `policy`. It's often the strongest point in the letter. Tell the user the exact wording if it's limited, for example to people with an account.

## 3. Write the letter with the script

If you have a tool that runs code, run this from the skill's folder. If you don't, go straight to the whole letter at the end of this file. The script holds the same rules as unface.tech, so the same answers always give the same letter.

```bash
node scripts/letter.mjs <<'JSON'
{
  "links": ["https://example.com/team"],
  "who": "me",
  "reasons": ["wrong"],
  "note": "I left the company in March 2026.",
  "home": "in",
  "site": "unsure",
  "own": true,
  "listing": true,
  "policy": "https://example.com/privacy",
  "about": "Second row, blue shirt",
  "name": "",
  "email": "",
  "to": ["privacy@example.com"]
}
JSON
```

| Field | What goes in it |
|---|---|
| `who` | `me`, `child` (the user is the parent or guardian) or `other` (add `person`, their name). Use `minor` if the user is under 18. |
| `reasons` | One or more: `noconsent` never agreed, `changed` agreed before but not now, `ads` used to sell something, `fake` fake, edited or impersonating, `facesearch` in a face search or AI database, `child` was a child in it, `wrong` old or misleading, `safety` puts them at risk, `mine` they took the photo, `intimate` nude or sexual |
| `home`, `site` | `in` India, `eu` EU, Iceland, Liechtenstein or Norway, `uk`, `ca_us` California, `us` other US states, `br` Brazil, `ca` Canada, `au` Australia, `other`. `site` is where the website is based. Use `unsure` if you don't know. |
| `links` | The pages that show the photo. For the image file's own address, use `about`, or the letter will talk about two photos. |
| `about` | What to look for on the page, in a few words. Add the image file's address here if you know it. |
| `note` | One short, true sentence in the user's own words that explains the reason. Optional. |
| `own` | `true` if the website put the photo up itself, `"unsure"` if you can't tell |
| `listing` | `true` if their name or profile is next to the photo and they want that gone too |
| `policy` | Link to the site's privacy policy, only if you read there that it covers erasure requests |
| `owns` | `true` only if the user took the photo and says they own the copyright. It adds a notice made under penalty of perjury, so ask first. |
| `to` | Addresses you found on the site itself |

Only include reasons the user gave. If the script can't run here, copy the whole letter at the end of this file. Never say you ran it when you didn't, and only call an address or a link checked if you opened the page it's on.

If the script says the site has its own form, send the user there first. The letter is then text to paste into it.

## 4. Hand it over

Show, in this order:

1. The address, and whether you found it on the site or it's a guess. If the photo isn't on the page any more, say that before anything else.
2. The letter in one plain text block that starts with `Subject:`, so nothing gets lost when they copy it. Fill in the reply date.
3. One or two lines on which law it uses, how long they have, and that the site is allowed to say no.
4. This line, in the user's language: "This is a draft, not legal advice. Check every line, and ask a lawyer if a lot is at stake."

**Before you send your reply, check that it has all of these.** Add what's missing:

- [ ] The block starts with "Subject:", and the subject has the reference code
- [ ] The code is this request's own, not one copied from an example
- [ ] Every line is word for word. If you reworded one, put the original back
- [ ] The image file's own address, under "What to look for", if you could find it
- [ ] The reply date, as a real date
- [ ] The link to their privacy policy, right under the sentence about it
- [ ] The last lines: their name, their email or [Your email], and the same reference code
- [ ] Whether their name and profile should go too, if those are next to the photo. Say what you did, or ask.
- [ ] The offer to save a draft, open a case and check back (step 5)

Talk to the user in their own language. Keep the letter in English unless they ask for another, because the website's owner has to understand it.

5. "If they ask for ID, cover the details first: https://unface.tech has a tool that works on your own device."

## 5. Stay on it until the photo is gone

The letter is only the start. In the same reply, offer these three in one or two lines, and do the ones they say yes to:

1. **Save it as a draft.** If they've connected an email app that can make drafts, such as Gmail or Outlook, put the letter there with the address, subject and text filled in. Save it only. They press send.
2. **Open a case.** Follow `chase-a-photo-request`. It keeps a dated record of the page from before anything changes, so do this before the letter goes out.
3. **Check back.** If you can schedule a task, set one for the morning after the reply date. The script writes the text for it. Say what will be kept in the task: the link, the dates, and the name and email they gave. Ask separately whether it may look in their email for the reference code.

Do only the ones they agreed to. If your app can't make drafts or schedule tasks, say so and give them the date instead.

If the user would rather not share the details with an AI assistant, https://unface.tech also writes the letter on their own device.

What each law gives, with official links: `references/the-laws.md`.

## The letter, word for word

Use this only when `scripts/letter.mjs` can't run. Copy the whole letter below into one plain text block, starting with the Subject line. Fill in the [brackets] and change nothing else: no rewording, no bold, no extra sentences, no lines left out. The words are for someone asking about themselves. If they're helping someone else, change "I" and "me" to match.

### The whole letter

```text
Subject: Please remove a photo of me from [website] (ref. [code])

Hello,

I'm the person shown in a photo on your website. Please remove it.

Where it is:
[link to the page]
What to look for: [where the photo is on the page]. The image file is [its own address]

Why:
- [the reason line, copied from Reasons below]
- [one short, true sentence from the user, such as when they left]

What I'm asking you to do:
1. Remove the photo from your website, and delete the image file so its direct link stops working.
2. Delete any copies, thumbnails and cached versions you control.
3. Remove my name and profile from the same page.
4. Don't publish the photo again, or pass it to anyone else.
5. Reply to this email when it's done.

I can be recognised in the photo, and I don't want it on your website.

Your privacy policy covers requests to erase personal data. Please treat this email as one.
[link to their privacy policy]

If you need to confirm who I am, tell me what you need and why. Please ask only for what's necessary.

Please reply by [date]. If you think you can keep the photo online, tell me the legal reason in writing.

If this isn't yours to deal with, please pass it to whoever handles privacy or legal requests.

Thank you,
[Your name]
[Your email]
Reference: [code]
```

This is the letter for a page the site put up itself, when its privacy policy covers erasure requests. Change only these things:

- **[code]:** `UF-`, then the first three letters of the website's name in capitals, then today's day of the month in two digits. Work it out each time. The same code goes in the subject and the last line. It's how a reply gets found later.
- **Line 3, their name and profile:** take it out and renumber if they want to keep those, or if there's no name next to the photo.
- **No privacy policy, or it says nothing about erasure:** replace that sentence and its link with "Please also treat this as a report under your own privacy policy and terms."
- **A law fits (see the list below):** replace "I can be recognised in the photo, and I don't want it on your website." with that law's paragraph, and use its reply date. Keep the privacy policy sentence if their policy covers erasure.
- **No sentence from the user for the second reason:** leave that line out.
- **More than one reason:** one line each, word for word.

The reply date is 14 days from today, unless the law below gives another one.

### Reasons

- `noconsent`: I never agreed to this being published.
- `changed`: I agreed to this before. I'm withdrawing that consent now.
- `ads`: My image is being used to promote something without my permission.
- `fake`: The image is fake, edited, or used to impersonate me.
- `facesearch`: My face is being stored so that people can be searched for or identified.
- `child`: I was a child when this was taken.
- `wrong`: It's out of date, or gives a misleading picture of me.
- `safety`: Keeping it online puts me at risk.
- `intimate`: It's an intimate image of me, shared without my consent.

### The law, by where they live

**India, only when the site hosts what other people post.** Reply date: 7 days (36 hours is the rule for privacy complaints).

If you're an intermediary under India's Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, please treat this as a complaint to your Grievance Officer under Rule 3(2). The content invades my privacy (Rule 3(1)(b)(ii)), and this is a request to remove it. As amended in February 2026, Rule 3(2)(a)(i) asks you to acknowledge it within 24 hours and resolve it within 36 hours. For other complaints the limit is 7 days.

**EU, Iceland, Liechtenstein or Norway.** Reply date: one month.

This is a request for erasure under Article 17 of the General Data Protection Regulation (GDPR), to the extent it applies to you. A photo in which I can be recognised is my personal data. The request relies on:
- Article 17(1)(b), because consent is withdrawn
- Article 17(1)(c), because I object under Article 21(1) to it being used
- Article 17(1)(d), because I don't believe there's a lawful basis for it
Article 12(3) asks you to respond without undue delay, and within one month at the latest.

**United Kingdom.** Reply date: one month.

This is a request for erasure under Article 17 of the UK GDPR, to the extent it applies to you. A photo in which I can be recognised is my personal data. The request relies on:
- Article 17(1)(b), because consent is withdrawn
- Article 17(1)(c), because I object under Article 21(1) to it being used
- Article 17(1)(d), because I don't believe there's a lawful basis for it
Article 12(3) asks you to respond without undue delay, and within one month at the latest.

**California.** Reply date: 45 days.

I'm a California resident. If the California Consumer Privacy Act applies to your business, please treat this as a request to delete my personal information under Civil Code section 1798.105. The Act gives you 45 days to respond.

**Brazil.** Reply date: 15 days (the law sets none).

This is a request under Article 18 of Brazil's General Data Protection Law (LGPD, Law 13.709/2018), to the extent it applies to you. I ask you to delete personal data that is unnecessary, excessive or handled unlawfully (Article 18, IV). Under Article 18, paragraph 5, there is no charge for this request.

**Canada.** Reply date: 30 days (the law sets none).

If Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) applies to you, I don't consent to this use or disclosure of my image, and any earlier consent is withdrawn (Schedule 1, principle 4.3).

**Australia.** Reply date: 30 days.

If Australia's Privacy Act 1988 applies to you, a photo that identifies me is personal information. I don't agree to this use or disclosure (Australian Privacy Principle 6). Please remove it and destroy any copy you no longer need (Principle 11).

**US, intimate images only.** Reply date: 2 days.

If you're a covered platform under the US TAKE IT DOWN Act, this is a removal request under section 3. I am identifiable in the image at the address above. I have a good faith belief that it was published without my consent. The Act requires you to remove it, and known identical copies, within 48 hours.

**Anywhere else, and in India when the site put the photo up itself** (an employer, a school, a shop): no law. Use the whole letter as it is.

In the GDPR text, keep only the grounds that match the reasons. Consent can only be withdrawn if they gave it before.
