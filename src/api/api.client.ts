import { type APIRequestContext, type APIResponse } from '@playwright/test';
import { logger } from '../utils/logger';

interface ApiRequestOptions {
  readonly headers?: Record<string, string>;
  readonly params?: Record<string, string>;
  readonly data?: unknown;
  readonly timeout?: number;
}

interface ApiResponse<T = unknown> {
  readonly status: number;
  readonly statusText: string;
  readonly data: T;
  readonly headers: Record<string, string>;
}

export class ApiClient {
  private readonly request: APIRequestContext;
  private authToken?: string;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  setAuthToken(token: string): void {
    this.authToken = token;
  }

  private getHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }

    return headers;
  }

  private async parseResponse<T>(response: APIResponse): Promise<ApiResponse<T>> {
    let data: T;
    try {
      data = await response.json();
    } catch {
      data = (await response.text()) as unknown as T;
    }

    return {
      status: response.status(),
      statusText: response.statusText(),
      data,
      headers: response.headers(),
    };
  }

  async get<T = unknown>(url: string, options?: ApiRequestOptions): Promise<ApiResponse<T>> {
    logger.info(`API GET: ${url}`);
    const response = await this.request.get(url, {
      headers: this.getHeaders(options?.headers),
      params: options?.params,
      timeout: options?.timeout,
    });
    const result = await this.parseResponse<T>(response);
    logger.info(`API GET ${url} → ${result.status}`);
    return result;
  }

  async post<T = unknown>(url: string, options?: ApiRequestOptions): Promise<ApiResponse<T>> {
    logger.info(`API POST: ${url}`);
    const response = await this.request.post(url, {
      headers: this.getHeaders(options?.headers),
      data: options?.data,
      timeout: options?.timeout,
    });
    const result = await this.parseResponse<T>(response);
    logger.info(`API POST ${url} → ${result.status}`);
    return result;
  }

  async put<T = unknown>(url: string, options?: ApiRequestOptions): Promise<ApiResponse<T>> {
    logger.info(`API PUT: ${url}`);
    const response = await this.request.put(url, {
      headers: this.getHeaders(options?.headers),
      data: options?.data,
      timeout: options?.timeout,
    });
    const result = await this.parseResponse<T>(response);
    logger.info(`API PUT ${url} → ${result.status}`);
    return result;
  }

  async delete<T = unknown>(url: string, options?: ApiRequestOptions): Promise<ApiResponse<T>> {
    logger.info(`API DELETE: ${url}`);
    const response = await this.request.delete(url, {
      headers: this.getHeaders(options?.headers),
      timeout: options?.timeout,
    });
    const result = await this.parseResponse<T>(response);
    logger.info(`API DELETE ${url} → ${result.status}`);
    return result;
  }
}
