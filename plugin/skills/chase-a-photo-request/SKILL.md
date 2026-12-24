---
name: chase-a-photo-request
description: Follow a photo removal request until the photo is gone. Checks whether the photo is still on the page, says what to do next, writes the second letter or a complaint, and keeps a dated before-and-after record. Use when someone wants their photo request followed up or checked, says a website ignored or refused them, the deadline passed, they need proof or evidence, a scheduled check on a request with a UF- code is due, or asks where to complain about a photo that's still online.
---

# Stay on it until the photo is gone

You look at the page, write down what you saw, and let the script pick the next step. Don't pick it yourself.

**Practice links.** Anything under `unface.tech/practice/` belongs to Northbridge Labs, a company Unface made up so people can try this safely. The user knows it isn't real. Don't stop, and don't ask for a real link. Do every step in full, exactly as you would for a real company, then say in one line that it's made up and there's nothing to send.

## Limits

- **Never send anything.** Letters are drafts. The user sends them.
- **Never say "gone" from one look.** A page can be down for an hour. The script wants two looks on different days.
- **Don't get around a block.** If a site blocks automated reading or asks for a sign-in, stop there. Don't look for a way around it. Ask the user to open the page themselves.
- **If you couldn't read the page, say so.** An error, a sign-in wall or a blank page is `unclear`, never `gone`.
- **Look only for the photo the user pointed to.** Don't identify anyone, don't match faces, and don't run a face search.
- **Look in their email only if they said yes to that,** and then set `mail` to `true` in the case. Search only for the reference code from the letter, and read nothing else.
- **Don't save the page to a public web archive.** That puts a second copy of the photo online.
- **Intimate images:** no pictures in the case, ever. If anyone in it was under 18, don't keep a case. Read `references/urgent.md`.

## 1. Look

Open the page, and the image file's own address if you know it. The file often stays up after the page changes.

If you can take a screenshot, save one of just the part with their photo, so other people aren't in it. If you can't, carry on without it. Suggest they take their own too, and keep it: a screenshot from their own device is easier for them to vouch for later.

## 2. Write it down

Keep one file, `case.json`. Start it before the first letter goes out, so there's a "before".

```json
{
  "letter": { "links": ["https://example.com/team"], "who": "me", "reasons": ["wrong"], "home": "in", "own": true, "name": "", "email": "", "ref": "[the code from their first letter]" },
  "image": "https://example.com/img/me.webp",
  "sent": "2026-12-24",
  "second": "",
  "reply": "none",
  "reply_date": "",
  "reply_said": "",
  "mail": false,
  "checks": [
    { "at": "2026-12-24T07:00:00Z", "page": "there", "file": "there", "picture": "before.png", "by": "the assistant" }
  ]
}
```

- `letter`: the same answers as the first letter, with its reference code. If they wrote the first letter without Unface, make a code: `UF-`, the first three letters of the website's name in capitals, and the day it was sent in two digits.
- `page` and `file`: `there`, `gone` or `unclear`. Leave out `file` if there's no separate address.
- `reply`: `none`, `agreed`, `refused` or `asked` (they want proof of identity). Put their reason in `reply_said`, in their words.
- `sent` and `second`: the days the user really sent them. Ask; don't assume.

Never delete an old check. Add a new one.

## 3. Get the next step

```bash
node scripts/case.mjs next case.json
```

It prints one step, the text to send if there is one, and a check to schedule. If you can schedule tasks, offer it and copy the whole text, because the check starts with no memory of this chat. If you can't, tell them the date.

If the script can't run, use this table, and copy the text from the end of this file word for word. Never say you ran the script when you didn't.

| What you see | Next step |
|---|---|
| Couldn't read the page | Nothing is known. The user looks themselves, or try tomorrow. |
| Off the page, but the image file still opens | A short reply: thank them, give the file's address, ask them to delete it too |
| Off the page and the file, first time | Look again on another day |
| The same, on a second day | Done. If Google still shows it: https://support.google.com/websearch/answer/6349986 |
| Still there, reply date not passed | Wait |
| Still there, date passed, one letter sent | Second letter, as a reply to the first, with 8 more days |
| They asked for proof | Only what's needed. Cover the rest of the ID first with the tool on https://unface.tech |
| They refused, or both dates passed | Complain (below) |

## 4. If they refused

Read the reason they gave. News reporting, public interest, legal duties and court cases are real grounds, and the site may be right. Say so if it is.

If the reason is missing or doesn't fit, draft a short reply that asks for the legal ground in writing, and answers only the point they made. Don't invent case law.

## 5. Complain

The script writes the complaint and says where it goes. Without the script, use the complaint text at the end of this file and the table below. The user files it.

| Where they live | Where to go | Good to know |
|---|---|---|
| EU, Iceland, Liechtenstein, Norway | https://www.edpb.europa.eu/about-edpb/about-edpb/members_en | Pick their own country. It's free. |
| UK | https://ico.org.uk/make-a-complaint/ | Complain to the website first. It has 30 days to acknowledge. |
| India, sites that host what others post | https://gac.gov.in/ | Appeal within 30 days of the grievance officer's answer. |
| India, the site's own page | A lawyer's notice | We don't know of an official body for this yet. |
| California | https://cppa.ca.gov/ | |
| Brazil | https://www.gov.br/pt-br/servicos/abrir-requerimento-relacionado-a-lgpd | |
| Canada | https://www.priv.gc.ca/en/report-a-concern/ | |
| Australia | https://www.oaic.gov.au/privacy/privacy-complaints | Give the site 30 days first. |
| US, intimate images | https://takeitdown.ftc.gov/ | After 48 hours with no action. |

## 6. Give them the record

```bash
node scripts/case.mjs record case.json photo-record.html
```

If the script can't run, write the record in the chat instead: a table with each date, what you saw on the page and in the file, and what was sent. Say that there are no saved pictures or fingerprints in it.

With the script, it's one page to keep, print or attach: before and after, every date, both letters, and a SHA-256 fingerprint of each saved picture. Make it when the case ends, before a complaint, or whenever they ask. If they bring the page back later, the case is stored inside it, in the block with the id `unface-case`.

Call it a dated record. It isn't certified proof, and it doesn't replace a lawyer. In India, a court wants a certificate under section 63(4) of the Bharatiya Sakshya Adhiniyam, 2023, which includes the file's hash. The record has that code ready.

End with: "This is general information, not legal advice." If a lot is at stake, suggest a lawyer or a legal aid service.

## The texts, word for word

Use these only when the script can't run. Copy the whole text into one plain text block, starting with the Subject line. Fill in the [brackets] and change nothing else.

### The date passed and they never replied

```text
Subject: Second request: Please remove a photo of me from [website] (ref. [the code from their first letter])

Hello,

On [the day they sent the first letter] I asked you to take down a photo from your website, and I haven't had an answer. My first email is below.

It's still here:
[link to the page]

Please remove it and reply by [8 days from today].

Thank you,
[Your name]
[Your email]
Reference: [the code from their first letter]
```

### They agreed, but the photo is still up

```text
Subject: Re: Please remove a photo of me from [website] (ref. [the code from their first letter])

Hello,

Thank you for agreeing to remove the photo. It's still here:
[link to the page]

Please remove it by [8 days from today], and reply when it's done.

Thank you,
[Your name]
[Your email]
Reference: [the code from their first letter]
```

### It's off the page, but the image file still opens

```text
Subject: Re: Please remove a photo of me from [website] (ref. [the code from their first letter])

Hello,

Thank you for taking the photo off the page. The image file itself still opens at this address:
[address of the image file]

Please delete the file too, so that its link stops working, and reply when it's done.

Thank you,
[Your name]
[Your email]
Reference: [the code from their first letter]
```

### A complaint, when they refused or both dates passed

```text
Subject: Complaint: [website] won't remove a photo of me

Website: [website]
Page: [link to the page]
Image file: [address of the image file]
Reference: [the code from their first letter]

What happened
- [the day they sent the first letter]: I asked them to remove the photo and to reply by [the reply date in that letter].
- [the day they replied]: They refused. Their reason: "[their exact words]"
- [the day they sent the second letter]: I wrote a second time.
- [today]: The photo was still on the page.

What I'm asking for
Please have the photo, the image file and any copies removed, and tell me the result.

Attached: both emails, any reply, and the dated record of the page.

[Your name]
[Your email]
```

In the complaint, take out the line about the second letter if there wasn't one. If they never answered, replace the line about their reply with "- I haven't had an answer." If a law was named in the first letter, add it in its own paragraph after "What happened", starting with "Law I relied on".
