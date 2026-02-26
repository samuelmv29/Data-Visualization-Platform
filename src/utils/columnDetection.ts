import type { ColumnInfo, ColumnType, DataRow } from '../types';

const DATE_PATTERNS = [
  /^\d{4}-\d{2}-\d{2}$/,
  /^\d{2}\/\d{2}\/\d{4}$/,
  /^\d{2}-\d{2}-\d{4}$/,
  /^\d{4}\/\d{2}\/\d{2}$/,
  /^\d{4}-\d{2}-\d{2}T/,
];

function looksLikeDate(value: string): boolean {
  return DATE_PATTERNS.some((p) => p.test(value.trim()));
}

function detectType(values: (string | number | null)[]): ColumnType {
  const nonNull = values.filter((v) => v !== null && v !== '') as (string | number)[];
  if (nonNull.length === 0) return 'categorical';

  const sample = nonNull.slice(0, 200);

  const dateCount = sample.filter(
    (v) => typeof v === 'string' && looksLikeDate(v),
  ).length;
  if (dateCount / sample.length > 0.7) return 'date';

  const numericCount = sample.filter((v) => {
    if (typeof v === 'number') return true;
    const n = Number(v);
    return !isNaN(n) && String(v).trim() !== '';
  }).length;
  if (numericCount / sample.length > 0.8) return 'numeric';

  return 'categorical';
}

export function analyzeColumns(rows: DataRow[]): ColumnInfo[] {
  if (rows.length === 0) return [];
  const keys = Object.keys(rows[0]);

  return keys.map((name) => {
    const values = rows.map((r) => r[name] ?? null);
    const type = detectType(values);

    const info: ColumnInfo = { name, type };

    if (type === 'numeric') {
      const nums = values
        .map((v) => (typeof v === 'number' ? v : Number(v)))
        .filter((n) => !isNaN(n));
      info.min = Math.min(...nums);
      info.max = Math.max(...nums);
    }

    if (type === 'categorical') {
      const unique = [...new Set(values.map(String))].slice(0, 500);
      info.uniqueValues = unique;
    }

    if (type === 'date') {
      const dates = values
        .filter((v) => v !== null && v !== '')
        .map((v) => new Date(String(v)).getTime())
        .filter((t) => !isNaN(t))
        .sort((a, b) => a - b);
      if (dates.length > 0) {
        info.minDate = new Date(dates[0]).toISOString().slice(0, 10);
        info.maxDate = new Date(dates[dates.length - 1]).toISOString().slice(0, 10);
      }
    }

    return info;
  });
}
