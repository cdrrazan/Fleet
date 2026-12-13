# Security Policy

## Supported versions

Fleet is a static template: fixes land on `main` and ship in the next release.
Only the latest release gets security fixes.

| Version | Supported |
|---|---|
| 1.7.x (latest) | ✅ |
| < 1.7 | ❌ |

## Scope

Fleet ships no server code. It renders whatever `window.FLEET` holds, so the
parts that matter are:

- **HTML escaping** of data rendered into the page (`esc()` in `assets/js/fleet.js`).
  An unescaped field that lets data inject markup is a vulnerability.
- **`localStorage` handling** of settings, favorites and theme.
- **The public status page** (`status.html`) leaking anything the dashboard masks.

Your own backend, auth and the API that feeds `window.FLEET` are out of scope.
The demo login page is a visual only and performs no authentication.

## Reporting a vulnerability

Please **don't open a public issue.** Report privately, either:

- through GitHub [private vulnerability reporting](https://github.com/cdrrazan/Fleet/security/advisories/new), or
- by email to **github@rajan.dev**.

Include the page, the steps to reproduce, and the browser. You'll get an
acknowledgement within 5 working days and a fix or a plan within 30 days.
Credit is given in the CHANGELOG unless you'd rather stay anonymous.
