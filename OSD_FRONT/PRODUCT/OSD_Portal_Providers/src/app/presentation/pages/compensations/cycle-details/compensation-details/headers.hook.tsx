import { consoleLog, onCancelToken } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import { ColumnProps } from 'primereact/column';
import React, { useEffect, useMemo, useState } from 'react';
import { DataTableComponentProps } from 'shared-types';
import {
    CompensationDetailHeaderData,
    CompensationDetailHeaderField,
    CompensationDetailsHeadersProps,
    CompensationDetailsHeadersRequest,
    CompensationDetailsHeadersResponse,
    CompensationField,
    CycleField,
    ManagementField,
    QueryContext,
} from 'shared-types-product';
import { useLoadingData } from 'ui-components';

import { MIN_TABLE_HEIGHT } from '../../../../utils';
import { CompensationDetailsTable } from './details.table';

export const useCompensationDetailsHeaderHook = (props: CompensationDetailsHeadersProps) => {
    const { compensationData, cycleData, isTrueUpCycle } = props;

    const headersInfo = useLoadingData<CompensationDetailsHeadersResponse, CompensationDetailHeaderData>({
        dataKey: 'data',
    });

    const [expandedRows, setExpandedRows] = useState(null);

    useEffect(() => {
        getCompensationDetailsHeaders();
        return () => {
            cancelGetCompensationDetailsHeaders();
        };
    }, []);

    const cancelGetCompensationDetailsHeaders = () => onCancelToken?.(QueryContext.getCompensationDetailsHeaders);

    const getCompensationDetailsHeaders = async () => {
        headersInfo.onChangeLoading(true);
        const body: CompensationDetailsHeadersRequest = {
            [CompensationField.Id]: compensationData[CompensationField.Id],
            [ManagementField.IdGroup]: compensationData[ManagementField.IdGroup],
            [CycleField.PayrollType]: cycleData[CycleField.PayrollType],
        };

        const result = await ProviderController.getCompensationDetailsHeaders(body);
        consoleLog('getCompensationDetailsHeaders', result, body);

        headersInfo.setData(result);
        headersInfo.onChangeLoading(false);
    };

    const toggleRowExpansion = (event) => {
        const rowData = event.data;
        const rowID = rowData[CompensationDetailHeaderField.Id];
        setExpandedRows((prev) => {
            let newExpandedRows = { ...prev };
            if (newExpandedRows[rowID]) {
                delete newExpandedRows[rowID];
            } else {
                newExpandedRows[rowID] = rowData;
            }
            return newExpandedRows;
        });
    };

    const dataTableProps: DataTableComponentProps = useMemo(() => {
        const heightConfig = {};
        if (headersInfo.loadingsRef.current.find || headersInfo.getDataList().length === 0) {
            heightConfig['height'] = MIN_TABLE_HEIGHT;
        }
        consoleLog('en si aqui deberia ', isTrueUpCycle);
        return {
            expandedRows,
            setExpandedRows,
            enableExpander: true,
            className: 'no-main-header',
            onRowClick: toggleRowExpansion,
            data: headersInfo.getDataList(),
            emptyReason: headersInfo.emptyMessage,
            loading: headersInfo.loadingsRef.current.find,
            onRetryRequest: getCompensationDetailsHeaders,
            headerRowFields: [
                CompensationDetailHeaderField.PracticeName,
                CompensationDetailHeaderField.Amount,
                CompensationDetailHeaderField.contract,
                CompensationDetailHeaderField.calculated,
                ...(isTrueUpCycle ? [] : [CompensationDetailHeaderField.guarantee]),

                // Campos que solo aparecen en True Up
                ...(isTrueUpCycle
                    ? [
                          CompensationDetailHeaderField.trueUpAmount,
                          CompensationDetailHeaderField.paidToDate,
                          CompensationDetailHeaderField.owedAmount,
                      ]
                    : []),

                CompensationDetailHeaderField.deductions,

                // Campos finales de True Up
                ...(isTrueUpCycle ? [CompensationDetailHeaderField.totalOwed] : []),

                // 2. Si ES True Up, el campo real de guarantee va aquí
                ...(isTrueUpCycle ? [CompensationDetailHeaderField.guarantee] : []),
                CompensationField.Total,
            ],
            classNameContainer: 'mainContainer datatable-providers-inner-expander condensed-rows',
            container: {
                padding: 0,
                paddingLeft: '25px',
                paddingRight: '10px',
                ...heightConfig,
            },
            columnsExtraProps: {
                [CompensationDetailHeaderField.guarantee]: isTrueUpCycle
                    ? {
                          // Configuración normal para cuando SÍ es True Up

                          header: '',
                          style: { width: '40px', minWidth: '40px' },
                          body: () => null,
                      }
                    : {
                          // Configuración de "columna fantasma" para cuando NO es True Up
                      },
                [CompensationDetailHeaderField.PracticeName]: {
                    style: { width: '225px', minWidth: '225px' },
                    headerStyle: { width: '275px' },
                },
                [CompensationField.Total]: {
                    bodyStyle: {
                        width: '150px',
                    },
                } as ColumnProps,
            },
            renderExpanderTemplate: (data: CompensationDetailHeaderData) => (
                <CompensationDetailsTable
                    cycleData={cycleData}
                    compensationData={compensationData}
                    idPracticeName={data[CompensationDetailHeaderField.Id]}
                />
            ),
        };
    }, [expandedRows, compensationData, isTrueUpCycle, headersInfo.loadingsRef.current.find]);

    return {
        dataTableProps,
    };
};
