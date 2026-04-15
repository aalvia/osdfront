import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from "services/navigation.helper"
import { SecurityController } from "services/security.controller"
import {
    onCancelGetAllLocations,
    onCancelInactiveLocation
} from "services/security.use-cases"
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    DataTableActions,
    DataTableLocationAction,
    IconFamily,
    InactiveLocationRequest,
    LocationData,
    LocationRequest,
    LocationResponse,
    NavigationPage,
    PaletteColors,
    PermissionType,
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
import { truncateText } from "ui_components/truncate-text.helper"
import {
    LocationField,
    LocationFilter,
    useLocationsFiltersHook,
    useLocationsFormHook
} from '.'

const toastId = ToastActionId.locations

export const useLocationsHook = () => {

    const {
        goBack,
        navigateTo
    } = useNavigation()

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        showToast
    } = useContext(ToastContext)

    const {
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()

    const findData = useLoadingData<LocationResponse, LocationData>({ dataKey: 'data' })

    const {
        title,
        textGoBack,
        textNew
    } = getLabelLanguage('administration.locations')

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const sidebarActionRef = useRef<DataTableActions>(null)
    sidebarActionRef.current = sidebarAction

    const [itemSelected, setItemSelected] = useState<LocationData>(null)
    const itemSelectedRef = useRef<LocationData>(null)
    itemSelectedRef.current = itemSelected

    const {
        filtersRef,
        formFilterRef,
        renderFilters
    } = useLocationsFiltersHook()

    const callBack = (
        enableLoading?: boolean,
        typeLoading?: TypeLoading
    ) => {
        onGetAllLocations(enableLoading, typeLoading)
    }

    const {
        sidebar,
        renderForm
    } = useLocationsFormHook({
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack
    })

    useEffect(() => {
        onGetAllLocations()
        return () => {
            onCancelGetAllLocations?.()
            onCancelInactiveLocation?.()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, LocationFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, LocationFilter.status)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, LocationFilter.search)].value,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

    const onDeleteLocation = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: InactiveLocationRequest = {
            idLocation: itemSelectedRef?.current?.idLocation
        }
        const result = await SecurityController.inactiveLocation(body)
        consoleLog('onDeleteLocation', result, body)
        if (result?.status === ResponseCodeDB.success) await onGetAllLocations(false)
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

    const onDelete = (action: AlertAction, data: any) => {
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
        onClose: onDelete
    })

    const onGetAllLocations = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: LocationRequest = {
            [LocationFilter.search]: data?.data?.[LocationFilter.search] ?? null,
            [LocationFilter.client]: data?.data?.[LocationFilter.client]?.code ?? null,
            [LocationFilter.status]: data?.data?.[LocationFilter.status]?.code,
            [LocationFilter.numberPage]: 1,
            [LocationFilter.totalRow]: 20,
            [LocationFilter.field]: findData?.sortRef?.current?.field,
            [LocationFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await SecurityController.getAllLocations(body)
        consoleLog('onGetAllLocations', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllLocations = async (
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
        const body: LocationRequest = {
            [LocationFilter.search]: data?.data?.[LocationFilter.search] ?? null,
            [LocationFilter.client]: data?.data?.[LocationFilter.client]?.code ?? null,
            [LocationFilter.status]: data?.data?.[LocationFilter.status]?.code,
            [LocationFilter.numberPage]: findData.pageRef.current + 1,
            [LocationFilter.totalRow]: 20,
            [LocationFilter.field]: findData?.sortRef?.current?.field,
            [LocationFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await SecurityController.getAllLocations(body)
        consoleLog('onPaginateGetAllLocations', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idLocation')
        }
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const limitedProfileAlert = useAlertConfirmHook({})

    const onShowLimitedProfileAlert = async () => {
        limitedProfileAlert.onChangeDisplay(true, {
            title: "Don't miss out on all our advanced tools!",
            message: 'To continue enjoying all our integrations, modules, and personalized experiences, we invite you to purchase a Premium account.',
            color: colors.warning as PaletteColors,
            textCancel: 'Continue',
            extraData: {
                colorClassName: 'warning',
                enableContinue: true,
                enableConfirm: false,
                enableClose: true
            }
        })
    }


    const onPressAction = (action: any, data: LocationData) => {
        setSidebarAction(action)
        setItemSelected(data)
        const tint = colors.warning as PaletteColors
        switch (action) {
            case DataTableActions.delete:
                alert.onChangeDisplay(true, {
                    title,
                    message: 'Do you agree to delete the record?',
                    subMessage: 'This action cannot be reversed',
                    color: tint,
                    icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
                    extraData: {
                        colorClassName: 'warning',
                        action: onDeleteLocation
                    }
                })
                break;
            case DataTableLocationAction.viewConnections:
                if (hasAccessPermission(PermissionType.resource, NavigationPage.adminClients, AccessType.limited)) {
                    onShowLimitedProfileAlert()
                } else {
                    navigateTo(NavigationPage.adminConnections, {
                        state: {
                            location: data,
                            client: { code: data?.idExternalEnterprise, name: data?.clientName }
                        }
                    })
                }
                break
            default: break;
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
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminLocations, AccessType.create)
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

    const renderBodyValue = (data: LocationData, field: any) => {
        if (field === LocationField.status) {
            return (
                <StatusComponent value={data?.[field]} />
            );
        }
        return (
            <TextEllipsisComponent
                rawText={data?.[field]}
                text={truncateText(data?.[field])}
                numberLines={1}
            />
        )
    }

    const validateRenderAction = (value: LocationData) => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminLocations, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminLocations, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminLocations, AccessType.consult),
            [DataTableLocationAction.viewConnections]: hasAccessPermission(PermissionType.resource, NavigationPage.adminConnections, AccessType.consult),
        }
        let status = value?.status as string
        if (status?.trim?.()?.toLowerCase?.() !== 'active') actions[DataTableActions.delete] = false;
        if (status?.trim?.()?.toLowerCase?.() === 'deleted') actions[DataTableActions.update] = false;
        return actions
    }

    return {
        title,
        alert,
        limitedProfileAlert,
        sidebar,
        findData,
        renderForm,
        renderStartContent,
        renderEndContent,
        renderFilters,
        hasPermissionProfile,
        onPressAction,
        onGetAllLocations,
        onCancelGetAllLocations,
        onPaginateGetAllLocations,
        renderBodyValue,
        validateRenderAction
    }
}
