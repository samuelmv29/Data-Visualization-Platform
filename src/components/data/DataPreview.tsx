import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import useStore from '../../store/useStore';
import { useFilteredData } from '../../hooks/useFilteredData';
import { paginate } from '../../utils/dataProcessing';

export default function DataPreview() {
  const dataset = useStore((s) => s.dataset);
  const sortConfig = useStore((s) => s.sortConfig);
  const setSortConfig = useStore((s) => s.setSortConfig);
  const previewPage = useStore((s) => s.previewPage);
  const pageSize = useStore((s) => s.previewPageSize);
  const setPreviewPage = useStore((s) => s.setPreviewPage);

  const filteredData = useFilteredData();
  const pageData = paginate(filteredData, previewPage, pageSize);
  const totalPages = Math.ceil(filteredData.length / pageSize);

  if (!dataset) return null;

  const handleSort = (column: string) => {
    if (sortConfig?.column === column) {
      if (sortConfig.direction === 'asc') {
        setSortConfig({ column, direction: 'desc' });
      } else {
        setSortConfig(null);
      }
    } else {
      setSortConfig({ column, direction: 'asc' });
    }
  };

  const SortIcon = ({ column }: { column: string }) => {
    if (sortConfig?.column !== column)
      return <ArrowUpDown className="w-3.5 h-3.5 text-slate-300" />;
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-primary-500" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-primary-500" />
    );
  };

  return (
    <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-slate-50/50">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-slate-700">Data Preview</h3>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
            {filteredData.length.toLocaleString()} of {dataset.rows.length.toLocaleString()} rows
          </span>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center gap-2 text-sm">
            <button
              onClick={() => setPreviewPage(Math.max(0, previewPage - 1))}
              disabled={previewPage === 0}
              className="p-1 rounded hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-slate-500 min-w-[4rem] text-center">
              {previewPage + 1} / {totalPages}
            </span>
            <button
              onClick={() => setPreviewPage(Math.min(totalPages - 1, previewPage + 1))}
              disabled={previewPage >= totalPages - 1}
              className="p-1 rounded hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
      <div className="overflow-x-auto scrollbar-thin max-h-[400px] overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 z-10">
            <tr className="bg-slate-50">
              {dataset.columns.map((col) => (
                <th
                  key={col.name}
                  className="text-left px-3 py-2 font-medium text-slate-600 border-b border-border cursor-pointer hover:bg-slate-100 whitespace-nowrap select-none"
                  onClick={() => handleSort(col.name)}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.name}</span>
                    <SortIcon column={col.name} />
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-normal ${
                      col.type === 'numeric'
                        ? 'bg-blue-50 text-blue-600'
                        : col.type === 'date'
                        ? 'bg-amber-50 text-amber-600'
                        : 'bg-green-50 text-green-600'
                    }`}>
                      {col.type}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map((row, i) => (
              <tr
                key={i}
                className="border-b border-slate-100 hover:bg-blue-50/30 transition-colors"
              >
                {dataset.columns.map((col) => (
                  <td
                    key={col.name}
                    className="px-3 py-1.5 text-slate-700 whitespace-nowrap max-w-[200px] truncate"
                  >
                    {row[col.name] !== null && row[col.name] !== undefined
                      ? String(row[col.name])
                      : '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
