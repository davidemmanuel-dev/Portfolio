# David Emmanuel · Portfolio

My personal portfolio: **https://davidemmanuel-dev.vercel.app**

Hand-built with plain HTML, CSS and JavaScript (no framework), hosted on Vercel.

## What's in it

- **X-ray mode**: move the lens (or press `X`) to see how the page is built.
- **Live page stats**: load time, page weight, FPS and layout shift, measured in your browser.
- **Projects** with a UI / Logic toggle, plus full case studies in `/work`.
- **Notes**: short write-ups in `/notes`.
- **Ask about me**: a small AI chat that only answers from this portfolio (`api/ask.js`, Gemini free tier).
- Contact form (Web3Forms), dark mode (`D`), command menu (`⌘K` / `Ctrl K`), live UniCommand status and latest GitHub push.

## Layout

| Path | What it is |
| --- | --- |
| `index.html`, `styles.css`, `main.js` | The home page |
| `content.js` | All the text and project data. Edit this to change the site |
| `work/` | Case study pages (generated) |
| `notes/` | Notes pages (generated) |
| `api/ask.js` | Serverless function for the chat |
| `api/_profile.js` | The only facts the chat may use (generated) |
| `tools/` | Builders: `build_cases.py`, `build_notes.py`, `build_profile.js`, `prerender.js`, and `posts/*.md` |
| `img/`, `og.png`, favicons | Images |

## Rebuilding generated pages

```bash
python3 tools/build_cases.py      # work/*.html
python3 tools/build_notes.py      # notes/*.html (drafts skipped)
node tools/build_cv.js            # david-emmanuel-cv.pdf
node tools/build_profile.js       # api/_profile.js for the chat
node tools/prerender.js          # writes content.js into index.html for no-JS readers (run last)

Stack icons live in `img/icons/` (from Simple Icons, CC0). In `content.js`, write a skill as `"Name|icon-file"` to show one.
```

To write a note, add `tools/posts/<slug>.md` with `title`, `date`, `summary` and `draft` front matter, then run `build_notes.py`.

## Settings on Vercel

- `GEMINI_API_KEY`: Google AI Studio key for the chat (free tier). Never commit it.
- Web Analytics is enabled on the project.

## Security headers

`vercel.json` sends a Content-Security-Policy. It only lets the page talk to Web3Forms, the GitHub API and unicommand.com.ng, and it only runs inline `<script>` blocks whose exact hash it lists.

- Changed an inline `<script>`? Print the new hashes and paste them into `script-src`:
  `python3 -c "import re,glob,hashlib,base64;[print(\"'sha256-\"+base64.b64encode(hashlib.sha256(m.encode()).digest()).decode()+\"'\") for f in ['index.html']+glob.glob('work/*.html')+glob.glob('notes/*.html') for m in re.findall(r'<script(?![^>]*src=)[^>]*>(.*?)</script>',open(f).read(),re.S)]" | sort -u`
- Added a project with a live link? Add its domain to `connect-src`, or its "Up now" check quietly falls back to "Live site".
- The chat (`api/ask.js`) only answers requests from the domains in `ALLOWED_ORIGINS`.
