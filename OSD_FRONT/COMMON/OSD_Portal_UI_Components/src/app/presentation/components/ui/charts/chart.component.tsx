import React from 'react';
import { ChartComponentProps, ChartConfig, DataChart } from 'shared-types';
import { useDataChartHook } from '../../../hooks';
import { TypeChartComponent } from './type-chart.component';

const hookMap = {
    bar: (hook: ReturnType<typeof useDataChartHook>, data: DataChart[], config: ChartConfig) =>
        hook.getBarChart(data, config),
    line: (hook: ReturnType<typeof useDataChartHook>, data: DataChart[], config: ChartConfig) =>
        hook.getLineChart(data, config),
    pie: (hook: ReturnType<typeof useDataChartHook>, data: DataChart[], config: ChartConfig) =>
        hook.getPieChart(data, config),
    area: (hook: ReturnType<typeof useDataChartHook>, data: DataChart[], config: ChartConfig) =>
        hook.getAreaChart(data, config),
    column: (hook: ReturnType<typeof useDataChartHook>, data: DataChart[], config: ChartConfig) =>
        hook.getBarChart(data, config),
};

export const ChartComponent = (props: ChartComponentProps) => {
    const { type, data, config = {} } = props;

    const dataHook = useDataChartHook();

    const chartData = type && hookMap[type] ? hookMap[type]!(dataHook, data, config) : null;

    return <TypeChartComponent chartType={type} chartOption={chartData} />;
};
