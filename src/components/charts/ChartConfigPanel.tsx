import React from 'react';
import {
  BarChart3,
  LineChart as LineIcon,
  PieChart as PieIcon,
  ScatterChart as ScatterIcon,
  AreaChart as AreaIcon,
  BarChart2,
  Settings2,
} from 'lucide-react';
import useStore from '../../store/useStore';
import { THEME_NAMES } from '../../utils/chartThemes';
import type { ChartConfig, ChartType, AggregationType, ScaleType } from '../../types';

const CHART_TYPE_OPTIONS: { type: ChartType; label: string; icon: React.ReactNode }[] = [
  { type: 'bar', label: 'Bar', icon: <BarChart3 className="w-4 h-4" /> },
  { type: 'line', label: 'Line', icon: <LineIcon className="w-4 h-4" /> },
  { type: 'pie', label: 'Pie', icon: <PieIcon className="w-4 h-4" /> },
  { type: 'scatter', label: 'Scatter', icon: <ScatterIcon className="w-4 h-4" /> },
  { type: 'area', label: 'Area', icon: <AreaIcon className="w-4 h-4" /> },
  { type: 'histogram', label: 'Histogram', icon: <BarChart2 className="w-4 h-4" /> },
];

const AGG_OPTIONS: AggregationType[] = ['sum', 'average', 'count', 'min', 'max', 'none'];

interface Props {
  config: ChartConfig;
}

export default function ChartConfigPanel({ config }: Props) {
  const dataset = useStore((s) => s.dataset);
  const updateChart = useStore((s) => s.updateChart);

  if (!dataset) return null;

  const numericCols = dataset.columns.filter((c) => c.type === 'numeric');
  const allCols = dataset.columns;
  const catCols = dataset.columns.filter((c) => c.type === 'categorical');

  const update = (updates: Partial<ChartConfig>) => updateChart(config.id, updates);

  return (
    <div className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Settings2 className="w-4 h-4" />
        Chart Settings
      </div>

      <div>
        <label className="text-xs font-medium text-slate-500 mb-1 block">Title</label>
        <input
          type="text"
          value={config.title}
          onChange={(e) => update({ title: e.target.value })}
          className="w-full text-sm px-3 py-1.5 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-400"
        />
      </div>

      <div>
        <label className="text-xs font-medium text-slate-500 mb-1.5 block">Chart Type</label>
        <div className="grid grid-cols-3 gap-1.5">
          {CHART_TYPE_OPTIONS.map(({ type, label, icon }) => (
            <button
              key={type}
              onClick={() => update({ type })}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                config.type === type
                  ? 'bg-primary-100 text-primary-700 ring-1 ring-primary-300'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">X-Axis</label>
          <select
            value={config.xAxis}
            onChange={(e) => update({ xAxis: e.target.value })}
            className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-400"
          >
            {allCols.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">Y-Axis</label>
          <select
            value={config.yAxis}
            onChange={(e) => update({ yAxis: e.target.value })}
            className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-400"
            disabled={config.type === 'histogram'}
          >
            {(config.type === 'scatter' ? numericCols : allCols).map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {config.type !== 'scatter' && config.type !== 'histogram' && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Aggregation</label>
            <select
              value={config.aggregation}
              onChange={(e) => update({ aggregation: e.target.value as AggregationType })}
              className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              {AGG_OPTIONS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 mb-1 block">Group By</label>
            <select
              value={config.groupBy ?? ''}
              onChange={(e) => update({ groupBy: e.target.value || undefined })}
              className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              <option value="">None</option>
              {catCols.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">X Label</label>
          <input
            type="text"
            value={config.xLabel ?? ''}
            onChange={(e) => update({ xLabel: e.target.value })}
            placeholder="Auto"
            className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-400"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">Y Label</label>
          <input
            type="text"
            value={config.yLabel ?? ''}
            onChange={(e) => update({ yLabel: e.target.value })}
            placeholder="Auto"
            className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-400"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-slate-500 mb-1.5 block">Color Theme</label>
        <div className="flex flex-wrap gap-1.5">
          {THEME_NAMES.map((name) => (
            <button
              key={name}
              onClick={() => update({ colorTheme: name })}
              className={`px-2.5 py-1 rounded-md text-[10px] font-medium capitalize transition-all ${
                config.colorTheme === name
                  ? 'bg-primary-100 text-primary-700 ring-1 ring-primary-300'
                  : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={config.showLegend}
            onChange={(e) => update({ showLegend: e.target.checked })}
            className="rounded border-slate-300 text-primary-500 focus:ring-primary-400"
          />
          Legend
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={config.showGridlines}
            onChange={(e) => update({ showGridlines: e.target.checked })}
            className="rounded border-slate-300 text-primary-500 focus:ring-primary-400"
          />
          Gridlines
        </label>
        {(config.type === 'bar' || config.type === 'area') && (
          <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={config.stacked}
              onChange={(e) => update({ stacked: e.target.checked })}
              className="rounded border-slate-300 text-primary-500 focus:ring-primary-400"
            />
            Stacked
          </label>
        )}
      </div>

      {config.type !== 'pie' && config.type !== 'histogram' && (
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">Y Scale</label>
          <div className="flex gap-2">
            {(['linear', 'log'] as ScaleType[]).map((s) => (
              <button
                key={s}
                onClick={() => update({ scaleType: s })}
                className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-all ${
                  config.scaleType === s
                    ? 'bg-primary-100 text-primary-700 ring-1 ring-primary-300'
                    : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
