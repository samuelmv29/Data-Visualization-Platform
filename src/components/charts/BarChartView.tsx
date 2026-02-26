import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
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

export default function BarChartView({ data, config, colors, groupKeys }: Props) {
  const yKeys = groupKeys.length > 0 ? groupKeys : [config.yAxis];

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 8, right: 24, left: 8, bottom: 8 }}>
        {config.showGridlines && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
        <XAxis
          dataKey={config.xAxis}
          tick={{ fontSize: 11, fill: '#64748b' }}
          label={config.xLabel ? { value: config.xLabel, position: 'insideBottom', offset: -4, fontSize: 12 } : undefined}
        />
        <YAxis
          scale={config.scaleType}
          tick={{ fontSize: 11, fill: '#64748b' }}
          label={config.yLabel ? { value: config.yLabel, angle: -90, position: 'insideLeft', fontSize: 12 } : undefined}
          domain={config.scaleType === 'log' ? ['auto', 'auto'] : undefined}
          allowDataOverflow={config.scaleType === 'log'}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 8,
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            fontSize: 12,
          }}
        />
        {config.showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
        {yKeys.map((key, i) => (
          <Bar
            key={key}
            dataKey={key}
            fill={colors[i % colors.length]}
            stackId={config.stacked ? 'stack' : undefined}
            radius={[4, 4, 0, 0]}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
