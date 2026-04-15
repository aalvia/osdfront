import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AnalyticsController } from 'services/analytics.controller'
import { onCancelGetAllGoals } from 'services/analytics.use-cases'
import { consoleLog } from 'services/console-log.helper'
import { formatCurrency } from 'services/currency.helper'
import { useNavigation } from 'services/navigation.helper'
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    DataTableActions,
    DeleteGoalRequest,
    GoalData,
    GoalRequest,
    GoalResponse,
    IconFamily,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    ToastActionId,
    TypeLoading
} from 'shared-types'
import { useActivePermission } from 'ui_components/active-permission.hook'
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook'
import { ButtonComponent } from 'ui_components/button.component'
import { DictionaryContext } from 'ui_components/dictionary.provider'
import { getIndexField } from 'ui_components/get-index-field.helper'
import { IconComponent } from 'ui_components/icon.component'
import { useLoadingData } from 'ui_components/loading-data.hook'
import { colors } from 'ui_components/resources.util'
import { TextEllipsisComponent } from 'ui_components/text-ellipsis.component'
import { ToastContext } from 'ui_components/toast.provider'
import {
    GoalField,
    GoalFilter,
    useGoalManagementFormHook,
    useGoalsFiltersHook
} from '.'

const toastId = ToastActionId.goals

export const useGoalManagementHook = () => {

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
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()

    const {
        title,
        textNew,
        textGoBack
    } = getLabelLanguage('analytics.goal.management')

    const findData = useLoadingData<GoalResponse, GoalData>({ dataKey: 'data' })

    const [itemSelected, setItemSelected] = useState<GoalData>(null)
    const itemSelectedRef = useRef<GoalData>(null)
    itemSelectedRef.current = itemSelected

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const sidebarActionRef = useRef<DataTableActions>(null)
    sidebarActionRef.current = sidebarAction

    const {
        filtersRef,
        formFilterRef,
        renderFilters,
        onGetGoalClients
    } = useGoalsFiltersHook()

    const callBack = (
        enableLoading?: boolean,
        typeLoading?: TypeLoading
    ) => {
        onGetAllGoals(enableLoading, typeLoading)
        onGetGoalClients()
    }

    const {
        sidebar,
        renderForm
    } = useGoalManagementFormHook({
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
        onGetAllGoals()
        return () => {
            onCancelGetAllGoals?.()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, GoalFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, GoalFilter.status)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, GoalFilter.search)].value,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

    const onPressAction = (action: DataTableActions, data: GoalData) => {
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
                    action: onDeleteGoal
                }
            })
        }
    }

    const onGetAllGoals = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: GoalRequest = {
            [GoalFilter.search]: data?.data?.[GoalFilter.search] ?? null,
            [GoalFilter.client]: data?.data?.[GoalFilter.client]?.code ?? null,
            [GoalFilter.status]: data?.data?.[GoalFilter.status]?.code,
            [GoalFilter.numberPage]: 1,
            [GoalFilter.totalRow]: 20,
            [GoalFilter.field]: findData?.sortRef?.current?.field,
            [GoalFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await AnalyticsController.getAllGoals(body)
        consoleLog('onGetAllGoals', result, body, data)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllGoals = async (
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
        const body: GoalRequest = {
            [GoalFilter.search]: data?.data?.[GoalFilter.search] ?? null,
            [GoalFilter.client]: data?.data?.[GoalFilter.client]?.code ?? null,
            [GoalFilter.status]: data?.data?.[GoalFilter.status]?.code,
            [GoalFilter.numberPage]: findData.pageRef.current + 1,
            [GoalFilter.totalRow]: 20,
            [GoalFilter.field]: findData?.sortRef?.current?.field,
            [GoalFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await AnalyticsController.getAllGoals(body)
        consoleLog('onPaginateGetAllGoals', result, body)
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

    const onDeleteGoal = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: DeleteGoalRequest = {
            idGoal: itemSelectedRef?.current?.idGoal
        }
        const result = await AnalyticsController.deleteGoal(body)
        consoleLog('onDeleteGoal', result, body)
        if (result?.status === ResponseCodeDB.success) await onGetAllGoals(false)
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

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsGoal, AccessType.create)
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

    const renderBodyValue = (data: GoalData, field: any) => {
        if (field === GoalField.amount) {
            const amount = formatCurrency(data?.[field] ?? 0, 'USD')
            return (
                <TextEllipsisComponent
                    rawText={amount}
                    text={amount}
                    numberLines={1}
                />
            )
        } else {
            return (
                <TextEllipsisComponent
                    rawText={data?.[field]}
                    text={data?.[field]}
                    numberLines={1}
                />
            )
        }
    }

    const validateRenderAction = () => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsGoal, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsGoal, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminAnalyticsGoal, AccessType.consult),
        }
        return actions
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
        onPaginateGetAllGoals,
        onCancelGetAllGoals,
        onGetAllGoals,
        renderBodyValue,
        validateRenderAction,
        hasPermissionProfile
    }
}