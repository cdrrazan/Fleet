# Configuration reference

Fleet has no config file and no environment variables. It's configured in
three places: the **data object** it renders, **`localStorage`** keys written
by the UI, and **design tokens** in CSS.

## 1. Data: `window.FLEET`

Defined in `assets/js/mock.js` for the demo; replace it with your own source
(see [INTEGRATION.md](INTEGRATION.md)). Top-level keys:

| Key | Type | Used by | Notes |
|---|---|---|---|
| `brand` | `{ name, tagline, user, handle }` | demo data | Sidebar brand text is static markup in each page; edit it there too. |
| `apps` | `App[]` | dashboard, incidents, status | Full field list in [INTEGRATION.md → apps[]](INTEGRATION.md#apps). |
| `server` | object | info rail | `label, ip, ssh, host, os, cores, ram, diskUsed, diskCap, diskPct, uptime`. `ip`, `host` and `ssh` are hidden in mask mode. |
| `system` | object | sidebar | `images, imagesSize, containers, volumes, volumesSize, reclaimable`. |
| `edge` | object | info rail | `tunnel, tunnelId, account, protected, hosts[]`. `tunnelId`, `account` and `hosts` are hidden in mask mode. |
| `incidents` | `Incident[]` | banner, incidents page, drawer, status | `{ app, label, kind, detail, since, ago, open }`, newest first. `read` is set at runtime by **Mark all read**. |

## 2. `localStorage` keys

All keys are namespaced `fleet-`. Each read is wrapped in `try/catch`, so the UI
falls back to defaults when storage is unavailable (for example in private mode).

| Key | Value | Written by | Read by | Default |
|---|---|---|---|---|
| `fleet-theme` | `"light"` \| `"dark"` | theme toggle, Settings | `theme.js` | OS preference |
| `fleet-side` | `"on"` \| `"off"` | sidebar collapse button | `theme.js` | expanded |
| `fleet-rail` | `"on"` \| `"off"` | info-rail collapse button | `theme.js` | expanded |
| `fleet-view` | `"list"` \| `"grid"` | view toggle, Settings | `fleet.js` | `"list"` |
| `fleet-favorites` | JSON `string[]` of app names (max 2) | star toggle on app cards | `fleet.js` | data's `featured: true` flags, else first two apps |
| `fleet-settings` | JSON object, see below | Settings → Save | `fleet.js`, `settings.html` | `{}` |

### `fleet-settings`

| Field | Type | Effect |
|---|---|---|
| `mask` | boolean | Hides IP, SSH, host, tunnel id, account and route hostnames on the dashboard. |
| `tech` | `{ [key]: label }` | Overrides tech badge labels, e.g. `{ "rails": "Ruby on Rails" }`. Entered in Settings as one `key=Label` per line. |
| `recipient` | string | Alert email recipient. Stored only; the static demo sends no email. |
| `emailSubject` | string | Alert email subject template. Placeholders: `{app} {status} {detail} {url} {time}`. Stored only. |
| `emailBody` | string | Alert email body template, same placeholders. Stored only. |

## 3. URL parameters

| Parameter | Effect |
|---|---|
| `?theme=dark` / `?theme=light` | Forces a theme for that page load without saving it (handy for screenshots). |

## 4. Design tokens

Every color, surface, elevation, radius, motion curve and font lives in
`assets/css/tokens.css`. See [CUSTOMIZE.md](CUSTOMIZE.md) for the rebrand
walkthrough and the alias table.
