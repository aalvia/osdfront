import React, { createContext, useMemo } from 'react';
import { ReportContextProps } from 'shared-types';
import useReportProvider from './report.hook';

const ReportContext = createContext({} as ReportContextProps);

const ReportProvider = (props: any) => {

    const {
        reportItems,
        selectedReportRef,
        reportData,
        reportBIData,
        embedData,
        onChangeSelectedReport,
        onGetReportResourcesEmbedData
    } = useReportProvider()

    const values: ReportContextProps = useMemo(() => ({
        reportItems,
        reportBIData,
        reportData,
        embedData,
        selectedReport: selectedReportRef.current,
        onChangeSelectedReport,
        onGetReportResourcesEmbedData
    }), [
        reportItems,
        selectedReportRef?.current,
        reportData,
        reportBIData,
        embedData,
        onChangeSelectedReport
    ])

    return (
        <ReportContext.Provider
            value={values}
        >
            {props.children}
        </ReportContext.Provider>
    )
}

export {
    ReportContext, ReportProvider
};

