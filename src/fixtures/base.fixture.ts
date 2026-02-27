import { test as base, type Page, type BrowserContext } from '@playwright/test';
import type { EnvironmentConfig } from '../types/env.types';
import { envConfig } from '../config/environment';

export interface BaseFixtures {
  envConfig: EnvironmentConfig;
}

export const test = base.extend<BaseFixtures>({
  envConfig: async ({}, use) => {
    await use(envConfig);
  },
});

export { expect } from '@playwright/test';
