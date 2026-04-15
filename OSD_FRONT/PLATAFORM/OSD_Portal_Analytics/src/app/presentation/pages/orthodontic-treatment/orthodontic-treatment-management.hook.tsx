import React, { useContext, useEffect, useRef, useState } from "react"
import { AnalyticsController } from "services/analytics.controller"
import { onCancelGetAllOrthodonticTreatments } from "services/analytics.use-cases"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from 'services/navigation.helper'
import {
    AccessType,
    AlertAction,
    DataTableActions,
    DeleteOrthodonticTreatmentRequest,
    IconFamily,
    NavigationPage,
    OrthodonticTreatmentData,
    OrthodonticTreatmentRequest,
    OrthodonticTreatmentResponse,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    ToastActionId,
    TypeLoading
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from 'ui_components/icon.component'
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { ToastContext } from "ui_components/toast.provider"
import { useOrthodonticTreatmentManagementFormHook } from "."
import { OrthodonticTreatmentFilter } from "./orthodontic-treatment-management.enum"
import { useOrthodonticTreatmentFilterHook } from "./orthodontic-treatment-management.filter"



const toastId = ToastActionId.orthodontics


export const useOrthodonticTreatmentManagementHook = () => {

    const {
        goBack
    } = useNavigation()

    const {
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()


    const {
        filtersRef,
        formFilterRef,
        renderFilters
    } = useOrthodonticTreatmentFilterHook()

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

    const {
        showToast
    } = useContext(ToastContext)

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        title = 'Orthodontic Treatment',
    } = getLabelLanguage('analytics.orthodonticTreatment.management')


    const [itemSelected, setItemSelected] = useState<OrthodonticTreatmentData>(null)
    const itemSelectedRef = useRef<OrthodonticTreatmentData>(null)
    itemSelectedRef.current = itemSelected

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const sidebarActionRef = useRef<DataTableActions>(null)
    sidebarActionRef.current = sidebarAction
    const findData = useLoadingData<OrthodonticTreatmentResponse, OrthodonticTreatmentData>({ dataKey: 'data' })


    const callBack = (
        enableLoading?: boolean,
        typeLoading?: TypeLoading
    ) => {
        onGetAllOrthodonticsTreatments(enableLoading, typeLoading)
    }

    const {
        sidebar,
        renderForm
    } = useOrthodonticTreatmentManagementFormHook({
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack
    })

    useEffect(() => {
        onGetAllOrthodonticsTreatments()
        return () => {
            onCancelGetAllOrthodonticTreatments()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, OrthodonticTreatmentFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, OrthodonticTreatmentFilter.search)].value,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

    const onGetAllOrthodonticsTreatments = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: OrthodonticTreatmentRequest = {
            [OrthodonticTreatmentFilter.search]: data?.data?.[OrthodonticTreatmentFilter.search] ?? null,
            [OrthodonticTreatmentFilter.client]: data?.data?.[OrthodonticTreatmentFilter.client]?.code ?? null,
            [OrthodonticTreatmentFilter.numberPage]: 1,
            [OrthodonticTreatmentFilter.totalRow]: 20,
            [OrthodonticTreatmentFilter.field]: findData?.sortRef?.current?.field,
            [OrthodonticTreatmentFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await AnalyticsController.getAllOrthodonticsTreatments(body)
        consoleLog('onGetAllOrthodonticsTreatments', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllOrthodonticTreatments = async (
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
        const body: OrthodonticTreatmentRequest = {
            [OrthodonticTreatmentFilter.search]: data?.data?.[OrthodonticTreatmentFilter.search] ?? null,
            [OrthodonticTreatmentFilter.client]: data?.data?.[OrthodonticTreatmentFilter.client]?.code ?? null,
            [OrthodonticTreatmentFilter.numberPage]: findData.pageRef.current + 1,
            [OrthodonticTreatmentFilter.totalRow]: 20,
            [OrthodonticTreatmentFilter.field]: findData?.sortRef?.current?.field,
            [OrthodonticTreatmentFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await AnalyticsController.getAllOrthodonticsTreatments(body)
        consoleLog('onPaginateGetAllOrthodonticTreatments', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idGoal')
        }
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPressAction = (action: DataTableActions, data: OrthodonticTreatmentData) => {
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
                    action: onDeleteOrthodonticTreatment
                }
            })
        }
    }

    const onDeleteOrthodonticTreatment = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: DeleteOrthodonticTreatmentRequest = {
            IdOrthodonticTreatment: itemSelectedRef?.current?.idOrthodonticsTreatment
        }
        const result = await AnalyticsController.deleteOrthodonticTreatment(body)
        consoleLog('onDeleteOrthodonticTreatment', result, body)
        if (result?.status === ResponseCodeDB.success) await onGetAllOrthodonticsTreatments(false)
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


    const validateRenderAction = () => {
        return {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsOrthodonticTreatment, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsOrthodonticTreatment, AccessType.delete),
        }
    }

    return {
        renderFilters,
        findData,
        onPressAction,
        validateRenderAction,
        title,
        alert,
        sidebar,
        renderForm,
        hasPermissionProfile,
        onPaginateGetAllOrthodonticTreatments,
        onCancelGetAllOrthodonticTreatments,
        onGetAllOrthodonticsTreatments
    }

}