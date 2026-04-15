import Highcharts, { Point } from 'highcharts';
import { formatCurrency } from 'library-generic';
import { ChartConfig, DataChart, DEFAULT_CHART_LEGEND, TypeChart } from 'shared-types';
import { capitalizeText } from '../../application';

export const useDataChartHook = () => {
    const formatValue = (value: number | null | undefined, money?: boolean) =>
        money ? `$${formatCurrency(value ?? 0, 'USD')}` : value ?? 0;

    const buildSeries = (chartType: TypeChart, dataChart: DataChart[]): Highcharts.SeriesOptionsType[] => {
        if (!dataChart?.length) {
            return [{ type: chartType as any, name: DEFAULT_CHART_LEGEND, data: [0] }];
        }

        return dataChart
            .filter((d) => d?.data?.length)
            .map((d) => ({
                type: chartType as any,
                name: d.legend || DEFAULT_CHART_LEGEND,
                data: d.data.map((e) =>
                    chartType === TypeChart.pie ? { name: capitalizeText(e.category), y: e.quantity } : e.quantity
                ),
            }));
    };

    const buildCategories = (dataChart: DataChart[]): string[] =>
        dataChart?.[0]?.data?.map((e) => capitalizeText(e.category)) ?? [];

    const getChart = (chartType: TypeChart, dataChart: DataChart[], config: ChartConfig = {}): Highcharts.Options => {
        const isPie = chartType === TypeChart.pie;
        const money = config?.money ?? false;
        return {
            ...config,
            chart: {
                ...config.chart,
                ...(config?.height && { height: config.height }),
                ...(config?.width && { width: config.width }),
                type: chartType,
            },
            title: { align: 'left', ...config?.title },
            tooltip: isPie
                ? {
                      pointFormatter: function (this: Highcharts.Point) {
                          return `<b>${formatValue(this.y, money)}</b>`;
                      },
                      ...config.tooltip,
                  }
                : {
                      shared: true,
                      formatter: function (this: Point) {
                          return this.points
                              ?.map(
                                  (p) =>
                                      `<span style="color:${p.color as any}">●</span> ${p.series.name}: <b>${formatValue(
                                          p.y,
                                          money
                                      )}</b><br/>`
                              )
                              .join('');
                      },
                      ...config.tooltip,
                  },
            xAxis: isPie ? undefined : { categories: buildCategories(dataChart), ...config.xAxis },
            yAxis: isPie ? undefined : { title: { text: null }, ...config.yAxis },
            legend: { align: 'center', verticalAlign: 'bottom', ...config.legend },
            series: buildSeries(chartType, dataChart),
            plotOptions: {
                series: {
                    marker: {
                        ...config?.plotOptions?.series?.marker,
                    },
                    point: {
                        ...config?.plotOptions?.series?.point,
                    },
                    ...config?.plotOptions?.series,
                },
                ...config?.plotOptions,
            },
        };
    };

    return {
        getPieChart: (dataChart: DataChart[], config: ChartConfig) => getChart(TypeChart.pie, dataChart, config),
        getLineChart: (dataChart: DataChart[], config: ChartConfig) => getChart(TypeChart.linear, dataChart, config),
        getBarChart: (dataChart: DataChart[], config: ChartConfig) => getChart(TypeChart.bar, dataChart, config),
        getAreaChart: (dataChart: DataChart[], config: ChartConfig) => getChart(TypeChart.area, dataChart, config),
        getColumnChart: (dataChart: DataChart[], config: ChartConfig) => getChart(TypeChart.column, dataChart, config),
    };
};
