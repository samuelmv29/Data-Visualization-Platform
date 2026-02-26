import React from 'react';
import { BarChart3, Plus } from 'lucide-react';
import useStore from '../../store/useStore';
import ChartCard from '../charts/ChartCard';

export default function Dashboard() {
  const charts = useStore((s) => s.charts);
  const addChart = useStore((s) => s.addChart);

  if (charts.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center space-y-4 max-w-md">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 text-slate-400">
            <BarChart3 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-semibold text-slate-700">No charts yet</h2>
          <p className="text-sm text-slate-400">
            Add a chart to start visualizing your data. Use filters on the left to
            narrow down the dataset, then create charts to explore patterns and insights.
          </p>
          <button
            onClick={() => addChart()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl text-sm font-medium hover:bg-primary-600 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add Your First Chart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 max-w-[1600px] mx-auto">
        {charts.map((chart) => (
          <ChartCard key={chart.id} config={chart} />
        ))}
      </div>
    </div>
  );
}
