---
name: chase-a-photo-request
description: Follow up on a photo removal request that got no answer or was refused. Use when someone says a website ignored their email about a photo, the deadline passed, the site said no, or asks where to complain about a photo that's still online.
---

# When they don't answer, or say no

## 1. Check first

Ask for the page link, the date they sent the first email, where they live, and what the site said, if anything. If you can open the page, check whether it still loads. Don't describe or identify people in it.

If the photo is gone but still shows on Google, it only needs a refresh: https://support.google.com/websearch/answer/6349986

## 2. No answer, and the date has passed

Write the second letter with the script in this skill's folder. Use the same answers as the first letter, and add the date it was sent:

```bash
node scripts/letter.mjs --second <<'JSON'
{ "links": ["https://example.com/team"], "who": "me", "reasons": ["changed"], "home": "eu", "sent": "2026-11-20", "name": "", "email": "" }
JSON
```

`reasons`, `home`, `who` and `site` take the same codes as in the `remove-my-photo` skill. The script lists them if one is wrong. Add `ref` if the first letter had a reference like `UF-XXXXX`.

It should go as a reply to the first email, so both are together. If the deadline hasn't passed yet, the script says so. Tell the user to wait.

## 3. They refused

Read the reason they gave. News reporting, public interest, legal duties and court cases are real grounds, and the site may be right. Say so if it is.

If the reason is missing or doesn't fit, draft a short reply that asks for the legal ground in writing, and answers only the point they made. Don't invent case law.

## 4. Where to complain

| Where they live | Where to go | Good to know |
|---|---|---|
| EU, Iceland, Liechtenstein, Norway | https://www.edpb.europa.eu/about-edpb/about-edpb/members_en | Pick their own country. It's free. |
| UK | https://ico.org.uk/make-a-complaint/ | Complain to the website first. It has 30 days to acknowledge. |
| India | https://gac.gov.in/ | Appeal within 30 days of the grievance officer's answer. |
| California | https://cppa.ca.gov/ | |
| Brazil | https://www.gov.br/pt-br/servicos/abrir-requerimento-relacionado-a-lgpd | |
| Canada | https://www.priv.gc.ca/en/report-a-concern/ | |
| Australia | https://www.oaic.gov.au/privacy/privacy-complaints | Give the site 30 days first. |
| US, intimate images | https://takeitdown.ftc.gov/ | After 48 hours with no action. |

Offer a short summary for the complaint: what happened, when, the links, and copies of both emails. The user files it themselves.

End with: "This is general information, not legal advice." If a lot is at stake, suggest a lawyer or a legal aid service.
