import React, { useContext, useEffect, useRef, useState } from "react"
import { AnalyticsController } from "services/analytics.controller"
import { onCancelGetAllPayors } from "services/analytics.use-cases"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from 'services/navigation.helper'
import {
    AccessType,
    AlertAction,
    DataTableActions,
    IconFamily,
    NavigationPage,
    PaletteColors,
    PayorData,
    PayorRequest,
    PayorResponse,
    PermissionType,
    ResponseCodeDB,
    ToastActionId,
    TypeLoading
} from 'shared-types'
import { useActivePermission } from "ui_components/active-permission.hook"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from 'ui_components/icon.component'
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { ToastContext } from "ui_components/toast.provider"
import { PayorFilter } from "./payor-management.enum"
import { usePayorFiltersHook } from "./payor-management.filter"
import usePayorManagementFormHook from "./payor-management.form"

const toastId = ToastActionId.goals

export const usePayorManagementHook = () => {


    const {
        goBack
    } = useNavigation()

    const {
        showToast
    } = useContext(ToastContext)

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        filtersRef,
        formFilterRef,
        renderFilters,
        onGetPayorsTypes
    } = usePayorFiltersHook()

    const {
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()

    const {
        title,
        textGoBack
    } = getLabelLanguage('analytics.payor')


    const findData = useLoadingData<PayorResponse, PayorData>({ dataKey: 'data' })

    const [itemSelected, setItemSelected] = useState<PayorData>(null)
    const itemSelectedRef = useRef<PayorData>(null)
    itemSelectedRef.current = itemSelected

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const sidebarActionRef = useRef<DataTableActions>(null)
    sidebarActionRef.current = sidebarAction

    useEffect(() => {
        onGetAllPayors()
        return () => {
            onCancelGetAllPayors?.()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, PayorFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, PayorFilter.payorsType)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, PayorFilter.search)].value,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])


    const callBack = (
        enableLoading?: boolean,
        typeLoading?: TypeLoading
    ) => {
        onGetAllPayors(enableLoading, typeLoading)
        onGetPayorsTypes()
    }

    const {
        sidebar,
        renderForm,
        alertForm
    } = usePayorManagementFormHook({
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack
    })

    const onGetAllPayors = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: PayorRequest = {
            [PayorFilter.search]: data?.data?.[PayorFilter.search] ?? null,
            [PayorFilter.client]: data?.data?.[PayorFilter.client]?.code ?? null,
            [PayorFilter.numberPage]: 1,
            [PayorFilter.totalRow]: 30,
            [PayorFilter.payorsType]: data?.data?.[PayorFilter.payorsType]?.code ?? null,
            [PayorFilter.field]: findData?.sortRef?.current?.field,
            [PayorFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await AnalyticsController.getAllPayors(body)
        consoleLog('onGetAllPayors', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllPayors = async (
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
        const body: PayorRequest = {
            [PayorFilter.search]: data?.data?.[PayorFilter.search] ?? null,
            [PayorFilter.client]: data?.data?.[PayorFilter.client]?.code ?? null,
            [PayorFilter.numberPage]: findData.pageRef.current + 1,
            [PayorFilter.totalRow]: 30,
            [PayorFilter.payorsType]: data?.data?.[PayorFilter.payorsType]?.code ?? null,
            [PayorFilter.field]: findData?.sortRef?.current?.field,
            [PayorFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await AnalyticsController.getAllPayors(body)
        consoleLog('onGetAllPayors', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idPayor')
        }
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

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

    const onDeletePayor = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body = {
            idPayor: itemSelectedRef?.current?.idPayor
        }
        const result = await AnalyticsController.deletePayor(body)
        consoleLog('onDeletePayor', result, body)
        if (result?.status === ResponseCodeDB.success) await onGetAllPayors(false)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status
        })
    }

    const alert = useAlertConfirmHook({
        onClose: onCloseAlert
    })

    const onPressAction = (action: DataTableActions, data: PayorData) => {
        setSidebarAction(action)
        setItemSelected(data)
        if (action === DataTableActions.delete) {
            const tint = colors.warning as PaletteColors
            alert.onChangeDisplay(true, {
                title,
                message: 'Do you agree to delete the record?',
                subMessage: 'This action cannot be reversed',
                color: tint,
                icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
                extraData: {
                    colorClassName: 'warning',
                    action: onDeletePayor
                }
            })
        }
    }

    const validateRenderAction = () => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsPayors, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsPayors, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsPayors, AccessType.consult),
        }
        return actions
    }


    return {
        alert,
        alertForm,
        title,
        findData,
        renderFilters,
        validateRenderAction,
        onPaginateGetAllPayors,
        onCancelGetAllPayors,
        onGetAllPayors,
        onPressAction,
        renderForm,
        sidebar,
        hasPermissionProfile
    }
}