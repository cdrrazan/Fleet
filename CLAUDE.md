# CLAUDE.md

Project instructions for Claude Code. Follow everything here unless Rajan says otherwise in the session.

> Keep this file short and current. When a command or convention changes, update this file in the same commit. Personal, uncommitted overrides go in `CLAUDE.local.md` (gitignored).
>
> *Template source: `~/.claude/templates/CLAUDE.md`. Its rules mirror `~/.claude/rules/dev.md`; change both together.*

## Project

- **Name:** Fleet
- **What it is:** a premium, zero-build admin dashboard template for self-hosted app fleets (live metrics, reachability, incidents, settings, command palette, light + dark) in plain HTML/CSS/JS. Free under MIT; a paid Fleet Pro pack ships separately (see `PRO.md`).
- **Repo:** `cdrrazan/Fleet` · **Visibility:** public
- **Stack:** HTML5 · vanilla CSS (Material Design 3 tokens) · vanilla JS (ES5-style IIFEs, no dependencies) · dev tooling only: Node 22 (`.nvmrc`) + ESLint 9
- **Live / demo:** https://fleet.theme.rsynk.com (served through Cloudflare)
- **Author:** Rajan Bhattarai (@cdrrazan) · github@rajan.dev

## Where planning lives

- **Tickets:** GitHub issues

Read freely, and follow links before acting. Creating, moving, completing or commenting needs Rajan's OK for that item.

## Commands

```bash
npm install          # dev-only: ESLint (the template itself needs no install)
npm run lint         # ESLint over assets/js and the tooling scripts
npm run check        # node --check on every shipped script in assets/js
npm run serve        # python3 -m http.server 8080 → http://localhost:8080
```

There is no build and no test suite. CI (`.github/workflows/ci.yml`) runs `lint` + `check`. Visual changes are verified in a browser, light **and** dark, desktop **and** mobile width.

## How to work in this repo

1. **Zero build stays zero build.** No framework, bundler, transpiler or runtime dependency. Every page must work by opening the HTML file. `package.json` is for lint tooling only.
2. **Before finishing any task:** `npm run lint` and `npm run check` pass, the change is checked in a browser, and docs are updated (README, `docs/`, CHANGELOG `Unreleased`) if behaviour, the data contract, storage keys or commands changed.
3. **Commit only when Rajan asks** ("commit", "commit this"; an approved `/rsynk-dev-ship` plan counts), then in small, atomic commits. If Rajan says "don't commit", "I'll commit" or "review only", leave changes unstaged and hand back suggested commit messages instead. One concern per commit, using Conventional Commits:
   `feat:` `fix:` `refactor:` `test:` `docs:` `style:` `chore:` `build:` `ci:` `perf:`
   Example: `feat(incidents): add per-app filter`
4. **Branches:**
   - **Base branch:** `develop` if it exists on origin, else `main`. Flow: feature → `develop` → `main`.
     `BASE=$(git ls-remote --exit-code --heads origin develop >/dev/null 2>&1 && echo develop || echo main)`
   - **Never commit directly to `develop` or `main`.** Always: create branch → commit → push → open a PR into `$BASE`. Only exception: Rajan explicitly says "commit to main" (or "straight to main"); then commit and push to `main` that one time.
   - **Branch name:** `type/TICKET-desc` (e.g. `feat/12-uptime-chart`), or `type/desc` when there's no ticket. `type` is the Conventional Commit type.
   - **Push and PRs need Rajan's OK.** Never force-push, never merge a PR.
   - The `origin` remote is SSH; if SSH auth fails, push over HTTPS with the `gh` credential helper.
5. **Ask before:** adding a dependency, changing the `window.FLEET` data contract, renaming `fleet-*` `localStorage` keys, renaming CSS tokens or classes people may theme against, or any architectural change.
6. **Lead with one recommendation** and its reason; Rajan confirms decisions that shape scope or structure.
7. **Don't guess.** If context is missing, ask. Never invent URLs, credentials, version history or features in docs.
8. **Never commit Fleet Pro.** `pro/` is gitignored on purpose: it's the paid pack.

## Code standards

### Naming

- **JS:** `camelCase` functions/variables · `UPPER_SNAKE_CASE` constants · `kebab-case` file names.
- **CSS:** `kebab-case` classes; tokens are `--md-*` (MD3 roles) with short aliases (`--bg`, `--panel`, `--ink`, `--brand` …) that components read.
- **Names should say what something is or does.** Keep the existing short helper names in `fleet.js` (`esc`, `FS`, `$`); don't rename them without asking.

### Comments and docs in code

- **JSDoc** on functions (params, return), as in `assets/js/fleet.js`.
- **Inline comments explain *why*, not *what*:** business rules, workarounds, edge cases. No noise comments. No commented-out code; git history keeps it.
- When you change code, update its comments in the same commit.

### Static template conventions

- Scripts are ES5-style IIFEs with `var`/`function` so they run anywhere without a build. Match that style.
- All data from `window.FLEET` that reaches HTML goes through `esc()`.
- Events are delegated from `document` so they survive `renderAll()` re-renders; per-node handlers are bound once (`_s`, `_c` guards).
- Never hard-code colors in `fleet.css`: add or reuse a token in `tokens.css`, in **both** the light and dark blocks.
- Every `localStorage` access is wrapped in `try/catch` and falls back to a default.
- Respect `prefers-reduced-motion` for any new animation.
- New page: copy `settings.html` as the shell and follow `docs/CUSTOMIZE.md` → *Adding a page*.

## Required repo files

Keep all of these present and accurate.

| File | Purpose |
|---|---|
| `README.md` | Badges, overview, features, stack, quick start, structure, architecture, deploy, docs index, license, author |
| `LICENSE` | MIT |
| `CONTRIBUTING.md` | Setup, checks, style, branching, PR process |
| `CODE_OF_CONDUCT.md` | Contributor Covenant v2.1, contact github@rajan.dev |
| `SECURITY.md` | Supported versions, private reporting |
| `CHANGELOG.md` | Keep a Changelog + SemVer. Add entries under `Unreleased` as you go. |
| `PRO.md` | What the paid Fleet Pro pack adds |
| `.github/PULL_REQUEST_TEMPLATE.md` | Summary, type, checklist |
| `.github/ISSUE_TEMPLATE/` | Bug/feature issue forms |
| `.github/CODEOWNERS` | `* @cdrrazan` |
| `.github/workflows/ci.yml` | ESLint + JS syntax check on push/PR |
| `.github/dependabot.yml` | Weekly, grouped minor/patch, open-PR limit 5, npm + GitHub Actions |
| `.editorconfig`, `.gitignore`, `.gitattributes` | Consistent formatting and line endings |
| `.nvmrc` | Node version for the dev tooling |
| `docs/` | `INTEGRATION.md`, `CUSTOMIZE.md`, `ARCHITECTURE.md`, `CONFIGURATION.md` |

## Definition of done

- [ ] `npm run lint` and `npm run check` pass
- [ ] Checked in a browser: light + dark, desktop + mobile
- [ ] Functions documented (JSDoc)
- [ ] README / `docs/` updated if behaviour, data contract, storage keys or commands changed
- [ ] `CHANGELOG.md` `Unreleased` entry added for user-facing changes
- [ ] Atomic Conventional Commits, no secrets committed
- [ ] CI green

## Never

- Commit secrets, `.env` files, or the `pro/` pack
- Force-push, or commit directly to `develop` / `main` (unless Rajan explicitly says "commit to main")
- Mix unrelated changes in one commit
- Add dependencies (runtime or dev) without asking
- Write placeholder images, fake badges, or invented docs content
- Change the data contract, storage keys or public CSS tokens without explicit approval
- Start, stop or restart servers or background processes unless asked
