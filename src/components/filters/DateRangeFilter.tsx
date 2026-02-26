import React from 'react';
import type { DateFilter } from '../../types';

interface Props {
  filter: DateFilter;
  onChange: (f: DateFilter) => void;
}

export default function DateRangeFilter({ filter, onChange }: Props) {
  return (
    <div className="bg-slate-50 rounded-lg p-3 space-y-2">
      <span className="text-xs font-medium text-slate-600">{filter.column}</span>
      <div className="flex gap-2">
        <div className="flex-1">
          <label className="text-[10px] text-slate-400">From</label>
          <input
            type="date"
            value={filter.start}
            onChange={(e) => onChange({ ...filter, start: e.target.value })}
            className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary-400"
          />
        </div>
        <div className="flex-1">
          <label className="text-[10px] text-slate-400">To</label>
          <input
            type="date"
            value={filter.end}
            onChange={(e) => onChange({ ...filter, end: e.target.value })}
            className="w-full text-xs px-2 py-1.5 border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary-400"
          />
        </div>
      </div>
    </div>
  );
}
