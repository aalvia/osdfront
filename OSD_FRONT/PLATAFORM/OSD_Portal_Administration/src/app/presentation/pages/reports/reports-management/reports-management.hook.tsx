import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from "services/navigation.helper"
import { SecurityController } from "services/security.controller"
import { onCancelGetAllReports, onCancelInactiveReport } from "services/security.use-cases"
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    DataTableActions,
    IconFamily,
    NavigationPage,
    NavigationPageOptions,
    PaletteColors,
    PermissionType,
    ReportData,
    ReportRequest,
    ReportResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeLoading
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { StatusComponent } from "ui_components/status.component"
import { TextEllipsisComponent } from "ui_components/text-ellipsis.component"
import { ToastContext } from "ui_components/toast.provider"
import { useReportsFiltersHook } from '.'
import { ReportField, ReportFilter } from '..'

const toastId = ToastActionId.reports

export const useReportsManagementHook = () => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        showToast
    } = useContext(ToastContext)

    const {
        navigateTo,
        goBack
    } = useNavigation()

    const {
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()

    const {
        title,
        textGoBack,
        textNew
    } = getLabelLanguage('administration.reports')

    const findData = useLoadingData<ReportResponse, ReportData>({ dataKey: 'data' })

    const [itemSelected, setItemSelected] = useState<ReportData>(null)
    const itemSelectedRef = useRef<ReportData>(null)
    itemSelectedRef.current = itemSelected

    const {
        filtersRef,
        formFilterRef,
        renderFilters
    } = useReportsFiltersHook()

    useEffect(() => {
        onGetAllReports()
        return () => {
            onCancelGetAllReports?.()
            onCancelInactiveReport?.()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, ReportFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, ReportFilter.status)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, ReportFilter.search)].value,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

    const onDeleteReport = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        consoleLog('onDeleteReport', itemSelectedRef?.current)
        const result = await SecurityController.inactiveReport({
            idItemReport: itemSelectedRef?.current?.idItemReport
        })
        if (result?.status === ResponseCodeDB.success) await onGetAllReports(false)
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

    const onDelete = (action?: AlertAction) => {
        if (action === AlertAction.confirm) {
            onDeleteReport()
        }
    }

    const alert = useAlertConfirmHook({
        onClose: onDelete
    })

    const onGetAllReports = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: ReportRequest = {
            [ReportFilter.search]: data?.data?.[ReportFilter.search] ?? null,
            [ReportFilter.client]: data?.data?.[ReportFilter.client]?.code ?? null,
            [ReportFilter.status]: data?.data?.[ReportFilter.status]?.code,
            [ReportFilter.numberPage]: 1,
            [ReportFilter.totalRow]: 20,
            [ReportFilter.field]: findData?.sortRef?.current?.field,
            [ReportFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await SecurityController.getAllReports(body)
        consoleLog('onGetAllReports', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllReports = async (
        enableLoading = true,
        typeLoading = TypeLoading.page
    ) => {
        if (!findData?.canPaginate) return null
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: ReportRequest = {
            [ReportFilter.search]: data?.data?.[ReportFilter.search] ?? null,
            [ReportFilter.client]: data?.data?.[ReportFilter.client]?.code ?? null,
            [ReportFilter.status]: data?.data?.[ReportFilter.status]?.code,
            [ReportFilter.numberPage]: findData.pageRef.current + 1,
            [ReportFilter.totalRow]: 20,
            [ReportFilter.field]: findData?.sortRef?.current?.field,
            [ReportFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await SecurityController.getAllReports(body)
        consoleLog('onPaginateGetAllReports', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idItemReport')
        }
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPressAction = (action: DataTableActions, data: ReportData) => {
        if (data) setItemSelected(data)
        const tint = colors.warning as PaletteColors
        let params: NavigationPageOptions = undefined
        switch (action) {
            case DataTableActions.create:
                navigateTo(
                    NavigationPage.adminReportsCreate,
                )
                break;
            case DataTableActions.update:
                params = { state: { idItemReport: data?.idItemReport } }
                navigateTo(
                    NavigationPage.adminReportsUpdate,
                    params
                )
                break;
            case DataTableActions.view:
                params = { state: { idItemReport: data?.idItemReport } }
                navigateTo(
                    NavigationPage.adminReportsView,
                    params
                )
                break;
            case DataTableActions.delete:
                alert.onChangeDisplay(true, {
                    title: 'Are you sure to delete this element',
                    message: 'This action cannot be reversed',
                    color: tint,
                    icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
                    extraData: {
                        colorClassName: 'warning',
                        action: onDeleteReport
                    }
                })
                break;
            default:

                break;
        }
    }

    const renderStartContent = useMemo(() => {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center'
            }}>
                <ButtonComponent
                    textButton={textGoBack}
                    rounded={false}
                    onPressButton={goBack}
                    icon='pi pi-arrow-left'
                    iconPos={ButtonIconPosition.left}
                    className='btn-white btn-icon'
                    container={{
                        borderRadius: 5
                    }}
                />
            </div>
        )
    }, [])

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminReports, AccessType.create)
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

    const renderBodyValue = (data: ReportData, field: any) => {
        if (field === ReportField.status) {
            return (
                <StatusComponent value={data?.[field]} />
            );
        }
        return (
            <TextEllipsisComponent
                text={data?.[field]}
                numberLines={1}
            />
        )
    }

    const validateRenderAction = (value: ReportData) => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminReports, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminReports, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminReports, AccessType.consult)
        }
        let status = value?.status as string
        if (status?.trim?.()?.toLowerCase?.() !== 'active') actions[DataTableActions.delete] = false;
        if (status?.trim?.()?.toLowerCase?.() === 'deleted') actions[DataTableActions.update] = false;
        return actions
    }

    return {
        title,
        alert,
        findData,
        renderStartContent,
        renderEndContent,
        renderFilters,
        onGetAllReports,
        onCancelGetAllReports,
        onPaginateGetAllReports,
        hasPermissionProfile,
        onPressAction,
        validateRenderAction,
        renderBodyValue
    }
}