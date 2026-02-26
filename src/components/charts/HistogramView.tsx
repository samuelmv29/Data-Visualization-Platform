import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { ChartConfig } from '../../types';
import type { AggregatedRow } from '../../utils/dataProcessing';

interface Props {
  data: AggregatedRow[];
  config: ChartConfig;
  colors: string[];
  groupKeys: string[];
}

export default function HistogramView({ data, config, colors }: Props) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 8, right: 24, left: 8, bottom: 8 }}>
        {config.showGridlines && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
        <XAxis
          dataKey="range"
          tick={{ fontSize: 10, fill: '#64748b' }}
          label={config.xLabel ? { value: config.xLabel, position: 'insideBottom', offset: -4, fontSize: 12 } : undefined}
          interval={Math.floor(data.length / 10)}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#64748b' }}
          label={{ value: 'Frequency', angle: -90, position: 'insideLeft', fontSize: 12 }}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 8,
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            fontSize: 12,
          }}
          formatter={(value) => [value ?? 0, 'Count']}
          labelFormatter={(label) => `Range: ${label}`}
        />
        <Bar dataKey="count" fill={colors[0]} radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
