import { type APIRequestContext } from '@playwright/test';
import { ApiClient } from '../api.client';
import { envConfig } from '../../config/environment';
import { logger } from '../../utils/logger';

interface AuthTokenResponse {
  readonly token: string;
  readonly expiresIn: number;
}

interface CreateUserResponse {
  readonly id: string;
  readonly username: string;
  readonly role: string;
}

export class AuthApi {
  private readonly client: ApiClient;

  constructor(request: APIRequestContext) {
    this.client = new ApiClient(request);
  }

  async getAuthToken(username: string, password: string): Promise<string | null> {
    try {
      logger.info(`Requesting auth token for user: ${username}`);
      const response = await this.client.post<AuthTokenResponse>(
        `${envConfig.apiBaseUrl}/auth/login`,
        {
          data: { username, password },
        },
      );

      if (response.status === 200 && response.data.token) {
        logger.info('Auth token obtained successfully');
        return response.data.token;
      }

      logger.warn(`Auth token request failed with status: ${response.status}`);
      return null;
    } catch (error) {
      logger.error(`Failed to get auth token: ${error}`);
      return null;
    }
  }

  async createTestUser(role: string, username?: string, password?: string): Promise<CreateUserResponse | null> {
    try {
      logger.info(`Creating test user with role: ${role}`);
      const response = await this.client.post<CreateUserResponse>(
        `${envConfig.apiBaseUrl}/users`,
        {
          data: {
            username: username ?? `test-${role}-${Date.now()}`,
            password: password ?? 'TestPass123!',
            role,
          },
        },
      );

      if (response.status === 201) {
        logger.info(`Test user created: ${response.data.username}`);
        return response.data;
      }

      logger.warn(`Create user failed with status: ${response.status}`);
      return null;
    } catch (error) {
      logger.error(`Failed to create test user: ${error}`);
      return null;
    }
  }
}
