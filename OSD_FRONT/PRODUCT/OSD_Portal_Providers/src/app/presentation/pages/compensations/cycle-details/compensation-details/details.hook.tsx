import { consoleLog, formatCurrency, onCancelToken } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import React, { useEffect, useMemo } from 'react';
import {
    DataTableComponentProps,
    GenericRequestFields,
    IconFamily,
    ResponseCodeDB,
    TypeDateFormat,
    TypeLoading,
} from 'shared-types';
import {
    CompensationDetailData,
    CompensationDetailField,
    CompensationDetailHeaderField,
    CompensationDetailsProps,
    CompensationDetailsRequest,
    CompensationDetailsResponse,
    CompensationField,
    CycleField,
    ManagementField,
    QueryContext,
} from 'shared-types-product';
import { colors, dateToFormatDate, IconComponent, useLoadingData } from 'ui-components';

import { CycleDetailsStyles } from '../';

export const useCompensationDetailsHook = (props: CompensationDetailsProps) => {
    const { cycleData, compensationData, idPracticeName } = props;

    const detailsInfo = useLoadingData<CompensationDetailsResponse, CompensationDetailData>({ dataKey: 'data' });

    useEffect(() => {
        getCompensationDetails();
        return () => {
            cancelGetCompensationDetails();
        };
    }, []);

    const cancelGetCompensationDetails = () => onCancelToken?.(QueryContext.getCompensationDetails);

    const getCompensationDetails = async (pagination: boolean = false) => {
        const canPaginate = detailsInfo.canPaginate === true && pagination === true;
        if (pagination === true && !canPaginate) return;
        const typeLoading = canPaginate ? TypeLoading.page : TypeLoading.find;
        detailsInfo.onChangeLoading(true, typeLoading);
        const body: CompensationDetailsRequest = {
            [CompensationDetailHeaderField.Id]: idPracticeName,
            [CycleField.PayrollType]: cycleData[CycleField.PayrollType],
            [CompensationField.Id]: compensationData[CompensationField.Id],
            [ManagementField.IdGroup]: compensationData[ManagementField.IdGroup],
            [GenericRequestFields.PageNumber]: canPaginate ? detailsInfo.page + 1 : 1,
        };
        const result = await ProviderController.getCompensationDetails(body);
        consoleLog('getCompensationDetails', result, body);
        if (canPaginate) {
            detailsInfo.onUpdateDataList(result?.data ?? [], CompensationDetailField.Id);
        } else {
            detailsInfo.setData(result);
            if (result.status === ResponseCodeDB.success) {
                detailsInfo.onChangePage(true);
            }
        }
        detailsInfo.onChangeLoading(false, typeLoading);
    };

    const renderBodyValue = (data: CompensationDetailData) => {
        let isNegative = false;
        const date = dateToFormatDate(data[CompensationDetailField.Date], TypeDateFormat.full01);
        const amount = data[CompensationDetailField.Amount] ?? 0;
        let formattedTotal: string;
        if (amount <= 0) {
            isNegative = true;
        }
        formattedTotal = formatCurrency(amount, 'USD');
        return (
            <div className="w-full flex flex-row gap-3 flex-nowrap" style={{ alignItems: 'center' }}>
                <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <IconComponent
                        name="IoCalendarOutline"
                        color={colors.secondary}
                        family={IconFamily.ion5}
                        container={{ padding: 0 }}
                    />
                    {date}
                </div>
                <div className={CycleDetailsStyles.DashedHorizontalSpacer} />
                <div
                    className={CycleDetailsStyles.Currency}
                    style={{
                        flex: 'none',
                        color: isNegative ? colors.warning : null,
                    }}
                >
                    {formattedTotal}
                </div>
            </div>
        );
    };

    const dataTableProps: DataTableComponentProps = useMemo(
        () => ({
            renderBodyValue,
            data: detailsInfo.getDataList(),
            emptyReason: detailsInfo.emptyMessage,
            loading: detailsInfo.loadingsRef.current.find,
            paginate: detailsInfo.loadingsRef.current.page,
            onRetryRequest: () => {
                void getCompensationDetails();
            },
            onPaginate: () => {
                void getCompensationDetails(true);
            },
        }),
        [idPracticeName, compensationData, detailsInfo.loadingsRef.current.page, detailsInfo.loadingsRef.current.find]
    );

    return {
        dataTableProps,
    };
};
