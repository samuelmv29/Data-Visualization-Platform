import { create } from 'zustand';
import type {
  Dataset,
  Filter,
  ChartConfig,
  SortConfig,
  AppView,
  DataRow,
} from '../types';
import { v4 as uuidv4 } from 'uuid';

interface AppState {
  view: AppView;
  dataset: Dataset | null;
  filters: Filter[];
  charts: ChartConfig[];
  sortConfig: SortConfig | null;
  previewPage: number;
  previewPageSize: number;
  sidebarOpen: boolean;

  setView: (view: AppView) => void;
  setDataset: (dataset: Dataset) => void;
  clearDataset: () => void;

  addFilter: (filter: Filter) => void;
  updateFilter: (index: number, filter: Filter) => void;
  removeFilter: (index: number) => void;
  clearFilters: () => void;

  addChart: (partial?: Partial<ChartConfig>) => void;
  updateChart: (id: string, updates: Partial<ChartConfig>) => void;
  removeChart: (id: string) => void;
  duplicateChart: (id: string) => void;

  setSortConfig: (config: SortConfig | null) => void;
  setPreviewPage: (page: number) => void;
  setSidebarOpen: (open: boolean) => void;

  saveDashboard: () => string;
  loadDashboard: (json: string) => void;
}

const useStore = create<AppState>((set, get) => ({
  view: 'upload',
  dataset: null,
  filters: [],
  charts: [],
  sortConfig: null,
  previewPage: 0,
  previewPageSize: 50,
  sidebarOpen: true,

  setView: (view) => set({ view }),

  setDataset: (dataset) =>
    set({
      dataset,
      view: 'explore',
      filters: [],
      charts: [],
      sortConfig: null,
      previewPage: 0,
    }),

  clearDataset: () =>
    set({
      dataset: null,
      view: 'upload',
      filters: [],
      charts: [],
      sortConfig: null,
      previewPage: 0,
    }),

  addFilter: (filter) =>
    set((s) => ({ filters: [...s.filters, filter], previewPage: 0 })),

  updateFilter: (index, filter) =>
    set((s) => {
      const filters = [...s.filters];
      filters[index] = filter;
      return { filters, previewPage: 0 };
    }),

  removeFilter: (index) =>
    set((s) => ({
      filters: s.filters.filter((_, i) => i !== index),
      previewPage: 0,
    })),

  clearFilters: () => set({ filters: [], previewPage: 0 }),

  addChart: (partial) => {
    const ds = get().dataset;
    const numericCols =
      ds?.columns.filter((c) => c.type === 'numeric').map((c) => c.name) ?? [];
    const catCols =
      ds?.columns
        .filter((c) => c.type === 'categorical')
        .map((c) => c.name) ?? [];

    const defaultX = catCols[0] ?? ds?.columns[0]?.name ?? '';
    const defaultY = numericCols[0] ?? ds?.columns[1]?.name ?? '';

    const chart: ChartConfig = {
      id: uuidv4(),
      type: 'bar',
      title: 'New Chart',
      xAxis: defaultX,
      yAxis: defaultY,
      aggregation: 'sum',
      colorTheme: 'default',
      showLegend: true,
      showGridlines: true,
      stacked: false,
      scaleType: 'linear',
      ...partial,
    };
    set((s) => ({ charts: [...s.charts, chart] }));
  },

  updateChart: (id, updates) =>
    set((s) => ({
      charts: s.charts.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    })),

  removeChart: (id) =>
    set((s) => ({ charts: s.charts.filter((c) => c.id !== id) })),

  duplicateChart: (id) =>
    set((s) => {
      const chart = s.charts.find((c) => c.id === id);
      if (!chart) return s;
      return {
        charts: [
          ...s.charts,
          { ...chart, id: uuidv4(), title: `${chart.title} (copy)` },
        ],
      };
    }),

  setSortConfig: (config) => set({ sortConfig: config }),
  setPreviewPage: (page) => set({ previewPage: page }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  saveDashboard: () => {
    const { charts, filters } = get();
    const config = { charts, filters, version: 1 };
    const json = JSON.stringify(config, null, 2);
    localStorage.setItem('dataviz-dashboard', json);
    return json;
  },

  loadDashboard: (json: string) => {
    try {
      const config = JSON.parse(json);
      if (config.charts) set({ charts: config.charts });
      if (config.filters) set({ filters: config.filters });
    } catch {
      console.error('Failed to parse dashboard config');
    }
  },
}));

export default useStore;
