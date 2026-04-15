import { Options } from 'highcharts';

export enum TypeChart {
    bar = 'bar',
    pie = 'pie',
    linear = 'line',
    area = 'area',
    gauge = 'solidgauge',
    column = 'column',
}

export interface DataChart {
    legend: string;
    data: { category: string; quantity: number }[];
}

export const DEFAULT_CHART_LEGEND = 'Empty Data';

export interface ChartConfig extends Options {
    height?: number;
    width?: number;
    money?: boolean;
}

export interface ChartDataConfig {
    config?: ChartConfig;
}

export interface ChartData extends ChartDataConfig {
    chartType: TypeChart;
    chartOption?: Options;
}

export interface ChartComponentProps extends ChartDataConfig {
    type: TypeChart;
    data: DataChart[];
}

export interface TypeChartComponentProps extends ChartData {}
