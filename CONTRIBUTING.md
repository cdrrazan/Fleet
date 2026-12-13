# Contributing to Fleet

Thanks for wanting to make Fleet better. Bug reports, fixes, new components and
docs improvements are all welcome.

Please read the [Code of Conduct](CODE_OF_CONDUCT.md) first. Security issues go
through [SECURITY.md](SECURITY.md), never a public issue.

## Ground rules

- **Zero build stays zero build.** Fleet is plain HTML, CSS and JavaScript that
  runs by opening `index.html`. No framework, bundler, transpiler or runtime
  dependency. `package.json` exists only for lint tooling.
- **Colors come from tokens.** Never hard-code a color in `fleet.css`; add or
  reuse a token in `assets/css/tokens.css` so light and dark both stay right.
- **Escape data.** Anything from `window.FLEET` that ends up in HTML goes through
  `esc()` in `fleet.js`.
- **Don't break the data contract** (`window.FLEET` shapes) or the `fleet-*`
  `localStorage` keys without a CHANGELOG note: people wire their backends to them.

## Setup

```bash
git clone https://github.com/cdrrazan/Fleet.git
cd Fleet
npm install                 # dev-only: ESLint (needs Node 20+, see .nvmrc)
npm run serve               # python3 -m http.server 8080 → http://localhost:8080
```

Opening `index.html` straight from disk works too.

## Checks

There's no test suite. Before opening a PR, run:

```bash
npm run lint    # ESLint over assets/js and the tooling scripts
npm run check   # node --check on every shipped script (catches parse errors)
```

CI runs both on every push and pull request. Then check your change in a
browser, in **light and dark**, and at **mobile width**.

## Code style

- 2-space indentation, LF line endings, UTF-8 (`.editorconfig` sets this up).
- Browser scripts are ES5-style IIFEs with `var` and `function`, matching the
  existing files, so they run in any evergreen browser without a build.
- `camelCase` functions and variables, `UPPER_SNAKE_CASE` constants,
  `kebab-case` file names and CSS classes.
- JSDoc on functions; inline comments explain *why*, not *what*.

## Branches and commits

- Branch from `main` as `type/short-description` (e.g. `feat/uptime-chart`,
  `fix/drawer-focus`).
- Use [Conventional Commits](https://www.conventionalcommits.org/):
  `feat:` `fix:` `docs:` `style:` `refactor:` `chore:` `build:` `ci:` `perf:`.
- One concern per commit.

## Pull requests

1. Open the PR against `main` and fill in the template.
2. Add an entry under `## [Unreleased]` in `CHANGELOG.md` for anything users will notice.
3. Attach before/after screenshots for visual changes.
4. Update `README.md` or `docs/` if behaviour, the data contract or storage keys change.

## Fleet Pro

The extra themes, framework ports and recipes described in [PRO.md](PRO.md) live
in a separate private package. Please don't add them to this repo; `pro/` is
gitignored for that reason.
