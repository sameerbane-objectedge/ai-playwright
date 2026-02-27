import { test, expect } from '../../src/fixtures';
import { DashboardPage } from '../../src/pages/dashboard.page';
import { LoginPage } from '../../src/pages/login.page';

test.describe('Dashboard Page — Authenticated Tests', () => {
  test('should load dashboard after login', async ({ page, envConfig }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(envConfig.users.admin.username, envConfig.users.admin.password);

    const dashboardPage = new DashboardPage(page);
    await expect(await dashboardPage.isLoaded()).toBe(true);
  });

  test('should display user name on dashboard', async ({ page, envConfig }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(envConfig.users.admin.username, envConfig.users.admin.password);

    const dashboardPage = new DashboardPage(page);
    await dashboardPage.waitForPageLoad();
    const welcomeText = await dashboardPage.getWelcomeText();
    expect(welcomeText).toBeTruthy();
  });

  test('should display account balances', async ({ page, envConfig }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(envConfig.users.admin.username, envConfig.users.admin.password);

    const dashboardPage = new DashboardPage(page);
    await dashboardPage.waitForPageLoad();
    const balances = await dashboardPage.getAccountBalances();
    expect(balances.length).toBeGreaterThan(0);
  });

  test('should show transaction table', async ({ page, envConfig }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(envConfig.users.admin.username, envConfig.users.admin.password);

    const dashboardPage = new DashboardPage(page);
    await dashboardPage.waitForPageLoad();
    await expect(await dashboardPage.isTransactionTableVisible()).toBe(true);

    const rowCount = await dashboardPage.getTransactionRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('should display top navigation bar', async ({ page, envConfig }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(envConfig.users.admin.username, envConfig.users.admin.password);

    const dashboardPage = new DashboardPage(page);
    await dashboardPage.waitForPageLoad();
    await expect(await dashboardPage.isTopBarVisible()).toBe(true);
  });

  test('should display menu items', async ({ page, envConfig }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(envConfig.users.admin.username, envConfig.users.admin.password);

    const dashboardPage = new DashboardPage(page);
    await dashboardPage.waitForPageLoad();
    const menuCount = await dashboardPage.getMenuItemCount();
    expect(menuCount).toBeGreaterThan(0);
  });
});
