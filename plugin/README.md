# Unface

**Get your face off their website, and stay on it until it's gone.** Tell your assistant which page has your photo. Unface finds who to write to and drafts the request. After you send it, Unface can check the page again, get the next letter ready, and keep a dated record of before and after.

This is the plugin version of [unface.tech](https://unface.tech). It works in Claude and in ChatGPT.

## Install

- **Claude Code:** `/plugin install unface --marketplace adilsameer/unface`
- **Claude app:** open Plugins, choose Add, then Add marketplace, and enter `adilsameer/unface`

## Try saying

- "My old company still has my photo on their team page. I left in 2023 and I live in Pune. Get it taken down."
- "How do I get my face out of PimEyes and FaceCheck.ID?"
- "I emailed a website about my photo a month ago and heard nothing. I'm in Germany. What now?"

The [practice page](https://unface.tech/practice/) has a made-up company and seven ready messages, with what should happen for each. Nobody gets an email.

## What's inside

| Skill | What it does |
|---|---|
| `remove-my-photo` | Finds the contact, chooses the law and writes the request |
| `opt-out-of-face-search` | Walks you through leaving PimEyes, FaceCheck.ID, Lenso.ai and Clearview AI |
| `chase-a-photo-request` | Checks if the photo is still up, picks the next step, writes the second letter or complaint, and makes the record |

The letter comes from fixed rules in [`rules.mjs`](skills/remove-my-photo/scripts/rules.mjs), the same ones the website uses. It covers the GDPR and UK GDPR, India's IT Rules, California's CCPA, Brazil's LGPD, Canada's PIPEDA, Australia's Privacy Act, the US TAKE IT DOWN Act and US copyright law.

## Your information

The plugin has no server. It collects nothing, sends nothing to Unface, and saves nothing. It runs two small scripts that make no network requests. One of them saves your case record as a file, where you choose.

**Your assistant does see what you type,** including the link, your reasons and your name if you give it. The company that runs your assistant handles that under its own privacy policy. It may also open the page you link to, to find a contact address. If you'd rather not share any of that, [unface.tech](https://unface.tech) writes the same letter entirely on your own device.

If you ask it to check back, your assistant keeps the case in its own scheduled tasks. If you connect your email and say yes, it saves drafts there and searches for your request's reference code, nothing else. The record is a file you keep; nobody else gets it.

## What it won't do

- Search for a face, or tell you who is in a photo.
- Say a photo is gone after one look. It takes two, on different days.
- Help remove photos of someone who hasn't asked for your help.
- Send anything without you.
- Give legal advice. It writes a draft. No lawyer has reviewed it, so check every line.

## If something doesn't work

- **The letter looks different from the examples.** The assistant wrote its own. Say "use Unface's wording", or start a new chat and choose Unface first.
- **It says it can't read the page.** Some sites block assistants or need a sign-in. Open the page yourself and tell it what you see.
- **It can't save a draft or check back.** That depends on your app and plan. Copy the letter yourself, and note the reply date it gives you.
- **You're not sure it's working.** Use the first message on the [practice page](https://unface.tech/practice/) and compare the result.

## Help

If something's wrong or a law has changed, [open an issue](https://github.com/adilsameer/unface/issues) and link the official source.

Privacy policy: [unface.tech/privacy](https://unface.tech/privacy/). Code: MIT.
