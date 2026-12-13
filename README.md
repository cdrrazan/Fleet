<div align="center">

<img src="assets/img/favicon.svg" width="72" height="72" alt="Fleet logo">

# ⛵ Fleet — Zero-Build Admin Dashboard Template

**A premium, zero-build admin dashboard for self-hosted app fleets.**
Live metrics · real reachability · incidents & share · settings · command palette · light & dark — in pure HTML/CSS/JS.

[![License: MIT](https://img.shields.io/github/license/cdrrazan/Fleet)](LICENSE)
[![CI](https://github.com/cdrrazan/Fleet/actions/workflows/ci.yml/badge.svg)](https://github.com/cdrrazan/Fleet/actions/workflows/ci.yml)
[![Release](https://img.shields.io/badge/release-1.7.0-5b54e6)](CHANGELOG.md)
![No build step](https://img.shields.io/badge/build-none-1f8b4c)

`no framework` · `no build step` · `light + dark` · `fully responsive`

### [▶ Live demo](https://fleet.theme.rsynk.com) · [Incidents](https://fleet.theme.rsynk.com/incidents.html) · [Settings](https://fleet.theme.rsynk.com/settings.html) · [Status page](https://fleet.theme.rsynk.com/status.html)

</div>

---

## Contents

- [Preview](#-preview)
- [Why Fleet](#why-fleet)
- [Features](#-features)
- [Tech stack](#-tech-stack)
- [Quick start](#-quick-start)
- [Going live with your data](#-going-live-with-your-data)
- [Make it yours](#-make-it-yours)
- [Project structure](#-project-structure)
- [How it works](#-how-it-works)
- [Deploying](#-deploying)
- [Development](#-development)
- [Browser support](#-browser-support)
- [Documentation](#-documentation)
- [Contributing](#-contributing)
- [License](#-license)

## 📸 Preview

![Fleet dashboard — light](docs/screenshots/dashboard-light.png)

![Fleet incidents — share, mark-as-read, and per-app history](docs/screenshots/incidents.png)

<div align="center">

| Dark | Components |
|---|---|
| ![Dark](docs/screenshots/dashboard-dark.png) | ![Components](docs/screenshots/components.png) |
| **Public status** | **Settings** |
| ![Status](docs/screenshots/status.png) | ![Settings](docs/screenshots/settings.png) |
| **Login** | |
| ![Login](docs/screenshots/login.png) | |

</div>

## Why Fleet

Most admin templates are a pile of charts with no story. Fleet is modeled on a **real** operations panel: it shows a fleet of apps, whether each is *actually serving traffic*, live CPU/memory, incidents with a timeline, and one-keystroke control. Drop it in, point it at your data, ship.

It's **vanilla** on purpose: open `index.html` and it runs. No `npm install`, no bundler, no framework lock-in. Theme it by editing **one file**.

## ✨ Features

- **Live dashboard** — per-app cards with status, tech badges, CPU %, memory, uptime, and a memory sparkline. Metrics update live.
- **Featured apps** — a pinned strip of up to **two** highlighted apps just below the stat gauges, each with status, reachability, live metrics, and quick start/stop. **Star any app card** to feature it (persisted to `localStorage`); flag `featured: true` in the data for the initial pick, or let it fall back to your first two apps.
- **Real reachability chips** — "live · 200" vs "502" so you see what's *actually* serving, not just "container up".
- **Incidents** — active-incident banner plus a **dedicated incidents page** (its own nav item) with the full open/resolved history, durations, a **Mark all read** control (history is kept — read entries just dim), and **share** buttons (copy / X / LinkedIn / Facebook) that post a one-line status summary. The sidebar keeps a compact **Test alert** box.
- **Settings** — a working settings page (localStorage): default **view & theme**, a **mask mode** that hides IP / SSH / host / tunnel ids on the cards (safe screen-sharing), **email subject/body templates**, and **tech-stack label overrides**.
- **Command palette** — ⌘K / Ctrl-K fuzzy search over apps and actions with full keyboard nav.
- **Detail drawer** — click any app for image, status, restarts, env keys, that app's own **incident history**, and recent logs.
- **Collapsible panels** — pin the brand + bottom cluster; the nav scrolls; the info rail folds away to stretch the workspace.
- **Public status page** — a controls-free, secret-free `status.html` you can share.
- **Offline / maintenance page** — a branded `offline.html` to serve when a service is unreachable, with an auto-retry every 30s.
- **8 pages** — dashboard, incidents, status, login, settings, component library, offline, 404.
- **Light & dark** — the viewer's choice, remembered. Both are hand-tuned on a Material Design 3 token system.
- **One-file theming** — change your primary color in `assets/css/tokens.css`; everything follows.

## 🧰 Tech stack

| Layer | What |
|---|---|
| Markup | Plain HTML5, native `<dialog>` and `<details>` |
| Styles | Vanilla CSS: Material Design 3 tokens (`tokens.css`) + components (`fleet.css`), `color-mix()`, grid, `conic-gradient` |
| Scripts | Vanilla JavaScript, ES5-style IIFEs, no dependencies |
| Font | Google Sans via Google Fonts |
| Dev tooling only | Node 22 (`.nvmrc`), ESLint 9 |

## 🚀 Quick start

No build. Just open it, or serve the folder:

```bash
# option A: open index.html directly in a browser
# option B: any static server
python3 -m http.server 8080     # → http://localhost:8080
npx serve .                      # or this
```

The demo runs entirely from `assets/js/mock.js`.

## 🔌 Going live with your data

Fleet renders whatever `window.FLEET` holds. Replace the demo data with your own, either by fetching JSON on load or by server-rendering the object:

```html
<script>window.FLEET = {{ your_json_here }};</script>
<script src="assets/js/fleet.js"></script>
```

The full data contract, the action hooks (start / stop / test alert) and live-update options are in **[docs/INTEGRATION.md](docs/INTEGRATION.md)**.

## 🎨 Make it yours

Open **`assets/css/tokens.css`** and change the primary ramp, once for light and once for dark:

```css
:root                  { --md-primary:#5b54e6; /* … */ }
:root[data-theme=dark] { --md-primary:#c7bfff; /* … */ }
```

Everything re-themes automatically: buttons, links, active nav, focus rings, gauges. Swap the logo in `assets/img/favicon.svg` and the brand text in the sidebar. Full guide: **[docs/CUSTOMIZE.md](docs/CUSTOMIZE.md)**.

## 📦 Project structure

```
Fleet/
├─ index.html          # the dashboard
├─ incidents.html      # incident history + share
├─ status.html         # public status page
├─ login.html          # sign-in screen (visual only)
├─ settings.html       # preferences (view, theme, mask, email templates, tech stacks)
├─ components.html     # component library / style guide
├─ offline.html        # branded offline / maintenance page
├─ 404.html            # not-found page
├─ assets/
│  ├─ css/
│  │  ├─ tokens.css    # ← MD3 design tokens: EDIT THIS TO REBRAND
│  │  └─ fleet.css     # layout, shell, components
│  ├─ js/
│  │  ├─ theme.js      # theme + layout init (no-flash, runs in <head>)
│  │  ├─ mock.js       # ← demo data (swap for your API)
│  │  ├─ fleet.js      # dashboard engine + interactions
│  │  ├─ chrome.js     # shared chrome for non-dashboard pages
│  │  └─ md3.js        # ripples + app-bar elevation
│  └─ img/             # favicon.svg (logo), og.png (social card)
├─ docs/
│  ├─ INTEGRATION.md   # wire it to a real backend
│  ├─ CUSTOMIZE.md     # theming, rebranding, adding pages
│  ├─ ARCHITECTURE.md  # how the pages and scripts fit together
│  ├─ CONFIGURATION.md # data keys, localStorage keys, URL params
│  ├─ og-card.html     # source for the social card image
│  └─ screenshots/
├─ scripts/check-js.mjs  # dev: syntax-checks every shipped script
├─ README.md · CHANGELOG.md · PRO.md · LICENSE
```

## 🧭 How it works

```mermaid
flowchart LR
  data["window.FLEET<br/>(mock.js or your API)"] --> engine["fleet.js<br/>derive → render → wire"]
  ls[("localStorage<br/>theme · view · favorites · settings")] <--> engine
  engine --> pages["index.html<br/>incidents.html"]
  data --> status["status.html"]
  theme["theme.js"] --> all["every page<br/>(before paint)"]
  ls --> theme
```

`fleet.js` derives a view model from `window.FLEET`, renders only the sections present on the current page, and delegates every click from `document` so handlers survive re-renders. Details: **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

## ☁️ Deploying

Fleet is a folder of static files: upload it to any static host (Cloudflare Pages, Netlify, GitHub Pages, S3, nginx). No build command; the output directory is the repo root. The live demo at [fleet.theme.rsynk.com](https://fleet.theme.rsynk.com) is served through Cloudflare.

Point your reverse proxy at `offline.html` for 502/503 responses to show the branded maintenance page.

## 🛠 Development

The template needs nothing installed. For contributing, the lint tooling needs Node 20+:

```bash
npm install       # dev-only: ESLint
npm run lint      # ESLint over assets/js
npm run check     # node --check on every shipped script
npm run serve     # python3 -m http.server 8080
```

CI runs `lint` and `check` on every push and pull request.

## 🌐 Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses native `<dialog>`, CSS grid, `color-mix()`, and `conic-gradient` — no polyfills.

## 📚 Documentation

| Doc | What's in it |
|---|---|
| [INTEGRATION.md](docs/INTEGRATION.md) | Data contract, fetching vs server-rendering, wiring actions, live updates |
| [CUSTOMIZE.md](docs/CUSTOMIZE.md) | Rebranding, tokens, fonts, logo, adding pages |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Pages, scripts, render cycle |
| [CONFIGURATION.md](docs/CONFIGURATION.md) | Every data key, `localStorage` key and URL parameter |
| [CHANGELOG.md](CHANGELOG.md) | Release history |

## 🤝 Contributing

Issues and pull requests are welcome. Read **[CONTRIBUTING.md](CONTRIBUTING.md)** for setup, style and the PR checklist, and the **[Code of Conduct](CODE_OF_CONDUCT.md)**. Report security issues privately per **[SECURITY.md](SECURITY.md)**.

## 📄 License

The template is **open source under the [MIT License](LICENSE)** — use it in personal and commercial projects freely.

Need extra themes, framework ports, or priority support? See **[PRO.md](PRO.md)**.

## 🙌 Author

Built by [Rajan Bhattarai](https://github.com/cdrrazan). If Fleet saves you time, a ⭐ is appreciated.
