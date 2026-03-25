# Playwright Example

This repo contains a minimal Playwright test to show what it is, why you would use it, and how to run it.

## What is Playwright?
Playwright is an end-to-end testing framework for web apps. It drives real browsers (Chromium, Firefox, WebKit) to simulate user behavior and verify UI and workflows.

## Why use it?
- Catch regressions in real browser behavior.
- Validate critical user journeys like login, checkout, and navigation.
- Run tests headless in CI or headed locally for debugging.
- Works across multiple browsers with the same test code.

## How to use it
1. Install dependencies

```bash
npm install
```

2. Install browsers (first time only)

```bash
npx playwright install
```

3. Run tests

```bash
npm test
```

4. Run in headed mode (see the browser)

```bash
npm run test:headed
```

5. Run with the Playwright UI (interactive test runner)

```bash
npm run test:ui
```

## Example test
The sample test is in `tests/helloplaywright.spec.ts` and checks:
- The Playwright homepage loads
- The page title contains “Playwright”
- The main heading “Playwright” is visible

## Notes
- Config is in `playwright.config.ts`
- Update the test URL and assertions to match your app
