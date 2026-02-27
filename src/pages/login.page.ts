import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { logger } from '../utils/logger';

export class LoginPage extends BasePage {
  // Locators
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly rememberMeCheckbox: Locator;
  private readonly loginForm: Locator;
  private readonly logo: Locator;
  private readonly alertWarning: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#log-in');
    this.rememberMeCheckbox = page.locator('.form-check-input');
    this.loginForm = page.locator('.auth-box-w');
    this.logo = page.locator('.logo-w a img');
    this.alertWarning = page.locator('.alert-warning');
  }

  async navigate(): Promise<void> {
    logger.info('Navigating to login page');
    await super.navigate('/');
  }

  async login(username: string, password: string): Promise<void> {
    logger.info(`Attempting login with username: ${username}`);
    await this.fillField(this.usernameInput, username);
    await this.fillField(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  async loginWithRememberMe(username: string, password: string): Promise<void> {
    logger.info('Attempting login with Remember Me checked');
    await this.fillField(this.usernameInput, username);
    await this.fillField(this.passwordInput, password);
    await this.rememberMeCheckbox.check();
    await this.clickElement(this.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    return this.getText(this.alertWarning);
  }

  async isLoginPageVisible(): Promise<boolean> {
    return this.isVisible(this.loginForm);
  }

  async isLogoVisible(): Promise<boolean> {
    return this.isVisible(this.logo);
  }

  async getUsernameValue(): Promise<string> {
    return (await this.usernameInput.inputValue()) ?? '';
  }

  async getPasswordValue(): Promise<string> {
    return (await this.passwordInput.inputValue()) ?? '';
  }

  async isRememberMeChecked(): Promise<boolean> {
    return this.rememberMeCheckbox.isChecked();
  }
}
