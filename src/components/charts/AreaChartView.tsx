import React from 'react';
import {
  AreaChart,
  Area,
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

export default function AreaChartView({ data, config, colors, groupKeys }: Props) {
  const yKeys = groupKeys.length > 0 ? groupKeys : [config.yAxis];

  return (
    <ResponsiveContainer width="100%" height={320}>
      <AreaChart data={data} margin={{ top: 8, right: 24, left: 8, bottom: 8 }}>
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
          <Area
            key={key}
            type="monotone"
            dataKey={key}
            stackId={config.stacked ? 'stack' : undefined}
            stroke={colors[i % colors.length]}
            fill={colors[i % colors.length]}
            fillOpacity={0.2}
            strokeWidth={2}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}
