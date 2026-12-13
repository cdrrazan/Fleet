# Architecture

Fleet is a set of static HTML pages that share two stylesheets and a handful of
plain browser scripts. There is no framework, bundler or module system: each
page includes the `<script>` tags it needs, in order, and every script is an
IIFE that touches only the DOM and `window.FLEET`.

## Pages and the scripts they load

| Page | Purpose | Scripts (in load order) |
|---|---|---|
| `index.html` | Dashboard: gauges, Featured strip, app list, info rail, drawer, palette | `theme.js` → `mock.js` → `fleet.js` → `md3.js` |
| `incidents.html` | Incident history, mark-as-read, share | `theme.js` → `mock.js` → `fleet.js` → `md3.js` |
| `status.html` | Public, controls-free status page | `theme.js` → `mock.js` → inline renderer |
| `settings.html` | Preferences saved to `localStorage` | `theme.js` → `chrome.js` → `md3.js` → inline form script |
| `components.html` | Component library / style guide | `theme.js` → `chrome.js` → `md3.js` |
| `login.html` | Sign-in screen (visual only, links to the dashboard) | `theme.js` |
| `offline.html` | Branded offline / maintenance page, auto-retries every 30s | `theme.js` → inline reload timer |
| `404.html` | Not-found page | `theme.js` |

Every page loads `assets/css/tokens.css` then `assets/css/fleet.css`.

```mermaid
flowchart LR
  subgraph data[Data]
    mock["mock.js<br/>window.FLEET"]
    api["Your backend<br/>(JSON / server-rendered)"]
  end
  subgraph state[Browser state]
    ls[("localStorage<br/>fleet-*")]
  end
  theme["theme.js<br/>(in head, before paint)"]
  engine["fleet.js<br/>derive → render → wire"]
  chrome["chrome.js<br/>(non-dashboard pages)"]
  md3["md3.js<br/>ripple + app-bar elevation"]
  settings["settings.html<br/>inline form script"]

  api -. replaces .-> mock
  mock --> engine
  ls --> theme
  ls <--> engine
  ls <--> chrome
  settings --> ls
  engine --> dom["Dashboard / Incidents DOM"]
  chrome --> dom2["Settings / Components DOM"]
  md3 --> dom
  md3 --> dom2
```

## The scripts

| File | Role |
|---|---|
| `assets/js/theme.js` | Runs in `<head>` before first paint. Applies `?theme=` or the saved theme (falling back to the OS preference) and the collapsed sidebar / rail state, so there's no flash. |
| `assets/js/mock.js` | Defines `window.FLEET`: `brand`, `apps[]`, `server`, `system`, `edge`, `incidents[]`. This object **is** the data contract; see [INTEGRATION.md](INTEGRATION.md). |
| `assets/js/fleet.js` | The engine. Derives a view model from `window.FLEET`, renders every section present on the page, and wires all interactions. |
| `assets/js/chrome.js` | The shell interactions (theme toggle, panel collapse, mobile nav) for pages that don't run `fleet.js`. Every handler is null-guarded. |
| `assets/js/md3.js` | Material 3 touches: touch ripples on interactive elements and top-bar elevation on scroll. Respects `prefers-reduced-motion`. |

## How `fleet.js` renders

1. **Boot:** `applyFav()` overlays saved favorites onto `F.apps`, then `renderAll()`.
2. **Derive:** `derive()` computes totals, running %, memory, app groups
   (Main apps / Utilities / Workers), alerts, open incidents and the Featured pair.
   Workers are left out of totals, alerts and Featured: they have no route.
3. **Render:** `renderAll()` calls each renderer only if its host element exists
   (`#alertHost`, `#graphs`, `#featured`, `#applist`, `#ovBody`, `#sideInc`,
   `#incPage`). That is how one script serves both the dashboard and the
   incidents page.
4. **Re-attach:** `attachDynamic()` reapplies view/filter state and binds handlers
   on freshly rendered nodes (sparkline tooltip, copy buttons), guarded so each
   node is bound once.
5. **Events:** app actions (`[data-act]`), favorites (`[data-fav]`), the drawer
   (`[data-detail]`), share (`[data-share]`), test alert and mark-read forms are
   all **delegated** from `document`, so they survive re-renders.
6. **Live tick:** `jitter()` runs every 4s, nudging CPU/memory and re-rendering.
   It pauses while the tab is hidden, a dialog or menu is open, or the search
   box has focus.

In the demo, every action mutates `window.FLEET` in memory and re-renders.
To go live, replace those mutations with API calls and re-fetch; see
[INTEGRATION.md](INTEGRATION.md) → *Wiring the actions*.

## Styling

- `assets/css/tokens.css`: Material Design 3 color roles, elevation, shape,
  motion and type for light (`:root`) and dark (`:root[data-theme="dark"]`),
  plus short aliases (`--bg`, `--panel`, `--ink`, `--brand` …) that the
  components read.
- `assets/css/fleet.css`: layout shell (sidebar, top bar, main, info rail) and
  every component. It reads tokens only; no hard-coded colors.

Theme switching is a single attribute: `data-theme` on `<html>`. Collapsed
panels are `data-side="off"` / `data-rail="off"` on `<html>`.

## Security notes

- All data from `window.FLEET` that reaches HTML goes through `esc()`.
- Settings, favorites and theme live in `localStorage` only; nothing is sent anywhere.
- `status.html` renders no IPs, hosts, tunnel ids or controls, so it can be public.
