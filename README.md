<p align="center"><a href="https://unface.tech"><img src="assets/share.jpg" alt="Unface: get your face off their website" width="820"></a></p>

<h1 align="center">Unface</h1>

<p align="center">
  <b>Get your face off their website.</b><br>
  Paste a link to a photo of you. Unface writes the removal request, based on the law where you live.
</p>

<p align="center"><a href="https://unface.tech"><b>Use it now →</b></a></p>

<p align="center">English · हिन्दी · বাংলা · मराठी · తెలుగు · தமிழ் · ಕನ್ನಡ · اردو · Español · Português · Français · Deutsch · Italiano · Türkçe · Русский · العربية · Indonesia · 中文 · 日本語 · 한국어</p>

## What it does

1. **Reads the link.** If the site has its own form, such as Instagram or PimEyes, you get the official page. If not, you get the addresses most likely to reach the owner.
2. **Picks the law.** Fixed rules choose from the GDPR, India's IT Rules, California's CCPA, Brazil's LGPD, Canada's PIPEDA, Australia's Privacy Act, the US TAKE IT DOWN Act and US copyright law.
3. **Writes the email.** You check it, change it and send it from your own inbox.

Each letter has its own reference code, asks them not to publish the photo again, and says which regulator you may go to. The calendar reminder carries your follow-up letter inside it.

It also covers your ID, tells you how long to wait, and shows where to complain if they ignore you.

There are also [guides for real situations](https://unface.tech/guides/): an old employer, a coaching institute, a wedding photographer, Google, face search sites, and what to do if they ignore you.

## Use it inside an AI assistant

**Nothing to install:** [open it in Claude or ChatGPT](https://www.unface.tech/assistants/) with a ready message.

There's also a free plugin with the same rules. You describe the problem in a chat, and it finds the site's real contact and writes the same letter.

- **Claude Code:** `/plugin install unface --marketplace adilsameer/unface`
- **Claude app:** open Plugins, choose Add, then Add marketplace, and enter `adilsameer/unface`

Not sure yet? [Try it on a made-up company](https://unface.tech/practice/).

The company behind your assistant sees what you type there. On the website, nobody does. [More about the plugin](plugin/README.md).

## Private by design

- The website has no server, no account, no cookies and no AI.
- It counts page visits, countries, which site people came from and finished letters, using [GoatCounter](https://www.goatcounter.com/privacy). It never sees what's in a letter. [`count.js`](count.js) is everything it does.
- The page's security policy lets it contact one address: that counter. Look for `Content-Security-Policy` in [index.html](index.html).
- Nothing you type is saved. Close the tab and it's gone.

## What it can't do

- It can't delete a photo. The website decides, and sometimes it's allowed to say no.
- It suggests email addresses. It can't confirm them.
- It isn't legal advice.
- It doesn't search for faces, and it never will. A tool that finds your face can find anyone's.

## Run it

There's nothing to install.

```bash
git clone https://github.com/adilsameer/unface.git
cd unface
python3 -m http.server
```

Open http://localhost:8000.

## Help out

- **Fix a translation.** They were made with the help of AI and need native speakers. Each language is one text file in [`build/i18n`](build/i18n), lined up with `en.txt`.
- **Add your country.** All the law lives in [`rules.js`](rules.js). Please link the official source.
- **Fix a form link that has moved.**

After a change, run this to rebuild every page and check it:

```bash
cd build
node export.mjs && python3 build.py && node plugin.mjs && python3 check.py && python3 i18n_check.py
```

| File | What's in it |
|---|---|
| `rules.js` | Which law applies, and what the letter says |
| `app.js` | The form and the page |
| `scene.js` | The water, and the letters that turn to liquid, in plain WebGL 2 |
| `build/` | The guides' text, the translations, and the scripts that turn them into pages |
| `plugin/` | The plugin for AI assistants |

If Unface helped you, a ⭐ helps the next person find it.

## Credits

Code: [MIT](LICENSE). Typeface: [Mona Sans](assets/mona-sans-license.txt), SIL Open Font License.
