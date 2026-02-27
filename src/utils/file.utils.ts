import * as fs from 'fs';
import * as path from 'path';
import { logger } from './logger';

/**
 * Verifies that a downloaded file exists at the given path.
 */
export const verifyFileDownloaded = (filePath: string): boolean => {
  const exists = fs.existsSync(filePath);
  if (exists) {
    logger.info(`File verified: ${filePath}`);
  } else {
    logger.error(`File not found: ${filePath}`);
  }
  return exists;
};

/**
 * Gets the file size in bytes.
 */
export const getFileSize = (filePath: string): number => {
  const stats = fs.statSync(filePath);
  return stats.size;
};

/**
 * Resolves an upload file path relative to the test-data directory.
 */
export const resolveUploadPath = (fileName: string): string => {
  return path.resolve(process.cwd(), 'src', 'data', 'test-data', 'uploads', fileName);
};

/**
 * Creates a directory if it doesn't exist.
 */
export const ensureDirectoryExists = (dirPath: string): void => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    logger.info(`Directory created: ${dirPath}`);
  }
};

/**
 * Waits for a file to appear at the specified path.
 */
export const waitForFile = async (filePath: string, timeoutMs = 30000): Promise<boolean> => {
  const startTime = Date.now();
  while (Date.now() - startTime < timeoutMs) {
    if (fs.existsSync(filePath)) {
      return true;
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  return false;
};

/**
 * Reads file content as string.
 */
export const readFileContent = (filePath: string): string => {
  return fs.readFileSync(filePath, 'utf-8');
};

/**
 * Cleans up a directory by removing all files inside it.
 */
export const cleanDirectory = (dirPath: string): void => {
  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath);
    for (const file of files) {
      const fullPath = path.join(dirPath, file);
      const stat = fs.statSync(fullPath);
      if (stat.isFile()) {
        fs.unlinkSync(fullPath);
      }
    }
    logger.info(`Cleaned directory: ${dirPath}`);
  }
};
