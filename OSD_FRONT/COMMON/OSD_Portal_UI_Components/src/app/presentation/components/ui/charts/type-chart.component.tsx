import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import React, { useEffect } from 'react';
import { TypeChartComponentProps } from 'shared-types';
import Exporting from 'highcharts/modules/exporting';
import FullScreen from 'highcharts/modules/full-screen';
import { useTypeChartHook } from '.';

export const TypeChartComponent = (props: TypeChartComponentProps) => {
    const { options } = useTypeChartHook(props);

    useEffect(() => {
        try {
            // @ts-ignore
            Exporting(Highcharts);
            // @ts-ignore
            FullScreen(Highcharts);
        } catch (e) {}
    }, []);

    return (
        <HighchartsReact
            highcharts={Highcharts}
            options={{
                title: { text: null },
                exporting: {
                    enabled: false,
                },
                ...options,
            }}
        />
    );
};
