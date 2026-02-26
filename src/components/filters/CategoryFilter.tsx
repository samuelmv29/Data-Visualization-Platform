import React, { useState, useMemo } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import type { CategoryFilter as CategoryFilterType, ColumnInfo } from '../../types';

interface Props {
  filter: CategoryFilterType;
  column: ColumnInfo;
  onChange: (f: CategoryFilterType) => void;
}

export default function CategoryFilter({ filter, column, onChange }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState('');

  const options = useMemo(() => {
    const vals = column.uniqueValues ?? [];
    if (!search) return vals;
    return vals.filter((v) => v.toLowerCase().includes(search.toLowerCase()));
  }, [column.uniqueValues, search]);

  const toggleValue = (val: string) => {
    const selected = filter.selected.includes(val)
      ? filter.selected.filter((v) => v !== val)
      : [...filter.selected, val];
    onChange({ ...filter, selected });
  };

  const selectAll = () => {
    onChange({ ...filter, selected: [...(column.uniqueValues ?? [])] });
  };

  const clearAll = () => {
    onChange({ ...filter, selected: [] });
  };

  const displayOptions = expanded ? options : options.slice(0, 6);

  return (
    <div className="bg-slate-50 rounded-lg p-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600">{filter.column}</span>
        <span className="text-[10px] text-slate-400">
          {filter.selected.length === 0
            ? 'All'
            : `${filter.selected.length} selected`}
        </span>
      </div>

      {(column.uniqueValues?.length ?? 0) > 6 && (
        <input
          type="text"
          placeholder="Search values..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary-400"
        />
      )}

      <div className="flex gap-2 text-[10px]">
        <button onClick={selectAll} className="text-primary-600 hover:underline">
          Select all
        </button>
        <button onClick={clearAll} className="text-slate-400 hover:underline">
          Clear
        </button>
      </div>

      <div className="space-y-0.5 max-h-[160px] overflow-y-auto scrollbar-thin">
        {displayOptions.map((val) => (
          <label
            key={val}
            className="flex items-center gap-2 px-2 py-1 rounded cursor-pointer hover:bg-white text-xs text-slate-700"
          >
            <div
              className={`w-3.5 h-3.5 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                filter.selected.includes(val)
                  ? 'bg-primary-500 border-primary-500'
                  : 'border-slate-300 bg-white'
              }`}
              onClick={() => toggleValue(val)}
            >
              {filter.selected.includes(val) && (
                <Check className="w-2.5 h-2.5 text-white" />
              )}
            </div>
            <span className="truncate" onClick={() => toggleValue(val)}>
              {val}
            </span>
          </label>
        ))}
      </div>

      {options.length > 6 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-[10px] text-primary-600 hover:underline"
        >
          {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          {expanded ? 'Show less' : `Show all (${options.length})`}
        </button>
      )}
    </div>
  );
}
