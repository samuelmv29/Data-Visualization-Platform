import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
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

export default function PieChartView({ data, config, colors }: Props) {
  const displayData = data.slice(0, 20);

  return (
    <ResponsiveContainer width="100%" height={320}>
      <PieChart>
        <Pie
          data={displayData}
          dataKey={config.yAxis}
          nameKey={config.xAxis}
          cx="50%"
          cy="50%"
          outerRadius={110}
          innerRadius={50}
          paddingAngle={2}
          label={({ name, percent }) =>
            `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`
          }
          labelLine={{ stroke: '#94a3b8', strokeWidth: 1 }}
        >
          {displayData.map((_, i) => (
            <Cell key={i} fill={colors[i % colors.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            borderRadius: 8,
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            fontSize: 12,
          }}
        />
        {config.showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
      </PieChart>
    </ResponsiveContainer>
  );
}
