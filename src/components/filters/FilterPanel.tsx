import React, { useState } from 'react';
import { Filter, Plus, X, Search, Trash2 } from 'lucide-react';
import useStore from '../../store/useStore';
import NumericRangeFilter from './NumericRangeFilter';
import CategoryFilter from './CategoryFilter';
import DateRangeFilter from './DateRangeFilter';
import SearchFilter from './SearchFilter';
import type { ColumnInfo, Filter as FilterType } from '../../types';

export default function FilterPanel() {
  const dataset = useStore((s) => s.dataset);
  const filters = useStore((s) => s.filters);
  const addFilter = useStore((s) => s.addFilter);
  const updateFilter = useStore((s) => s.updateFilter);
  const removeFilter = useStore((s) => s.removeFilter);
  const clearFilters = useStore((s) => s.clearFilters);
  const [showAdd, setShowAdd] = useState(false);

  if (!dataset) return null;

  const hasSearchFilter = filters.some((f) => f.kind === 'search');

  const handleAddColumn = (col: ColumnInfo) => {
    if (col.type === 'numeric') {
      addFilter({
        kind: 'numeric',
        column: col.name,
        min: col.min ?? 0,
        max: col.max ?? 100,
      });
    } else if (col.type === 'categorical') {
      addFilter({
        kind: 'category',
        column: col.name,
        selected: [],
      });
    } else if (col.type === 'date') {
      addFilter({
        kind: 'date',
        column: col.name,
        start: col.minDate ?? '',
        end: col.maxDate ?? '',
      });
    }
    setShowAdd(false);
  };

  return (
    <div className="bg-white rounded-xl border border-border shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary-500" />
          <h3 className="text-sm font-semibold text-slate-700">Filters</h3>
          {filters.length > 0 && (
            <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-medium">
              {filters.length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {filters.length > 0 && (
            <button
              onClick={clearFilters}
              className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Clear all filters"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            title="Add filter"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3 space-y-3">
        {!hasSearchFilter && (
          <button
            onClick={() => addFilter({ kind: 'search', query: '' })}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-400 border border-dashed border-slate-200 rounded-lg hover:border-primary-300 hover:text-primary-500 transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            Add search filter
          </button>
        )}

        {filters.map((filter, idx) => (
          <div key={idx} className="relative group">
            <button
              onClick={() => removeFilter(idx)}
              className="absolute -top-1.5 -right-1.5 z-10 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
            >
              <X className="w-3 h-3" />
            </button>
            {filter.kind === 'numeric' && (
              <NumericRangeFilter
                filter={filter}
                column={dataset.columns.find((c) => c.name === filter.column)!}
                onChange={(f) => updateFilter(idx, f)}
              />
            )}
            {filter.kind === 'category' && (
              <CategoryFilter
                filter={filter}
                column={dataset.columns.find((c) => c.name === filter.column)!}
                onChange={(f) => updateFilter(idx, f)}
              />
            )}
            {filter.kind === 'date' && (
              <DateRangeFilter
                filter={filter}
                onChange={(f) => updateFilter(idx, f)}
              />
            )}
            {filter.kind === 'search' && (
              <SearchFilter
                filter={filter}
                onChange={(f) => updateFilter(idx, f)}
              />
            )}
          </div>
        ))}

        {showAdd && (
          <div className="border border-slate-200 rounded-lg p-2 space-y-1 bg-slate-50">
            <p className="text-xs font-medium text-slate-500 px-2 py-1">Select column to filter</p>
            {dataset.columns.map((col) => (
              <button
                key={col.name}
                onClick={() => handleAddColumn(col)}
                className="w-full text-left px-3 py-1.5 text-sm rounded-md hover:bg-primary-50 hover:text-primary-700 transition-colors flex items-center justify-between"
              >
                <span>{col.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  col.type === 'numeric'
                    ? 'bg-blue-100 text-blue-600'
                    : col.type === 'date'
                    ? 'bg-amber-100 text-amber-600'
                    : 'bg-green-100 text-green-600'
                }`}>
                  {col.type}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
