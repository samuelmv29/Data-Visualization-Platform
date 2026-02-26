import React, { useCallback, useState } from 'react';
import Papa from 'papaparse';
import { Upload, FileText, AlertCircle, Database } from 'lucide-react';
import useStore from '../../store/useStore';
import { analyzeColumns } from '../../utils/columnDetection';
import { readFileAsText } from '../../utils/exportUtils';
import { generateSalesData, generatePopulationData } from '../../utils/sampleData';
import type { DataRow } from '../../types';

export default function FileUploader() {
  const setDataset = useStore((s) => s.setDataset);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const processData = useCallback(
    (rows: DataRow[], name: string) => {
      if (rows.length === 0) {
        setError('File contains no data rows.');
        return;
      }
      const columns = analyzeColumns(rows);
      setDataset({ name, rows, columns });
      setError(null);
    },
    [setDataset],
  );

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      const ext = file.name.split('.').pop()?.toLowerCase();

      try {
        if (ext === 'csv') {
          const text = await readFileAsText(file);
          const result = Papa.parse(text, {
            header: true,
            skipEmptyLines: true,
            dynamicTyping: true,
          });
          if (result.errors.length > 0 && result.data.length === 0) {
            setError(`CSV parse error: ${result.errors[0].message}`);
            return;
          }
          processData(result.data as DataRow[], file.name);
        } else if (ext === 'json') {
          const text = await readFileAsText(file);
          const parsed = JSON.parse(text);
          const rows = Array.isArray(parsed) ? parsed : parsed.data ?? parsed.rows;
          if (!Array.isArray(rows)) {
            setError('JSON must be an array of objects or contain a "data" key.');
            return;
          }
          processData(rows, file.name);
        } else {
          setError('Unsupported file type. Please upload CSV or JSON.');
        }
      } catch (e: any) {
        setError(`Error reading file: ${e.message}`);
      }
    },
    [processData],
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const onFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const loadSample = (type: 'sales' | 'population') => {
    const rows = type === 'sales' ? generateSalesData() : generatePopulationData();
    processData(rows, type === 'sales' ? 'sample_sales.csv' : 'sample_population.csv');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-100 text-primary-600 mb-2">
            <Database className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">DataViz Platform</h1>
          <p className="text-slate-500 text-lg">
            Upload a dataset to start building interactive visualizations
          </p>
        </div>

        <div
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 cursor-pointer
            ${dragging
              ? 'border-primary-400 bg-primary-50 scale-[1.02]'
              : 'border-slate-300 hover:border-primary-300 hover:bg-slate-50'
            }`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <input
            id="file-input"
            type="file"
            accept=".csv,.json"
            className="hidden"
            onChange={onFileInput}
          />
          <Upload className="w-10 h-10 mx-auto mb-4 text-slate-400" />
          <p className="text-lg font-medium text-slate-700">
            Drop your file here or click to browse
          </p>
          <p className="text-sm text-slate-400 mt-2">
            Supports CSV and JSON files
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <div className="space-y-3">
          <p className="text-sm font-medium text-slate-500 text-center">
            Or start with a sample dataset
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => loadSample('sales')}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:border-primary-300 hover:bg-primary-50 transition-all shadow-sm"
            >
              <FileText className="w-4 h-4" />
              Sales Data (500 rows)
            </button>
            <button
              onClick={() => loadSample('population')}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:border-primary-300 hover:bg-primary-50 transition-all shadow-sm"
            >
              <FileText className="w-4 h-4" />
              Population Data (15 rows)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
