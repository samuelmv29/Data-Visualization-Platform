import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';
import type { SearchFilter as SearchFilterType } from '../../types';

interface Props {
  filter: SearchFilterType;
  onChange: (f: SearchFilterType) => void;
}

export default function SearchFilter({ filter, onChange }: Props) {
  const [local, setLocal] = useState(filter.query);
  const debounced = useDebounce(local, 300);

  useEffect(() => {
    if (debounced !== filter.query) {
      onChange({ ...filter, query: debounced });
    }
  }, [debounced]);

  return (
    <div className="bg-slate-50 rounded-lg p-3">
      <div className="relative">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
        <input
          type="text"
          placeholder="Search all columns..."
          value={local}
          onChange={(e) => setLocal(e.target.value)}
          className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-primary-400"
        />
      </div>
    </div>
  );
}
