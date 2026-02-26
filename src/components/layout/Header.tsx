import React, { useRef } from 'react';
import {
  Database,
  Upload,
  Download,
  FolderOpen,
  Plus,
  PanelLeftClose,
  PanelLeft,
} from 'lucide-react';
import useStore from '../../store/useStore';
import { downloadJson, readFileAsText } from '../../utils/exportUtils';

export default function Header() {
  const dataset = useStore((s) => s.dataset);
  const clearDataset = useStore((s) => s.clearDataset);
  const addChart = useStore((s) => s.addChart);
  const charts = useStore((s) => s.charts);
  const filters = useStore((s) => s.filters);
  const loadDashboard = useStore((s) => s.loadDashboard);
  const sidebarOpen = useStore((s) => s.sidebarOpen);
  const setSidebarOpen = useStore((s) => s.setSidebarOpen);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleExportConfig = () => {
    const config = { charts, filters, version: 1 };
    downloadJson(config, 'dashboard-config.json');
  };

  const handleImportConfig = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await readFileAsText(file);
    loadDashboard(text);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <header className="h-14 bg-white border-b border-border flex items-center justify-between px-4 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        {dataset && (
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="w-4 h-4" />
            ) : (
              <PanelLeft className="w-4 h-4" />
            )}
          </button>
        )}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary-500 text-white flex items-center justify-center">
            <Database className="w-4 h-4" />
          </div>
          <span className="font-bold text-slate-800 text-sm">DataViz</span>
        </div>
        {dataset && (
          <div className="hidden sm:flex items-center gap-1.5 ml-2 text-xs text-slate-400">
            <span className="text-slate-300">/</span>
            <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-medium">
              {dataset.name}
            </span>
            <span className="text-slate-300">·</span>
            <span>{dataset.rows.length.toLocaleString()} rows</span>
            <span className="text-slate-300">·</span>
            <span>{dataset.columns.length} columns</span>
          </div>
        )}
      </div>

      {dataset && (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => addChart()}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-500 text-white rounded-lg text-xs font-medium hover:bg-primary-600 transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add Chart</span>
          </button>

          <button
            onClick={handleExportConfig}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            title="Export dashboard config"
          >
            <Download className="w-4 h-4" />
          </button>

          <label
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            title="Import dashboard config"
          >
            <FolderOpen className="w-4 h-4" />
            <input
              ref={fileRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImportConfig}
            />
          </label>

          <button
            onClick={clearDataset}
            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="New dataset"
          >
            <Upload className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
