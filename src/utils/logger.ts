type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

const LOG_COLORS: Record<LogLevel, string> = {
  DEBUG: '\x1b[36m',  // Cyan
  INFO: '\x1b[32m',   // Green
  WARN: '\x1b[33m',   // Yellow
  ERROR: '\x1b[31m',  // Red
};

const RESET = '\x1b[0m';

const formatTimestamp = (): string => {
  return new Date().toISOString();
};

const formatMessage = (level: LogLevel, message: string): string => {
  const color = LOG_COLORS[level];
  return `${color}[${formatTimestamp()}] [${level}]${RESET} ${message}`;
};

const log = (level: LogLevel, message: string, ...args: unknown[]): void => {
  const formatted = formatMessage(level, message);

  switch (level) {
    case 'DEBUG':
      console.debug(formatted, ...args);
      break;
    case 'INFO':
      console.info(formatted, ...args);
      break;
    case 'WARN':
      console.warn(formatted, ...args);
      break;
    case 'ERROR':
      console.error(formatted, ...args);
      break;
  }
};

export const logger = {
  debug: (message: string, ...args: unknown[]): void => log('DEBUG', message, ...args),
  info: (message: string, ...args: unknown[]): void => log('INFO', message, ...args),
  warn: (message: string, ...args: unknown[]): void => log('WARN', message, ...args),
  error: (message: string, ...args: unknown[]): void => log('ERROR', message, ...args),
};
