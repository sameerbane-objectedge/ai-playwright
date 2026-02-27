import { type Locator, type Page } from '@playwright/test';

export interface PageLocators {
  readonly [key: string]: Locator;
}

export interface NavigationOptions {
  readonly waitUntil?: 'load' | 'domcontentloaded' | 'networkidle' | 'commit';
  readonly timeout?: number;
}

export interface ScreenshotOptions {
  readonly fullPage?: boolean;
  readonly path?: string;
  readonly type?: 'png' | 'jpeg';
}

export type PageFactory<T> = (page: Page) => T;
