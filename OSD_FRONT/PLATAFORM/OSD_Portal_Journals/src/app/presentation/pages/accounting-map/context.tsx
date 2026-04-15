import React, { createContext, useMemo } from "react";
import { consoleLog } from "services/console-log.helper";
import { JournalController } from "services/journal.controller";
import { AccountMapContextProps, AccountMapData, AccountMapRequest, AccountMapResponse, ResponseCodeDB, TypeLoading } from "shared-types";
import { useLoadingData } from "ui_components/loading-data.hook";
import { AccountingMapFilter, AccountingMapStatus } from "./accounting-map.enum";
import { useAccountingMapFiltersHook } from "./accounting-map.filter";

const AccountMapContext = createContext({} as AccountMapContextProps);

const AccountMapProvider = (props: any) => {
    const {
        findData,
        filtersRef,
        renderFilters,
        formFilterRef,
        onGetClientsByPrefix,
        onGetAllAccountsMap
    } = useAccountMapProvider();

    const values: AccountMapContextProps = useMemo(() => ({
        findData,
        filtersRef,
        renderFilters,
        formFilterRef,
        onGetClientsByPrefix,
        onGetAllAccountsMap
    }), [
        findData,
        filtersRef,
        renderFilters,
        formFilterRef,
        onGetClientsByPrefix,
        onGetAllAccountsMap
    ])

    return (
        <AccountMapContext.Provider
            value={values}
        >
            {props.children}
        </AccountMapContext.Provider>
    )
}

export {
    AccountMapContext, AccountMapProvider
};

const useAccountMapProvider = () => {
    const findData = useLoadingData<AccountMapResponse, AccountMapData>({ dataKey: 'data' })
    const { filtersRef, formFilterRef, renderFilters, onGetClientsByPrefix } = useAccountingMapFiltersHook()


    const onGetAllAccountsMap = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: AccountMapRequest = {
            [AccountingMapFilter.search]: data?.data?.[AccountingMapFilter.search] ?? null,
            [AccountingMapFilter.client]: data?.data?.[AccountingMapFilter.client]?.code ?? null,
            [AccountingMapFilter.status]: data?.data?.[AccountingMapFilter.status]?.code === AccountingMapStatus.mapped,
            [AccountingMapFilter.numberPage]: 1,
            [AccountingMapFilter.totalRow]: 20
        }
        const result = await JournalController.getAllAccountsMap(body)
        consoleLog('onGetAllAccountsMap', result, body, data)
        if (!result) return null
        findData.setData(result)
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    return {
        findData,
        filtersRef,
        renderFilters,
        formFilterRef,
        onGetClientsByPrefix,
        onGetAllAccountsMap
    }
}