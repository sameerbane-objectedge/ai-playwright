import { test, expect } from '../../src/fixtures';
import { LoginPage } from '../../src/pages/login.page';

test.describe('Login Page — Visual Regression @visual', () => {
  test('should match login page screenshot — desktop', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.waitForPageLoad();

    await expect(page).toHaveScreenshot('login-page-desktop.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('should match login page screenshot — tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.waitForPageLoad();

    await expect(page).toHaveScreenshot('login-page-tablet.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('should match login page screenshot — mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.waitForPageLoad();

    await expect(page).toHaveScreenshot('login-page-mobile.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('should match login page with filled fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.waitForPageLoad();

    await loginPage.login('testuser', 'testpass');

    await expect(page).toHaveScreenshot('login-page-filled.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });
});
