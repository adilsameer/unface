<p align="center"><a href="https://unface.tech"><img src="assets/share.jpg" alt="Unface: get your face off their website" width="820"></a></p>

<h1 align="center">Unface</h1>

<p align="center">
  <b>Get your face off their website.</b><br>
  Paste a link to a photo of you. Unface writes the removal request, based on the law where you live.
</p>

<p align="center"><a href="https://unface.tech"><b>Use it now →</b></a></p>

## What it does

1. **Reads the link.** If the site has its own form, such as Instagram or PimEyes, you get the official page. If not, you get the addresses most likely to reach the owner.
2. **Picks the law.** Fixed rules choose from the GDPR, India's IT Rules, California's CCPA, Brazil's LGPD, Canada's PIPEDA, Australia's Privacy Act, the US TAKE IT DOWN Act and US copyright law.
3. **Writes the email.** You check it, change it and send it from your own inbox.

It also covers your ID, tells you how long to wait, and shows where to complain if they ignore you.

There are also [guides for real situations](https://unface.tech/guides/): an old employer, a coaching institute, a wedding photographer, Google, face search sites, and what to do if they ignore you.

## Private by design

- No server, no account, no analytics, no AI.
- The page's security policy blocks it from contacting anything. Look for `connect-src 'none'` in [index.html](index.html).
- Nothing you type is saved. Close the tab and it's gone.

## What it can't do

- It can't delete a photo. The website decides, and sometimes it's allowed to say no.
- It suggests email addresses. It can't confirm them.
- It isn't legal advice.
- It doesn't search for faces, and it never will. A tool that finds your face can find anyone's.

## Run it

There's nothing to install or build.

```bash
git clone https://github.com/adilsameer/unface.git
cd unface
python3 -m http.server
```

Open http://localhost:8000.

## Help out

- **Add your country.** All the law lives in [rules.js](rules.js). Please link the official source, and update the matching guide.
- **Fix a form link** that has moved.
- **Translate it.**

| File | What's in it |
| --- | --- |
| `rules.js` | Which law applies, and what the letter says |
| `app.js` | The form and the page |
| `guides/` | One page per situation, plain HTML with sources |
| `scene.js` | The water, and the letters that turn to liquid, in plain WebGL 2 |

If Unface helped you, a ⭐ helps the next person find it.

## Credits

Code: [MIT](LICENSE). Typeface: [Mona Sans](assets/mona-sans-license.txt), SIL Open Font License.
