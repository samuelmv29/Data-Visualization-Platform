export type ColumnType = 'numeric' | 'categorical' | 'date';

export interface ColumnInfo {
  name: string;
  type: ColumnType;
  uniqueValues?: string[];
  min?: number;
  max?: number;
  minDate?: string;
  maxDate?: string;
}

export type AggregationType = 'sum' | 'average' | 'count' | 'min' | 'max' | 'none';

export interface NumericFilter {
  kind: 'numeric';
  column: string;
  min: number;
  max: number;
}

export interface CategoryFilter {
  kind: 'category';
  column: string;
  selected: string[];
}

export interface DateFilter {
  kind: 'date';
  column: string;
  start: string;
  end: string;
}

export interface SearchFilter {
  kind: 'search';
  query: string;
}

export type Filter = NumericFilter | CategoryFilter | DateFilter | SearchFilter;

export type ChartType = 'bar' | 'line' | 'pie' | 'scatter' | 'area' | 'histogram';

export type ScaleType = 'linear' | 'log';

export interface ChartConfig {
  id: string;
  type: ChartType;
  title: string;
  xAxis: string;
  yAxis: string;
  aggregation: AggregationType;
  groupBy?: string;
  colorTheme: string;
  showLegend: boolean;
  showGridlines: boolean;
  stacked: boolean;
  scaleType: ScaleType;
  xLabel?: string;
  yLabel?: string;
}

export type DataRow = Record<string, string | number | null>;

export interface Dataset {
  name: string;
  rows: DataRow[];
  columns: ColumnInfo[];
}

export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  column: string;
  direction: SortDirection;
}

export type AppView = 'upload' | 'explore';
