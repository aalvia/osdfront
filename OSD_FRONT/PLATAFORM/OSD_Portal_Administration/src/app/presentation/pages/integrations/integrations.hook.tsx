import React, { useEffect, useMemo, useRef, useState } from "react"
import { ConnectionController } from "services/connection.controller"
import { onCancelGetAllProviders } from "services/connection.use-cases"
import { consoleLog } from "services/console-log.helper"
import {
    ElementIteration,
    ProviderConnectionData,
    ProviderConnectionResponse,
    ProviderItemData,
    ProviderType,
    TypeLoading
} from "shared-types"
import { useLoadingData } from "ui_components/loading-data.hook"
import { IntegrationItemsComponent } from "./components"

export const useIntegrationsHook = () => {

    const [currentIndex] = useState(0)
    const currentIndexRef = useRef(0)
    const integrations = useLoadingData<ProviderConnectionResponse, ProviderConnectionData>({ dataKey: 'data' })

    useEffect(() => {
        onGetAllProviders()
        return () => {
            onCancelGetAllProviders?.()
        }
    }, [])

    const onGetAllProviders = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        integrations.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await ConnectionController.getAllProviders()
        consoleLog('onGetAllProviders', result)
        integrations.setData(result)
        integrations.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const getItemsFiltered = (type: ProviderType, providers: ProviderItemData[]) => {
        return providers.filter(item => item.idTypeConnection === type?.idDetail)
    }

    const sectionItems: ElementIteration[] = useMemo(() => {
        const items = integrations?.data?.data?.providersType.map(item => {
            const integrationsFiltered = getItemsFiltered(item, integrations?.data?.data?.providers)
            return {
                code: item.idDetail,
                name: item.value,
                active: true,
                extraData: {
                    component: <IntegrationItemsComponent items={integrationsFiltered} />
                }
            };
        });
        const allAppsTab = {
            code: 'ALL_APPS',
            name: 'All Apps',
            active: true,
            extraData: {
                component: <IntegrationItemsComponent items={integrations?.data?.data?.providers} />
            }
        }
        if (items) {
            items.unshift(allAppsTab);
        }
        return items;
    }, [integrations?.loadingsRef.current.find]);

    return {
        currentIndex,
        sectionItems,
        currentIndexRef,
        integrations
    }
}