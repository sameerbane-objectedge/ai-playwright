# Playwright Web Automation Framework

A production-grade, TypeScript-based Playwright automation framework with Page Object Model, custom fixtures, data-driven testing, API integration, visual regression, and multi-environment support.

## Prerequisites

- **Node.js** v18+ (recommended: v22 LTS)
- **npm** v9+

## Quick Start

```bash
# Install dependencies
npm install

# Install browsers
npm run setup:browsers

# Run all tests (default: dev environment, Chromium)
npm test

# Run with UI mode (interactive)
npm run test:ui
```

## Project Structure

```
├── playwright.config.ts         # Playwright configuration
├── tsconfig.json                # TypeScript configuration
├── .env.dev / .env.staging      # Environment configs (gitignored)
│
├── src/
│   ├── config/environment.ts    # Environment loader
│   ├── fixtures/                # Custom test fixtures
│   │   ├── base.fixture.ts      # Core – envConfig fixture
│   │   ├── auth.fixture.ts      # Auth – adminPage/userPage fixtures
│   │   └── index.ts             # Merged export (import from here)
│   ├── pages/                   # Page Object Model
│   │   ├── base.page.ts         # BasePage – shared helpers
│   │   ├── login.page.ts        # LoginPage
│   │   └── dashboard.page.ts    # DashboardPage
│   ├── api/                     # API integration
│   │   ├── api.client.ts        # REST client wrapper
│   │   └── endpoints/           # Endpoint-specific helpers
│   ├── data/                    # Test data & loaders
│   │   ├── data.loader.ts       # JSON/CSV loader
│   │   └── test-data/           # Data files
│   ├── utils/                   # Utilities
│   │   ├── logger.ts            # Console logger
│   │   ├── waits.ts             # Retry & polling helpers
│   │   ├── file.utils.ts        # File I/O helpers
│   │   └── constants.ts         # Shared constants
│   └── types/                   # TypeScript interfaces
│
├── tests/
│   ├── e2e/                     # End-to-end tests
│   │   ├── login.spec.ts        # Login tests (data-driven)
│   │   └── dashboard.spec.ts    # Dashboard tests
│   └── visual/                  # Visual regression tests
│       └── login.visual.spec.ts # Login page screenshots
│
├── auth/                        # Stored auth states (gitignored)
└── reports/                     # Test reports (gitignored)
```

## NPM Scripts

| Script | Description |
|---|---|
| `npm test` | Run all tests |
| `npm run test:dev` | Run tests against **dev** environment |
| `npm run test:staging` | Run tests against **staging** environment |
| `npm run test:prod` | Run tests against **prod** environment |
| `npm run test:headed` | Run tests in headed (visible) browser |
| `npm run test:ui` | Launch Playwright UI mode |
| `npm run test:chromium` | Run tests on Chromium only |
| `npm run test:firefox` | Run tests on Firefox only |
| `npm run test:webkit` | Run tests on WebKit only |
| `npm run test:visual` | Run visual regression tests only |
| `npm run test:visual:update` | Update visual regression baselines |
| `npm run report:html` | Open HTML test report |
| `npm run report:allure` | Open Allure test report |
| `npm run setup:browsers` | Install Playwright browsers |

## Environment Configuration

Environment is controlled via the `TEST_ENV` variable (defaults to `dev`).

1. Copy `.env.example` to `.env.dev`, `.env.staging`, or `.env.prod`
2. Fill in the values for your environment
3. Run tests with: `npm run test:dev` or `npm run test:staging`

## Adding a New Page Object

1. Create `src/pages/my-page.page.ts`
2. Extend `BasePage`
3. Define locators as private readonly properties
4. Add action methods

```typescript
import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class MyPage extends BasePage {
  private readonly myButton: Locator;

  constructor(page: Page) {
    super(page);
    this.myButton = page.locator('#my-button');
  }

  async clickMyButton(): Promise<void> {
    await this.clickElement(this.myButton);
  }
}
```

## Adding a New Test

1. Create `tests/e2e/my-feature.spec.ts`
2. Import from the centralized fixtures

```typescript
import { test, expect } from '../../src/fixtures';
import { MyPage } from '../../src/pages/my-page.page';

test.describe('My Feature', () => {
  test('should work correctly', async ({ page }) => {
    const myPage = new MyPage(page);
    await myPage.navigate('/my-path');
    // assertions...
  });
});
```

## Reporting

- **HTML Report**: Generated after every run at `reports/html/`. Open with `npm run report:html`
- **Allure Report**: Generated at `reports/allure-results/`. Open with `npm run report:allure`
- **Traces**: Captured on first retry. View in Playwright Trace Viewer.
- **Screenshots**: Captured on failure. Saved to `test-results/`.

## Visual Regression

Visual tests are tagged with `@visual`. To update baselines:

```bash
npm run test:visual:update
```

Baselines are stored alongside the test files in `tests/visual/` and should be committed to version control.
