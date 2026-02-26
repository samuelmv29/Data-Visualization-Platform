import { useMemo } from 'react';
import useStore from '../store/useStore';
import { applyFilters, sortData } from '../utils/dataProcessing';
import type { DataRow } from '../types';

export function useFilteredData(): DataRow[] {
  const dataset = useStore((s) => s.dataset);
  const filters = useStore((s) => s.filters);
  const sortConfig = useStore((s) => s.sortConfig);

  return useMemo(() => {
    if (!dataset) return [];
    let result = applyFilters(dataset.rows, filters);
    result = sortData(result, sortConfig);
    return result;
  }, [dataset, filters, sortConfig]);
}
