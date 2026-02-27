import * as fs from 'fs';
import * as path from 'path';

export const loadJsonData = <T>(filePath: string): T => {
  const absolutePath = path.isAbsolute(filePath)
    ? filePath
    : path.resolve(process.cwd(), filePath);

  const rawData = fs.readFileSync(absolutePath, 'utf-8');
  return JSON.parse(rawData) as T;
};

export const loadCsvData = (filePath: string): Record<string, string>[] => {
  const absolutePath = path.isAbsolute(filePath)
    ? filePath
    : path.resolve(process.cwd(), filePath);

  const rawData = fs.readFileSync(absolutePath, 'utf-8');
  const lines = rawData.trim().split('\n');

  if (lines.length < 2) {
    return [];
  }

  const headers = lines[0].split(',').map((h) => h.trim());

  return lines.slice(1).map((line) => {
    const values = line.split(',').map((v) => v.trim());
    const row: Record<string, string> = {};
    headers.forEach((header, index) => {
      row[header] = values[index] ?? '';
    });
    return row;
  });
};

export const loadTestData = <T>(relativePath: string): T => {
  return loadJsonData<T>(path.join('src', 'data', 'test-data', relativePath));
};
