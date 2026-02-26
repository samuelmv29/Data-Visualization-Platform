import React, { useRef, useState } from 'react';
import {
  Copy,
  Trash2,
  Download,
  Settings2,
  ChevronDown,
  ChevronUp,
  Image,
} from 'lucide-react';
import useStore from '../../store/useStore';
import { useFilteredData } from '../../hooks/useFilteredData';
import { exportChartAsPng } from '../../utils/exportUtils';
import ChartRenderer from './ChartRenderer';
import ChartConfigPanel from './ChartConfigPanel';
import type { ChartConfig } from '../../types';

interface Props {
  config: ChartConfig;
}

export default function ChartCard({ config }: Props) {
  const removeChart = useStore((s) => s.removeChart);
  const duplicateChart = useStore((s) => s.duplicateChart);
  const filteredData = useFilteredData();
  const chartRef = useRef<HTMLDivElement>(null);
  const [showConfig, setShowConfig] = useState(false);

  const handleExport = () => {
    if (chartRef.current) {
      exportChartAsPng(chartRef.current, `${config.title}.png`);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h3 className="text-sm font-semibold text-slate-700 truncate">{config.title}</h3>
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => setShowConfig(!showConfig)}
            className={`p-1.5 rounded-lg transition-colors ${
              showConfig
                ? 'bg-primary-100 text-primary-600'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
            }`}
            title="Settings"
          >
            <Settings2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleExport}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            title="Export as PNG"
          >
            <Image className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => duplicateChart(config.id)}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            title="Duplicate"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => removeChart(config.id)}
            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Remove"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {showConfig && (
        <div className="border-b border-border">
          <ChartConfigPanel config={config} />
        </div>
      )}

      <div ref={chartRef} className="p-4">
        <ChartRenderer config={config} data={filteredData} />
      </div>
    </div>
  );
}
