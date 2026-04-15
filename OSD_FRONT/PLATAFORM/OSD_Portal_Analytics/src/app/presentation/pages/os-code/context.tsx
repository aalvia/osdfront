import React, { createContext, useEffect, useMemo } from "react";
import { AnalyticsController } from "services/analytics.controller";
import { onCancelGetAllApiCodes, onCancelGetAllKpisStandards } from "services/analytics.use-cases";
import { CatalogController } from "services/catalog.controller";
import { onCancelGetCatalogData } from "services/catalog.use-cases";
import { consoleLog } from "services/console-log.helper";
import { ApiCodesData, ApiCodesRequest, ApiCodesResponse, CatalogData, CatalogDataRequest, CatalogDataResponse, CatalogKey, KpiStandardData, KpiStandardResponse, OsCodeContextProps, TypeLoading } from "shared-types";
import { getIndexField } from "ui_components/get-index-field.helper";
import { groupItemsWithAlias } from "ui_components/json-parse.helper";
import { useLoadingData } from "ui_components/loading-data.hook";
import { OsCodeFilter, useOsCodesFiltersHook } from ".";

export const OsCodeContext = createContext({} as OsCodeContextProps);

export const OsCodeProvider = (props: any) => {
    const {
        catalogs,
        kpiStandardsCatalog,
        apiCodesCatalog,
        filtersRef,
        renderFilters,
        formFilterRef,
        clientsData,
        catalogItems,
        onGetCatalogs,
        onGetKpiStandards,
        onGetAllActiveClients
    } = useOsCodesProvider();

    const values: OsCodeContextProps = useMemo(() => ({
        catalogs,
        kpiStandardsCatalog,
        apiCodesCatalog,
        filtersRef,
        renderFilters,
        formFilterRef,
        clientsData,
        catalogItems,
        onGetCatalogs,
        onGetKpiStandards,
        onGetAllActiveClients
    }), [
        catalogs,
        kpiStandardsCatalog,
        apiCodesCatalog,
        filtersRef,
        renderFilters,
        formFilterRef,
        clientsData,
        catalogItems,
        onGetCatalogs,
        onGetKpiStandards,
        onGetAllActiveClients
    ])

    return (
        <OsCodeContext.Provider
            value={values}
        >
            {props.children}
        </OsCodeContext.Provider>
    )
}

const useOsCodesProvider = () => {
    const catalogs = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const kpiStandardsCatalog = useLoadingData<KpiStandardResponse, KpiStandardData>({ dataKey: 'data' })
    const apiCodesCatalog = useLoadingData<ApiCodesResponse, ApiCodesData>({ dataKey: 'data' })
    const { filtersRef, formFilterRef, renderFilters, clientsData, onGetAllActiveClients } = useOsCodesFiltersHook()

    const catalogItems = useMemo(() => {
        return groupItemsWithAlias(
            catalogs.getDataList(),
            'nameCatalog',
            {
                [CatalogKey.osCodesTypes]: 'osCodesTypes',
                [CatalogKey.adaPdfUrl]: 'adaPdfUrl',
            },
        )
    }, [
        catalogs?.dataRef?.current
    ])

    useEffect(() => {
        onGetCatalogs()
        onGetKpiStandards()

        return () => {
            onCancelGetCatalogData?.()
            onCancelGetAllKpisStandards?.()
            onCancelGetAllApiCodes?.()
        }
    }, [])

    useEffect(() => {
        onGetAllApiCodes()
    }, [filtersRef?.current?.[getIndexField(filtersRef.current, OsCodeFilter.client)].value?.code])
    

    const onGetCatalogs = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        catalogs.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: CatalogDataRequest = {
            name: [ CatalogKey.osCodesTypes,  CatalogKey.adaPdfUrl ]
        }
        const result = await CatalogController.getCatalogData(body)
        consoleLog('onGetCatalogs', result, body)
        catalogs.setData(result)
        catalogs.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetKpiStandards = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        kpiStandardsCatalog.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await AnalyticsController.getAllKpisStandards()
        consoleLog('onGetKpiStandards', result)
        kpiStandardsCatalog.setData(result)
        kpiStandardsCatalog.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllApiCodes = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        apiCodesCatalog.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const  client = filtersRef?.current?.[getIndexField(filtersRef.current, OsCodeFilter.client)].value
        const body: ApiCodesRequest = {
            idExternalEnterprise: client?.code ?? null
        }
        const result = await AnalyticsController.getAllApiCodes(body)
        consoleLog('onGetAllApiCodes', result, body)
        apiCodesCatalog.setData(result)
        apiCodesCatalog.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    return {
        catalogs,
        kpiStandardsCatalog,
        apiCodesCatalog,
        filtersRef,
        renderFilters,
        formFilterRef,
        clientsData,
        catalogItems,
        onGetCatalogs,
        onGetKpiStandards,
        onGetAllActiveClients
    }
}