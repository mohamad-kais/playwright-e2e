# Playwright E2E

UI tests for the Sauce Demo store (https://www.saucedemo.com), Playwright with a page-object layout.

Two specs: login (valid / locked-out / wrong password) and a full checkout from login through the order confirmation. Runs on Chromium and Firefox.

```bash
npm install
npx playwright install
npm test

npm run test:headed   # watch it run
npm run report        # open the last HTML report
```

Selectors live in the page objects under `pages/`, so a UI change is usually a one-line fix. Set `BASE_URL` in a `.env` file to point at another site. CI runs both browsers on each push and saves the HTML report as an artifact.
