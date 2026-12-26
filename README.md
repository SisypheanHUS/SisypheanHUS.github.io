# dinhthaituan — personal site

Bilingual (EN/VI) personal website of Dinh Thai Tuan, served at
[sisypheanhus.github.io](https://sisypheanhus.github.io/).

## Stack

| Piece | Choice |
|-------|--------|
| Framework | None — static HTML + vanilla JS, hash routing |
| Content | `data.js` (all EN/VI strings) |
| Rendering | `app.js` (templates per section) |
| Styles | `styles.css` (black screen, wide stills, subtitle yellow) |
| Math | KaTeX 0.16.9 via CDN |
| Fonts | Be Vietnam Pro (Google Fonts, Vietnamese subset) |
| Comments | `comments/` — Cloudflare Worker + D1, no accounts (see below) |
| Music | `music.js` plays one track through the SoundCloud widget, from the visitor's first click |
| Film look | `film.js` makes the wide opening still of each page and the blog reel; which photograph goes where is `STILLS` in `data.js` |
| Sisyphus | `hill.js`: the figure in the bottom bar follows the scroll, and "The hill ahead" opens on a hill where you hold to push the stone |
| Flowers | `flowers.js` puts a small sprig from `assets/flowers/` in the footer (WebP cutouts, credits in `assets/flowers/CREDITS.md`) |
| Post lock | `post-lock.js` puts two questions (a dish A–D, then a number) in front of posts marked `private: true`; a soft gate, the posts are still plain in `data.js` |

## Editing content

All content lives in `data.js` — posts (`POSTS`), publications (`PUBS`),
reading list (`MATERIALS`), resume (`RESUME`), about (`ABOUT`). Every user-facing
string is an `{ en, vi }` pair. Add a post by appending to `POSTS`; the blog,
home "Latest writing" and search pick it up automatically.

## Local preview

```
python -m http.server 8000
```

Then open http://localhost:8000/.

## Comments

Every post ends with a comment form. `app.js` (`renderComments`, `mountComments`) talks to a
Cloudflare Worker in `comments/` (`COMMENTS_API`), which keeps comments in a D1 table.

| Piece | Where |
|-------|-------|
| Worker + schema | `comments/src/index.js`, `comments/schema.sql`, `comments/wrangler.jsonc` |
| Deploy | `cd comments && npm install && npx wrangler deploy` (schema once: `npm run schema`) |
| Secrets | `ADMIN_KEY` (signs delete links); optional `BOT_TOKEN` + `CHAT_ID` for a Telegram notice per comment |
| Spam | honeypot field, 3 s minimum on the form, 6 comments per IP per hour, size limits |
| Moderation | each Telegram notice carries a one-tap `…/delete?id=&key=` link that hides the comment |
