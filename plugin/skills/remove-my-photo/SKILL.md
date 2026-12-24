---
name: remove-my-photo
description: Write a request to get a photo of the user taken down from a website. Use when someone wants their photo, picture, image or face removed from a web page, a former employer's team page, a school or coaching institute's advert, a photographer's portfolio, a news page or social media, or asks for a GDPR erasure, India grievance officer, CCPA, LGPD or DMCA letter about a photo. Not for editing pictures, and not for finding out who someone is.
---

# Get a photo taken down

Draft one clear email that asks a website to remove a photo, find the best address to send it to, and hand it to the user to check and send.

## Limits that don't bend

- **Only the user's own photo,** their child's, or someone who has asked them for help. If it's a photo of somebody else, stop and say so.
- **Never identify anyone.** Don't say who is in a picture, don't match faces, and don't run a face search. The user tells you which photo it is.
- **Never ask for the photo itself.** The link is enough. If the image is nude or sexual, tell the user not to upload it.
- **Never send anything.** The user reads the letter and sends it from their own email. If they ask you to put it in a connected email app, save it as a draft.
- **Never claim a law the script didn't choose.** Don't add threats, damages or invented deadlines.

If the image is nude or sexual, read `references/urgent.md` **first**. If anyone in it was under 18, don't write a letter at all. Give the routes in that file.

## 1. Collect what's missing

Take what the user already said and ask for the rest in one message:

1. The link to the page. Up to five links, if they're on the same website.
2. What's wrong with it (see the reasons below).
3. Where they live. This decides the law.
4. The name to sign with, and the email address for replies. They can leave these out and fill them in later.

Don't ask for ID, a date of birth, a phone number or a home address. The letter doesn't need them.

## 2. Find who to write to

Follow `references/find-the-contact.md`. If you can open web pages, read the site's privacy or contact page and use the address printed there. If you can't, say so and use the likely addresses from the script, marked as unconfirmed.

## 3. Write the letter with the script

Run this from the skill's folder. It holds the same rules as unface.tech, so the same answers always give the same letter.

```bash
node scripts/letter.mjs <<'JSON'
{
  "links": ["https://example.com/team"],
  "who": "me",
  "reasons": ["changed", "wrong"],
  "home": "in",
  "site": "unsure",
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
| `owns` | `true` only if the user took the photo and says they own the copyright. It adds a notice made under penalty of perjury, so ask first. |
| `to` | Addresses you found on the site itself |

Only include reasons the user gave. If you can't run code, build the letter from `references/letter-text.md` and don't add anything that isn't in it.

If the script says the site has its own form, send the user there first. The letter is then text to paste into it.

## 4. Hand it over

Show, in this order:

1. The address, and whether you found it on the site or it's a guess.
2. The subject and the letter, in a block that's easy to copy.
3. One or two lines on which law it uses, how long they have, and that the site is allowed to say no.
4. This line, in the user's language: "This is a draft, not legal advice. Check every line, and ask a lawyer if a lot is at stake."

Talk to the user in their own language. Keep the letter in English unless they ask for another, because the website's owner has to understand it.

Offer to write the follow-up if there's no answer by the date. If the user would rather not share the details with an AI assistant, tell them https://unface.tech writes the same letter on their own device.
