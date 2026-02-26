import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Table, BarChart3 } from 'lucide-react';
import FilterPanel from '../filters/FilterPanel';
import DataPreview from '../data/DataPreview';
import useStore from '../../store/useStore';
import { useFilteredData } from '../../hooks/useFilteredData';

export default function Sidebar() {
  const sidebarOpen = useStore((s) => s.sidebarOpen);
  const dataset = useStore((s) => s.dataset);
  const [showPreview, setShowPreview] = useState(true);

  if (!sidebarOpen || !dataset) return null;

  return (
    <aside className="w-80 min-w-[320px] bg-surface border-r border-border overflow-y-auto h-[calc(100vh-3.5rem)] scrollbar-thin flex-shrink-0">
      <div className="p-4 space-y-4">
        <FilterPanel />

        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Table className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-semibold text-slate-700">Data Table</span>
            </div>
            {showPreview ? (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
          </button>
        </div>

        {showPreview && <DataPreview />}
      </div>
    </aside>
  );
}
