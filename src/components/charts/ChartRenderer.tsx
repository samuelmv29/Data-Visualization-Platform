import React, { useMemo } from 'react';
import type { ChartConfig, DataRow } from '../../types';
import { aggregateForChart, buildHistogramData } from '../../utils/dataProcessing';
import { CHART_THEMES } from '../../utils/chartThemes';
import BarChartView from './BarChartView';
import LineChartView from './LineChartView';
import PieChartView from './PieChartView';
import ScatterChartView from './ScatterChartView';
import AreaChartView from './AreaChartView';
import HistogramView from './HistogramView';

interface Props {
  config: ChartConfig;
  data: DataRow[];
}

export default function ChartRenderer({ config, data }: Props) {
  const colors = CHART_THEMES[config.colorTheme] ?? CHART_THEMES.default;

  const chartData = useMemo(() => {
    if (config.type === 'histogram') {
      return buildHistogramData(data, config.xAxis);
    }
    if (config.type === 'scatter') {
      return data.map((r) => ({
        [config.xAxis]: Number(r[config.xAxis]) || 0,
        [config.yAxis]: Number(r[config.yAxis]) || 0,
      }));
    }
    return aggregateForChart(
      data,
      config.xAxis,
      config.yAxis,
      config.aggregation,
      config.groupBy,
    );
  }, [data, config]);

  const groupKeys = useMemo(() => {
    if (!config.groupBy || config.type === 'scatter' || config.type === 'histogram')
      return [];
    const keys = new Set<string>();
    chartData.forEach((row) => {
      Object.keys(row).forEach((k) => {
        if (k !== config.xAxis) keys.add(k);
      });
    });
    return Array.from(keys);
  }, [chartData, config]);

  const commonProps = {
    data: chartData,
    config,
    colors,
    groupKeys,
  };

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-slate-400">
        No data available for this chart configuration
      </div>
    );
  }

  switch (config.type) {
    case 'bar':
      return <BarChartView {...commonProps} />;
    case 'line':
      return <LineChartView {...commonProps} />;
    case 'pie':
      return <PieChartView {...commonProps} />;
    case 'scatter':
      return <ScatterChartView {...commonProps} />;
    case 'area':
      return <AreaChartView {...commonProps} />;
    case 'histogram':
      return <HistogramView {...commonProps} />;
    default:
      return <div>Unsupported chart type</div>;
  }
}
