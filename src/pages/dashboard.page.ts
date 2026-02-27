import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { logger } from '../utils/logger';

export class DashboardPage extends BasePage {
  // Locators
  private readonly loggedUserElement: Locator;
  private readonly balanceElements: Locator;
  private readonly transactionTable: Locator;
  private readonly menuItems: Locator;
  private readonly topBar: Locator;
  private readonly contentArea: Locator;

  constructor(page: Page) {
    super(page);
    this.loggedUserElement = page.locator('.logged-user-name');
    this.balanceElements = page.locator('.balance-value');
    this.transactionTable = page.locator('.table-responsive table.table');
    this.menuItems = page.locator('.menu-w a');
    this.topBar = page.locator('.top-bar');
    this.contentArea = page.locator('.content-w');
  }

  async navigate(): Promise<void> {
    logger.info('Navigating to dashboard');
    await super.navigate('/app.html');
  }

  async isLoaded(): Promise<boolean> {
    logger.info('Checking if dashboard is loaded');
    await this.waitForPageLoad();
    return this.isVisible(this.contentArea);
  }

  async getWelcomeText(): Promise<string> {
    return this.getText(this.loggedUserElement);
  }

  async getAccountBalances(): Promise<string[]> {
    const count = await this.balanceElements.count();
    const balances: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await this.balanceElements.nth(i).textContent();
      balances.push(text?.trim() ?? '');
    }
    return balances;
  }

  async isTransactionTableVisible(): Promise<boolean> {
    return this.isVisible(this.transactionTable);
  }

  async getTransactionRowCount(): Promise<number> {
    const rows = this.transactionTable.locator('tbody tr');
    return rows.count();
  }

  async getMenuItemCount(): Promise<number> {
    return this.menuItems.count();
  }

  async isTopBarVisible(): Promise<boolean> {
    return this.isVisible(this.topBar);
  }
}
