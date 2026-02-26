import React, { useState, useEffect } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import type { NumericFilter, ColumnInfo } from '../../types';

interface Props {
  filter: NumericFilter;
  column: ColumnInfo;
  onChange: (f: NumericFilter) => void;
}

export default function NumericRangeFilter({ filter, column, onChange }: Props) {
  const absMin = column.min ?? 0;
  const absMax = column.max ?? 100;
  const step = (absMax - absMin) / 100 || 1;

  const [localMin, setLocalMin] = useState(filter.min);
  const [localMax, setLocalMax] = useState(filter.max);

  const debouncedMin = useDebounce(localMin, 200);
  const debouncedMax = useDebounce(localMax, 200);

  useEffect(() => {
    if (debouncedMin !== filter.min || debouncedMax !== filter.max) {
      onChange({ ...filter, min: debouncedMin, max: debouncedMax });
    }
  }, [debouncedMin, debouncedMax]);

  const pctMin = ((localMin - absMin) / (absMax - absMin)) * 100;
  const pctMax = ((localMax - absMin) / (absMax - absMin)) * 100;

  return (
    <div className="bg-slate-50 rounded-lg p-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600">{filter.column}</span>
        <span className="text-[10px] text-slate-400">
          {localMin.toFixed(1)} — {localMax.toFixed(1)}
        </span>
      </div>
      <div className="relative h-5 flex items-center">
        <div className="absolute inset-x-0 h-1.5 bg-slate-200 rounded-full" />
        <div
          className="absolute h-1.5 bg-primary-400 rounded-full"
          style={{ left: `${pctMin}%`, right: `${100 - pctMax}%` }}
        />
        <input
          type="range"
          min={absMin}
          max={absMax}
          step={step}
          value={localMin}
          onChange={(e) => setLocalMin(Math.min(Number(e.target.value), localMax))}
          className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-500 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
        />
        <input
          type="range"
          min={absMin}
          max={absMax}
          step={step}
          value={localMax}
          onChange={(e) => setLocalMax(Math.max(Number(e.target.value), localMin))}
          className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-500 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
        />
      </div>
    </div>
  );
}
