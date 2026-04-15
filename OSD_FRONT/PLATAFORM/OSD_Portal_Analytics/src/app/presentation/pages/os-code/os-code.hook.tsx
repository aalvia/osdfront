import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AnalyticsController } from 'services/analytics.controller'
import { onCancelGetAllKpis } from 'services/analytics.use-cases'
import { consoleLog } from 'services/console-log.helper'
import { useNavigation } from 'services/navigation.helper'
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    DataTableActions,
    KpiListData,
    KpiListResponse,
    NavigationPage,
    OsCodeRequest,
    PermissionType,
    ResponseCodeDB,
    TypeLoading
} from 'shared-types'
import { useActivePermission } from 'ui_components/active-permission.hook'
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook'
import { ButtonComponent } from 'ui_components/button.component'
import { DictionaryContext } from 'ui_components/dictionary.provider'
import { getIndexField } from 'ui_components/get-index-field.helper'
import { useLoadingData } from 'ui_components/loading-data.hook'
import { TextEllipsisComponent } from 'ui_components/text-ellipsis.component'
import { truncateText } from 'ui_components/truncate-text.helper'
import {
    CodesSection,
    OsCodeContext,
    OsCodeField,
    OsCodeFilter,
    useOsCodeManagementFormHook
} from '.'

export const useOsCodeManagementHook = () => {

    const {
        goBack
    } = useNavigation()

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()

    const {
        title,
        textNew,
        textGoBack
    } = getLabelLanguage('analytics.osCode.management')

    const findData = useLoadingData<KpiListResponse, KpiListData>({ dataKey: 'data' })

    const [itemSelected, setItemSelected] = useState<KpiListData>(null)
    const itemSelectedRef = useRef<KpiListData>(null)
    itemSelectedRef.current = itemSelected

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const sidebarActionRef = useRef<DataTableActions>(null)
    sidebarActionRef.current = sidebarAction

    const {
        filtersRef,
        formFilterRef,
        renderFilters,
        onGetAllActiveClients
    } = useContext(OsCodeContext)

    const callBack = (
        enableLoading?: boolean,
        typeLoading?: TypeLoading
    ) => {
        onGetAllKpis(enableLoading, typeLoading)
        onGetAllActiveClients()
    }

    const {
        sidebar,
        renderForm
    } = useOsCodeManagementFormHook({
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack
    })

    const onCloseAlert = (action: AlertAction, data: any) => {
        switch (action) {
            case AlertAction.confirm:
                data?.extraData?.action?.()
                break;
            case AlertAction.cancel:
                data?.extraData?.cancelAction?.()
                break;
            default:
                break;
        }
    }

    const alert = useAlertConfirmHook({
        onClose: onCloseAlert
    })

    useEffect(() => {
        onGetAllKpis()
        return () => {
            onCancelGetAllKpis?.()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, OsCodeFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, OsCodeFilter.search)].value,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

    const onPressAction = (action: DataTableActions, data: KpiListData) => {
        setSidebarAction(action)
        setItemSelected(data)
    }

    const onGetAllKpis = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: OsCodeRequest = {
            [OsCodeFilter.search]: data?.data?.[OsCodeFilter.search] ?? null,
            [OsCodeFilter.client]: data?.data?.[OsCodeFilter.client]?.code ?? null,
            [OsCodeFilter.numberPage]: 1,
            [OsCodeFilter.totalRow]: 20,
            [OsCodeFilter.field]: findData?.sortRef?.current?.field,
            [OsCodeFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await AnalyticsController.getAllKpis(body)
        consoleLog('onGetAllKpis', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllKpis = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.page
    ) => {
        if (!findData?.canPaginate) return null
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: OsCodeRequest = {
            [OsCodeFilter.search]: data?.data?.[OsCodeFilter.search] ?? null,
            [OsCodeFilter.client]: data?.data?.[OsCodeFilter.client]?.code ?? null,
            [OsCodeFilter.numberPage]: findData.pageRef.current + 1,
            [OsCodeFilter.totalRow]: 20,
            [OsCodeFilter.field]: findData?.sortRef?.current?.field,
            [OsCodeFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await AnalyticsController.getAllKpis(body)
        consoleLog('onPaginateGetAllKpis', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idKpi')
        }
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsOsCode, AccessType.create)
        if (hasPermission) {
            return (
                <div>
                    <ButtonComponent
                        textButton={textNew}
                        rounded={false}
                        onPressButton={() => onPressAction(DataTableActions.create, null)}
                        icon='pi pi-plus'
                        iconPos={ButtonIconPosition.right}
                        className='btn-secondary btn-icon'
                        container={{
                            borderRadius: 5
                        }}
                    />
                </div>
            )
        }
        return null
    }, [])

    const validateRenderAction = () => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsOsCode, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsOsCode, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsOsCode, AccessType.consult),
        }
        return actions
    }

    const renderBodyValue = (data: KpiListData, field: any) => {
        if (field === OsCodeField.codes) {
            return (
                <CodesSection
                    data={data}
                    callBack={callBack} />
            );
        } else {
            return (
                <TextEllipsisComponent
                    rawText={data?.[field]}
                    text={truncateText(data?.[field])}
                    numberLines={1}
                />
            )
        }
    }

    return {
        title,
        textGoBack,
        alert,
        sidebar,
        findData,
        renderForm,
        renderEndContent,
        renderFilters,
        goBack,
        onPressAction,
        onCancelGetAllKpis,
        onGetAllKpis,
        onPaginateGetAllKpis,
        validateRenderAction,
        hasPermissionProfile,
        renderBodyValue
    }
}