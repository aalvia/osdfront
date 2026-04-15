import { Options } from 'highcharts';
import 'highcharts/highcharts-more';
import 'highcharts/modules/solid-gauge';
import { useEffect, useState } from 'react';
import { TypeChartComponentProps } from 'shared-types';

export const useTypeChartHook = (props: TypeChartComponentProps) => {
    const { chartOption, chartType } = props;
    const [options, setOptions] = useState<Options>({});

    useEffect(() => {
        if (chartOption) {
            setOptions((prev) => {
                const safePrev = prev || {};

                return {
                    ...safePrev,
                    ...chartOption,
                    chart: {
                        ...safePrev.chart,
                        ...chartOption.chart,
                        type: chartType,
                    },
                    title: {
                        ...safePrev.title,
                        ...chartOption.title,
                    },
                    xAxis: {
                        ...safePrev.xAxis,
                        ...chartOption.xAxis,
                    },
                    yAxis: {
                        ...safePrev.yAxis,
                        ...chartOption.yAxis,
                    },
                    legend: {
                        ...safePrev.legend,
                        ...chartOption.legend,
                    },
                    series: chartOption.series
                        ? chartOption.series.map((s) => ({
                              ...s,
                              type: chartType,
                          }))
                        : safePrev.series,
                    tooltip: {
                        ...safePrev.tooltip,
                        ...chartOption.tooltip,
                    },
                    credits: {
                        enabled: false,
                    },
                } as Options;
            });
        }
    }, [chartOption, chartType]);

    return { options };
};
