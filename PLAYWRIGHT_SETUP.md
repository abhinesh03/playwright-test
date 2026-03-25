# Playwright Setup (Step by Step)

This guide walks you from a fresh repo to running your first Playwright test.

## 1) Prerequisites
- Node.js LTS installed
- npm available in your terminal

Check versions:
```bash
node -v
npm -v
```

## 2) Install dependencies
From the project root:
```bash
npm install
```

## 3) Install browser binaries (first time only)
```bash
npx playwright install
```

## 4) Verify project files
Make sure you have these files:
- `package.json`
- `playwright.config.ts`
- `tests/*.spec.ts`

## 5) Run tests (headless)
```bash
npm test
```

## 6) Run a single test file
```bash
npm test -- tests/login.spec.ts
```

## 7) Run in headed mode (see the browser)
```bash
npm run test:headed
```

## 8) Debug a test
```bash
npm run test:debug
```

## 9) Open Playwright UI
```bash
npm run test:ui
```

## 10) Common troubleshooting
- Missing `@playwright/test`: run `npm install`
- PowerShell blocks npm scripts: run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`
- Browsers not found: run `npx playwright install`

## 11) Next steps
- Replace demo URLs with your app under test
- Add a `tests/` file per feature or user flow
- Use `page.getByRole` and stable selectors for resilient tests
