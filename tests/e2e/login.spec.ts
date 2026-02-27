import { test, expect } from '../../src/fixtures';
import { LoginPage } from '../../src/pages/login.page';
import { DashboardPage } from '../../src/pages/dashboard.page';
import { loadTestData } from '../../src/data/data.loader';
import type { LoginTestData } from '../../src/types/test-data.types';

// Load test data for data-driven tests
const loginTestData = loadTestData<LoginTestData[]>('login.data.json');

test.describe('Login Page — Functional Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('should display login page correctly', async ({ page }) => {
    await expect(await loginPage.isLoginPageVisible()).toBe(true);
    // Wait for logo image to render (may be slow-loading)
    await expect(page.locator('.logo-w a img')).toBeVisible({ timeout: 10000 });
  });

  test('should login successfully with valid credentials', async ({ page, envConfig }) => {
    const { username, password } = envConfig.users.admin;
    await loginPage.login(username, password);

    const dashboardPage = new DashboardPage(page);
    await expect(await dashboardPage.isLoaded()).toBe(true);
  });

  test('should maintain empty fields on page load', async () => {
    const usernameValue = await loginPage.getUsernameValue();
    const passwordValue = await loginPage.getPasswordValue();
    expect(usernameValue).toBe('');
    expect(passwordValue).toBe('');
  });
});

test.describe('Login Page — Data-Driven Tests', () => {
  for (const data of loginTestData) {
    test(`${data.description}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigate();
      await loginPage.login(data.username, data.password);

      if (data.expectedResult === 'success') {
        // Successful login should navigate away from login page
        const dashboardPage = new DashboardPage(page);
        await expect(await dashboardPage.isLoaded()).toBe(true);
      } else {
        // Failed login should show error or remain on login page
        await expect(await loginPage.isLoginPageVisible()).toBe(true);
      }
    });
  }
});

test.describe('Login Page — Role-Based Tests', () => {
  test('admin should access dashboard after login', async ({ adminPage }) => {
    const dashboardPage = new DashboardPage(adminPage);
    await dashboardPage.navigate();
    await expect(await dashboardPage.isLoaded()).toBe(true);
    await expect(await dashboardPage.isTransactionTableVisible()).toBe(true);
  });

  test('standard user should access dashboard after login', async ({ userPage }) => {
    const dashboardPage = new DashboardPage(userPage);
    await dashboardPage.navigate();
    await expect(await dashboardPage.isLoaded()).toBe(true);
  });
});

test.describe('Login Page — Security Tests', () => {
  /**
   * NOTE: demo.applitools.com accepts any credentials and always navigates to the dashboard.
   * These tests verify the app doesn't crash with malicious input.
   * In a real app, replace assertions with: expect login page to remain visible.
   */
  test('should handle SQL injection input without crashing', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login("' OR 1=1 --", "' OR 1=1 --");

    // Demo app navigates to dashboard — verify it doesn't crash
    const dashboardPage = new DashboardPage(page);
    await expect(await dashboardPage.isLoaded()).toBe(true);
  });

  test('should handle XSS input without crashing', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('<script>alert("xss")</script>', 'password');

    // Demo app navigates to dashboard — verify it doesn't crash
    const dashboardPage = new DashboardPage(page);
    await expect(await dashboardPage.isLoaded()).toBe(true);
  });
});
