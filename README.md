# Phoenix Codex

A storefront for custom-built gaming, streaming and coding PCs, designed around a purple "HUD" look and
a collectible-card way of browsing: every PC is a card you flip, inspect, compare and swipe through.

**Live:** https://codex-iota-nine.vercel.app · **API:** [codex-backend](https://github.com/thet-ERROR/codex-backend)

> **Status: pre-launch.** The shop is built and tested end to end, but it is not open yet. Until it
> opens, orders are marked **DEMO** and the site says no real order is placed. Prices and stock you see
> are sample data.

## What's in it

**Shopping**
- **Live Drops** — the current PCs as swipeable cards (touch, mouse or arrow keys) with a front, a back
  with the specs, and an inspect view. Each part has an (i) that explains what it does in plain words.
- **Starter Packs** — three ready-made routes (Gaming, Streaming, Coding), each with its own colour.
- **Compare (VS)** — two PCs side by side. **Wishlist**, **cart** and a reservation-style **checkout**
  that works for guests too.
- **Order page** — opened from the private link in the confirmation email, or from the profile: the
  order's steps, items and total, tracking, cancelling until it is packed, and after delivery a return
  or a problem report.
- **Support assistant** — a guided help menu, plus "Find me a PC": one question (budget), then the
  systems that fit.

**Community and profile**
- **Vote** — the community votes on the next build; when it unlocks it becomes a normal Live Drop.
- **Reviews** — written with a code that comes in the box, so every review is from a real buyer.
- **Profile** — orders, wishlist, achievements and XP ranks, with rewards per rank.
- **Daily wheel** — coupons and bonus spins, decided by the server.
- **Themes** — five full looks (Nebula and Graphite are free; the others are won from the wheel, a
  rank, or a secret). Greek and English throughout.
- **Terminal** — a command line inside the site (with tappable commands on phones) and a few hidden
  ones. **RAM RUSH** is a platformer mini game that runs inside it, with a leaderboard per level.

**Built for phones and for everyone**
- Responsive from 320 px phones to desktop; touch gestures tested with real finger drags.
- Reduced-motion, keyboard and screen-reader support, checked with axe.
- Fast first load: self-hosted, trimmed icon fonts, a video background instead of a GIF, music
  fetched only when played.

## Tech

Plain **HTML, CSS and JavaScript (ES modules)** — no framework and no build step. Themes are CSS
variables switched by `<html data-theme>`. The mini game is Canvas 2D. The API is a separate repository.

| | |
|---|---|
| Frontend | static files on **Vercel** |
| Backend | Node.js / Express / MongoDB on **Render** — [codex-backend](https://github.com/thet-ERROR/codex-backend) |
| Email | Mailjet, sent by the backend |

## Project structure
- `index.html` — the whole storefront; `admin.html` — the admin panel (not indexed, own stricter CSP).
- `css/` — `base/` (tokens, themes, icons), `layout/`, `components/` (one file per window or card),
  `gallery/` (the card's faces), `responsive/`.
- `js/` — `main.js` boots; `modules/` holds one file per feature (catalog, cart, checkout, vote,
  terminal, wheel, …); `i18n.js` has all Greek and English text; `config.js` the shared tables.
- `game/` — RAM RUSH: engine, levels, sprites, sound.
- `assets/` — images, audio, self-hosted fonts.
- `tests/` — browser tests (see below).

## Run it locally
It is a static site, so any file server works:

```
npm start        # serves the folder with `npx serve`
```

By default it talks to the production API. To work against your own backend, run
[codex-backend](https://github.com/thet-ERROR/codex-backend) locally (it listens on port 5000), put the
page's origin in its `FRONTEND_URL` (CORS fails closed without it) and point `API_URL` in `js/config.js`
at `http://localhost:5000/api`. The strict Content-Security-Policy lives in `vercel.json`, so it only
applies on Vercel, not under `npm start`.

## Tests
About 500 browser tests drive the real site in Microsoft Edge (through `playwright-core`) against a
canned backend: boot at phone, tablet and desktop sizes, swipe and touch behaviour, checkout, the
profile, themes, accessibility, load speed and the whole mini game.

```
cd tests
npm install
npm test         # a full run takes about 18 minutes; one file: node --test site.test.js
```

Edge must be installed. The tests have their own `package.json`, so Vercel never installs them, and
`.vercelignore` keeps the folder out of the deploy.

If you add an icon, regenerate the trimmed font with `python tests/tools/build-icons.py`.

## Development workflow
Git Flow: work and tests happen on `main-test`, then a pull request merges into `main`. Vercel builds a
**Preview** for every push to `main-test`; merging into `main` is what promotes it to **Production**.
The API follows the same flow on Render.

## Deploy order
A single feature often touches both repositories, and they deploy independently. **Deploy the backend
first**, wait for Render to report *Live*, and only then merge the frontend pull request.

An older frontend works against a newer API, because backend changes are additive. A frontend that
ships first calls routes that do not exist yet and breaks production.

> Render's free instance spins down when idle, so the first request after a deploy can take 50+
> seconds. Wake it with one request before concluding something is broken.

## License
GPL-3.0 — see [LICENSE](LICENSE).
