import type {
  DataRow,
  Filter,
  SortConfig,
  AggregationType,
} from '../types';

export function applyFilters(rows: DataRow[], filters: Filter[]): DataRow[] {
  return rows.filter((row) =>
    filters.every((f) => {
      switch (f.kind) {
        case 'numeric': {
          const val = Number(row[f.column]);
          if (isNaN(val)) return false;
          return val >= f.min && val <= f.max;
        }
        case 'category': {
          if (f.selected.length === 0) return true;
          return f.selected.includes(String(row[f.column]));
        }
        case 'date': {
          const d = new Date(String(row[f.column])).getTime();
          if (isNaN(d)) return false;
          const start = new Date(f.start).getTime();
          const end = new Date(f.end).getTime();
          return d >= start && d <= end;
        }
        case 'search': {
          if (!f.query) return true;
          const q = f.query.toLowerCase();
          return Object.values(row).some((v) =>
            String(v).toLowerCase().includes(q),
          );
        }
      }
    }),
  );
}

export function sortData(rows: DataRow[], config: SortConfig | null): DataRow[] {
  if (!config) return rows;
  const sorted = [...rows].sort((a, b) => {
    const aVal = a[config.column];
    const bVal = b[config.column];
    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;
    const aNum = Number(aVal);
    const bNum = Number(bVal);
    if (!isNaN(aNum) && !isNaN(bNum)) return aNum - bNum;
    return String(aVal).localeCompare(String(bVal));
  });
  return config.direction === 'desc' ? sorted.reverse() : sorted;
}

export function paginate(
  rows: DataRow[],
  page: number,
  pageSize: number,
): DataRow[] {
  const start = page * pageSize;
  return rows.slice(start, start + pageSize);
}

export function aggregate(
  values: number[],
  type: AggregationType,
): number {
  if (values.length === 0) return 0;
  switch (type) {
    case 'sum':
      return values.reduce((a, b) => a + b, 0);
    case 'average':
      return values.reduce((a, b) => a + b, 0) / values.length;
    case 'count':
      return values.length;
    case 'min':
      return Math.min(...values);
    case 'max':
      return Math.max(...values);
    case 'none':
      return values[0] ?? 0;
  }
}

export interface AggregatedRow {
  [key: string]: string | number;
}

export function aggregateForChart(
  rows: DataRow[],
  xAxis: string,
  yAxis: string,
  aggregation: AggregationType,
  groupBy?: string,
): AggregatedRow[] {
  if (aggregation === 'none' || aggregation === 'count') {
    if (aggregation === 'count') {
      const groups = new Map<string, number>();
      rows.forEach((r) => {
        const key = String(r[xAxis] ?? '');
        groups.set(key, (groups.get(key) ?? 0) + 1);
      });
      return Array.from(groups.entries()).map(([key, count]) => ({
        [xAxis]: key,
        [yAxis]: count,
      }));
    }
    return rows.map((r) => ({
      [xAxis]: r[xAxis] as string | number,
      [yAxis]: Number(r[yAxis]) || 0,
      ...(groupBy ? { [groupBy]: r[groupBy] as string | number } : {}),
    }));
  }

  if (groupBy) {
    const outerGroups = new Map<string, Map<string, number[]>>();
    rows.forEach((r) => {
      const xKey = String(r[xAxis] ?? '');
      const gKey = String(r[groupBy] ?? '');
      if (!outerGroups.has(xKey)) outerGroups.set(xKey, new Map());
      const inner = outerGroups.get(xKey)!;
      if (!inner.has(gKey)) inner.set(gKey, []);
      const val = Number(r[yAxis]);
      if (!isNaN(val)) inner.get(gKey)!.push(val);
    });

    return Array.from(outerGroups.entries()).map(([xKey, inner]) => {
      const row: AggregatedRow = { [xAxis]: xKey };
      inner.forEach((vals, gKey) => {
        row[gKey] = aggregate(vals, aggregation);
      });
      return row;
    });
  }

  const groups = new Map<string, number[]>();
  rows.forEach((r) => {
    const key = String(r[xAxis] ?? '');
    if (!groups.has(key)) groups.set(key, []);
    const val = Number(r[yAxis]);
    if (!isNaN(val)) groups.get(key)!.push(val);
  });

  return Array.from(groups.entries()).map(([key, vals]) => ({
    [xAxis]: key,
    [yAxis]: aggregate(vals, aggregation),
  }));
}

export function buildHistogramData(
  rows: DataRow[],
  column: string,
  bins: number = 20,
): AggregatedRow[] {
  const values = rows
    .map((r) => Number(r[column]))
    .filter((n) => !isNaN(n));

  if (values.length === 0) return [];

  const min = Math.min(...values);
  const max = Math.max(...values);
  const binWidth = (max - min) / bins || 1;

  const buckets = new Array(bins).fill(0);
  values.forEach((v) => {
    const idx = Math.min(Math.floor((v - min) / binWidth), bins - 1);
    buckets[idx]++;
  });

  return buckets.map((count, i) => ({
    range: `${(min + i * binWidth).toFixed(1)}`,
    count,
  }));
}
