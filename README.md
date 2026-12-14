# qa-playwright-demo

Deterministic Playwright E2E test suite verifying login flows, invalid-credential error states, and native select controls across two public QA sandboxes (**SauceDemo** and **The Internet**).

[![E2E](https://github.com/MgnumX/qa-playwright-demo/actions/workflows/e2e.yml/badge.svg)](https://github.com/MgnumX/qa-playwright-demo/actions/workflows/e2e.yml)

**Portfolio lab:** [mgnumx.github.io/lab](https://mgnumx.github.io/lab/)

## Run

Requires Node.js 18+:

```bash
npm ci
npx playwright install chromium
npm test
```

![Playwright test output showing 4 passing E2E specs](assets/tests-verdes.png)

## Test cases

| Spec | Target | Verifies |
| --- | --- | --- |
| Valid login, 6-item inventory | SauceDemo | Happy-path authentication and catalog render |
| Invalid login error message | SauceDemo | Rejected credentials stay on login view |
| Secure area authentication | The Internet | Form submission and session state |
| Native dropdown selection | The Internet | Native `<select>` value change |

## Files

- `playwright.config.js` — headless Chromium configuration
- `tests/e2e.spec.js` — the four E2E specs

## License

MIT — see [LICENSE](LICENSE).
