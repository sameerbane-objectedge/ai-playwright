import { type Page, type BrowserContext } from '@playwright/test';
import { test as baseTest } from './base.fixture';
import { envConfig } from '../config/environment';
import { LoginPage } from '../pages/login.page';
import * as path from 'path';
import * as fs from 'fs';

const AUTH_DIR = path.resolve(process.cwd(), 'auth');

export interface AuthFixtures {
  adminPage: Page;
  userPage: Page;
}

const ensureAuthDir = (): void => {
  if (!fs.existsSync(AUTH_DIR)) {
    fs.mkdirSync(AUTH_DIR, { recursive: true });
  }
};

const authenticateRole = async (
  browser: import('@playwright/test').Browser,
  role: 'admin' | 'user',
): Promise<void> => {
  ensureAuthDir();
  const stateFile = path.join(AUTH_DIR, `${role}.state.json`);

  // Skip if state already exists and is fresh (less than 1 hour old)
  if (fs.existsSync(stateFile)) {
    const stats = fs.statSync(stateFile);
    const ageMs = Date.now() - stats.mtimeMs;
    if (ageMs < 3600000) {
      return;
    }
  }

  const context = await browser.newContext();
  const page = await context.newPage();
  const loginPage = new LoginPage(page);

  const credentials = envConfig.users[role];
  await loginPage.navigate();
  await loginPage.login(credentials.username, credentials.password);
  await page.waitForURL('**/app**', { timeout: envConfig.timeout.navigation });

  await context.storageState({ path: stateFile });
  await context.close();
};

export const test = baseTest.extend<AuthFixtures>({
  adminPage: async ({ browser }, use) => {
    await authenticateRole(browser, 'admin');
    const context = await browser.newContext({
      storageState: path.join(AUTH_DIR, 'admin.state.json'),
    });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  userPage: async ({ browser }, use) => {
    await authenticateRole(browser, 'user');
    const context = await browser.newContext({
      storageState: path.join(AUTH_DIR, 'user.state.json'),
    });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});
