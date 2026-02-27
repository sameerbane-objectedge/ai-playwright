import * as dotenv from 'dotenv';
import * as path from 'path';
import type { EnvironmentConfig } from '../types/env.types';

const getEnvironment = (): string => {
  return process.env.TEST_ENV || 'dev';
};

const loadEnvironmentConfig = (): EnvironmentConfig => {
  const env = getEnvironment();
  const envFilePath = path.resolve(process.cwd(), `.env.${env}`);

  dotenv.config({ path: envFilePath });

  const config: EnvironmentConfig = {
    baseUrl: process.env.BASE_URL || 'https://demo.applitools.com/',
    apiBaseUrl: process.env.API_BASE_URL || 'https://demo.applitools.com/api',
    users: {
      admin: {
        username: process.env.ADMIN_USERNAME || 'admin',
        password: process.env.ADMIN_PASSWORD || 'admin123',
      },
      user: {
        username: process.env.USER_USERNAME || 'user',
        password: process.env.USER_PASSWORD || 'user123',
      },
    },
    timeout: {
      default: Number(process.env.DEFAULT_TIMEOUT) || 30000,
      navigation: Number(process.env.NAVIGATION_TIMEOUT) || 60000,
    },
    environment: env,
  };

  return config;
};

export const envConfig = loadEnvironmentConfig();
export { getEnvironment };
