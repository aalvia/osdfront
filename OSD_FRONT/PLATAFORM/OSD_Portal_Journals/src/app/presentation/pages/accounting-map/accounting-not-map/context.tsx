import React, { createContext, useMemo } from "react";
import { consoleLog } from "services/console-log.helper";
import { JournalController } from "services/journal.controller";
import { AccountNotMapBase, AccountNotMapContextProps, AccountNotMapData, AccountNotMapResponse, AllAccountResponse, GetAccountNotMapRequest, TypeLoading } from "shared-types";
import { useLoadingData } from "ui_components/loading-data.hook";
import { AccountFilter, useAccountNotMapFiltersHook } from ".";

const AccountNotMapContext = createContext({} as AccountNotMapContextProps);

const AccountNotMapProvider = (props: any) => {
    const {
        accounts,
        allAccounts,
        renderFilters,
        formFilterRef,
        filtersRef,
        onGetAllAccountsWithFilter,
        onGetAllActiveAccounts
    } = useAccountNotMapProvider();

    const values: AccountNotMapContextProps = useMemo(() => ({
        accounts,
        allAccounts,
        renderFilters,
        formFilterRef,
        filtersRef,
        onGetAllAccountsWithFilter,
        onGetAllActiveAccounts
    }), [
        accounts,
        allAccounts,
        renderFilters,
        filtersRef,
        onGetAllAccountsWithFilter,
        onGetAllActiveAccounts
    ])

    return (
        <AccountNotMapContext.Provider
            value={values}
        >
            {props.children}
        </AccountNotMapContext.Provider>
    )
}

export {
    AccountNotMapContext, AccountNotMapProvider
};

const useAccountNotMapProvider = () => {
    const accounts = useLoadingData<AccountNotMapResponse, AccountNotMapData>({ dataKey: 'data' })
    const allAccounts = useLoadingData<AllAccountResponse, AccountNotMapBase>({ dataKey: 'data' });
    const { formFilterRef, filtersRef, renderFilters } = useAccountNotMapFiltersHook()

    const onGetAllAccountsWithFilter = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        accounts.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: GetAccountNotMapRequest = {
            [AccountFilter.search]: data?.data?.[AccountFilter.search] ?? null
        }
        const result = await JournalController.getAllAccountsWithFilter(body)
        consoleLog('onGetAllAccountsWithFilter', result, body)
        if (!result) return null
        accounts.setData(result)
        accounts.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllActiveAccounts = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        allAccounts.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await JournalController.getAllActiveAccounts()
        consoleLog('onGetAllActiveAccounts', result)
        allAccounts.setData(result)
        allAccounts.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    return {
        accounts,
        allAccounts,
        formFilterRef,
        renderFilters,
        filtersRef,
        onGetAllAccountsWithFilter,
        onGetAllActiveAccounts
    }
}