import React from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ZAxis,
} from 'recharts';
import type { ChartConfig } from '../../types';
import type { AggregatedRow } from '../../utils/dataProcessing';

interface Props {
  data: AggregatedRow[];
  config: ChartConfig;
  colors: string[];
  groupKeys: string[];
}

export default function ScatterChartView({ data, config, colors }: Props) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <ScatterChart margin={{ top: 8, right: 24, left: 8, bottom: 8 }}>
        {config.showGridlines && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
        <XAxis
          dataKey={config.xAxis}
          type="number"
          tick={{ fontSize: 11, fill: '#64748b' }}
          name={config.xLabel || config.xAxis}
          label={config.xLabel ? { value: config.xLabel, position: 'insideBottom', offset: -4, fontSize: 12 } : undefined}
        />
        <YAxis
          dataKey={config.yAxis}
          type="number"
          tick={{ fontSize: 11, fill: '#64748b' }}
          name={config.yLabel || config.yAxis}
          label={config.yLabel ? { value: config.yLabel, angle: -90, position: 'insideLeft', fontSize: 12 } : undefined}
        />
        <ZAxis range={[40, 400]} />
        <Tooltip
          cursor={{ strokeDasharray: '3 3' }}
          contentStyle={{
            borderRadius: 8,
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            fontSize: 12,
          }}
        />
        {config.showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
        <Scatter
          name={`${config.xAxis} vs ${config.yAxis}`}
          data={data}
          fill={colors[0]}
          fillOpacity={0.7}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
