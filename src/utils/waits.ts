import { logger } from './logger';

/**
 * Retries an async action up to `maxRetries` times with a delay between attempts.
 */
export const retryAction = async <T>(
  action: () => Promise<T>,
  maxRetries = 3,
  delayMs = 1000,
): Promise<T> => {
  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await action();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      logger.warn(`Attempt ${attempt}/${maxRetries} failed: ${lastError.message}`);

      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }

  throw new Error(`Action failed after ${maxRetries} retries: ${lastError?.message}`);
};

/**
 * Polls a condition function until it returns true, or the timeout expires.
 */
export const pollUntil = async (
  condition: () => Promise<boolean>,
  timeoutMs = 30000,
  intervalMs = 500,
): Promise<void> => {
  const startTime = Date.now();

  while (Date.now() - startTime < timeoutMs) {
    const result = await condition();
    if (result) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  throw new Error(`Polling timed out after ${timeoutMs}ms`);
};

/**
 * Waits for a specified number of milliseconds. Use sparingly — prefer explicit waits.
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
