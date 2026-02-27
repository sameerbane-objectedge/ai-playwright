import { type Page, type Locator } from '@playwright/test';
import { logger } from '../utils/logger';
import type { NavigationOptions, ScreenshotOptions } from '../types/page.types';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path = '/', options?: NavigationOptions): Promise<void> {
    logger.info(`Navigating to: ${path}`);
    await this.page.goto(path, {
      waitUntil: options?.waitUntil ?? 'domcontentloaded',
      timeout: options?.timeout,
    });
  }

  async clickElement(locator: Locator): Promise<void> {
    logger.info(`Clicking element: ${locator}`);
    await locator.click();
  }

  async fillField(locator: Locator, value: string): Promise<void> {
    logger.info(`Filling field: ${locator} with value: ${value.replace(/./g, '*')}`);
    await locator.clear();
    await locator.fill(value);
  }

  async getText(locator: Locator): Promise<string> {
    const text = await locator.textContent();
    return text?.trim() ?? '';
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async waitForPageLoad(): Promise<void> {
    logger.info('Waiting for page load...');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async waitForNetworkIdle(): Promise<void> {
    logger.info('Waiting for network idle...');
    await this.page.waitForLoadState('networkidle');
  }

  async takeScreenshot(name: string, options?: ScreenshotOptions): Promise<Buffer> {
    logger.info(`Taking screenshot: ${name}`);
    return await this.page.screenshot({
      fullPage: options?.fullPage ?? true,
      path: options?.path ?? `reports/screenshots/${name}.png`,
      type: options?.type ?? 'png',
    });
  }

  getByTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  getByRole(role: Parameters<Page['getByRole']>[0], options?: Parameters<Page['getByRole']>[1]): Locator {
    return this.page.getByRole(role, options);
  }

  getByText(text: string | RegExp, options?: { exact?: boolean }): Locator {
    return this.page.getByText(text, options);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
