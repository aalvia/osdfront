import { InputSwitch } from "primereact/inputswitch"
import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import { ConnectionController } from "services/connection.controller"
import {
    onCancelDeleteProviderLocation,
    onCancelGetAllProviderByLocation
} from "services/connection.use-cases"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from "services/navigation.helper"
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    ConnectionType,
    DataTableActions,
    DataTableConnectionAction,
    DeleteProviderLocationRequest,
    GenericResponse,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ProviderLocationData,
    ProviderLocationRequest,
    ProviderLocationResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeLoading,
    UserResponseData
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { AuthenticationFactorComponent } from "ui_components/authentication-factor.hook"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { ImageComponent } from "ui_components/image.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { StatusComponent } from "ui_components/status.component"
import { TextEllipsisComponent } from "ui_components/text-ellipsis.component"
import { ToastContext } from "ui_components/toast.provider"
import { truncateText } from "ui_components/truncate-text.helper"
import {
    ConnectionField,
    useConnectionFormHook,
    useConnectionDetailFormHook,
    ConnectionFilter,
    useConnectionsFiltersHook
} from '.'
import { getIndexField } from "ui_components/get-index-field.helper"

const toastId = ToastActionId.users

export const useConnectionsHook = () => {

    const {
        goBack
    } = useNavigation()

    const {
        state = {}
    } = useLocation()

    const {
        location,
        client
    } = { ...state }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        showToast
    } = useContext(ToastContext)

    const {
        hasAccessPermission
    } = useActivePermission()

    const findData = useLoadingData<ProviderLocationResponse, ProviderLocationData>({ dataKey: 'data' })
    const apiData = useLoadingData()

    const {
        title,
        textGoBack,
        textNew
    } = getLabelLanguage('administration.connections')

    const [sidebarAction, setSidebarAction] = useState(null)
    const sidebarActionRef = useRef(null)
    sidebarActionRef.current = sidebarAction

    const [itemSelected, setItemSelected] = useState<ProviderLocationData>(null)
    const itemSelectedRef = useRef<ProviderLocationData>(null)
    itemSelectedRef.current = itemSelected

    const {
        filtersRef,
        formFilterRef,
        renderFilters
    } = useConnectionsFiltersHook()

    const callBack = (
        enableLoading?: boolean,
        typeLoading?: TypeLoading
    ) => {
        onGetAllProviderByLocation(enableLoading, typeLoading)
    }

    const {
        sidebarConnection,
        renderConnectionForm,
        alertConnection
    } = useConnectionFormHook({
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack,
        client,
        location
    })

    const {
        sidebarConnectionDetail,
        renderConnectionDetailForm
    } = useConnectionDetailFormHook({
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack,
        client,
        location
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

    const alertFactor = useAlertConfirmHook({
        onClose: onCloseAlert
    })

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alertFactor.onGetAlertData()
        const success = result.status === ResponseCodeDB.success
        if (success) {
            consoleLog('onHandlerSubmit', data)
            data?.extraData?.action?.()
            alertFactor.onChangeDisplay(false)
        }
    }

    useEffect(() => {
        onGetAllProviderByLocation()
        return () => {
            onCancelGetAllProviderByLocation()
            onCancelDeleteProviderLocation()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, ConnectionFilter.status)].value?.code,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

    const filterSearch = useMemo(() => {
        return filtersRef?.current?.[getIndexField(filtersRef.current, ConnectionFilter.search)].value
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, ConnectionFilter.search)].value
    ])

    const onGetAllProviderByLocation = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: ProviderLocationRequest = {
            idLocation: location?.idLocation,
            [ConnectionFilter.status]: data?.data?.[ConnectionFilter.status]?.code,
            [ConnectionFilter.numberPage]: 1,
            [ConnectionFilter.field]: findData?.sortRef?.current?.field,
            [ConnectionFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await ConnectionController.getAllProviderByLocation(body)
        consoleLog('onGetAllProviderByLocation', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllProviderByLocation = async (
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
        const body: ProviderLocationRequest = {
            idLocation: location?.idLocation,
            [ConnectionFilter.status]: data?.data?.[ConnectionFilter.status]?.code,
            [ConnectionFilter.numberPage]: findData.pageRef.current + 1,
            [ConnectionFilter.field]: findData?.sortRef?.current?.field,
            [ConnectionFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await ConnectionController.getAllProviderByLocation(body)
        consoleLog('onPaginateGetAllProviderByLocation', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idProviderLocation')
        }
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onDeleteProviderLocation = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: DeleteProviderLocationRequest = {
            idProviderLocation: itemSelectedRef?.current?.idProviderLocation
        }
        const result = await ConnectionController.deleteProviderLocation(body)
        consoleLog('onDeleteProviderLocation', result)
        if (result?.status === ResponseCodeDB.success) await onGetAllProviderByLocation(false)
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

    const onDelete = async () => {
        setSidebarAction(null)
        setItemSelected(null)
        await onDeleteProviderLocation()
    }

    const onPressAction = (action: DataTableActions, data: UserResponseData) => {
        setSidebarAction(action)
        if (data) setItemSelected(data)
        const tint = colors.warning as PaletteColors
        if (action === DataTableActions.delete) {
            alertFactor.onChangeDisplay(true, {
                message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} />,
                color: tint,
                extraData: {
                    colorClassName: 'warning',
                    action: () => onDelete(),
                    enableConfirm: false,
                    enableCancel: false,
                    enableClose: true
                }
            });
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
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminConnections, AccessType.create)
        const isLocationActive = location?.status?.trim?.()?.toLowerCase?.() === 'active';
        if (hasPermission && isLocationActive) {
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

    const canEditActiveApi = (data: ProviderLocationData) => {
        let status = data?.status as string
        return hasAccessPermission(PermissionType.resource, NavigationPage.adminConnections, AccessType.edit)
            && status?.trim?.()?.toLowerCase?.() === 'active';
    }

    const onChangeApiActive = async (data: ProviderLocationData) => {
        apiData.onChangeLoading(
            true
        )
        let result: GenericResponse = null
        result = await ConnectionController.apiProviderLocation({
            idProviderLocation: data?.idProviderLocation,
            api: !data?.api
        })
        apiData.setData(result)
        consoleLog('onChangeApiActive', result)
        if (result?.status === ResponseCodeDB.success) await onGetAllProviderByLocation(false)
        apiData.onChangeLoading(
            false
        )
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status
        })
    }

    const INACTIVE_LOCATION_API_MESSAGE = 'We\'re sorry, the API cannot be activated because the location is currently inactive';

    const onConfirmApiActive = (data: ProviderLocationData) => {
        const isLocationActive = location?.status?.trim?.()?.toLowerCase?.() === 'active';
        if (!isLocationActive) {
            showToast({
                id: toastId,
                title: title,
                subtitle: INACTIVE_LOCATION_API_MESSAGE,
                resultCode: ResponseCodeDB.error
            });
            return;
        }
        const tint = colors.warning as PaletteColors
        alertFactor.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onChangeApiActive(data),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true
            }
        });
    }


    const renderBodyValue = (data: ProviderLocationData, field: any) => {
        switch (field) {
            case ConnectionField.status:
                return (
                    <StatusComponent value={data?.[field]} />
                )
            case ConnectionField.api:
                return (
                    <InputSwitch
                        checked={data?.api}
                        disabled={!canEditActiveApi(data)}
                        onChange={() => onConfirmApiActive(data)}
                    />
                );
            case 'name':
                return (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center'
                    }}>
                        <ImageComponent
                            width='25'
                            height='25'
                            source={data?.image?.url}
                            style={{
                                objectFit: 'contain'
                            }}
                            container={{
                                height: 25,
                                width: 25,
                                marginRight: 5
                            }}
                        />
                        <div style={{
                            maxWidth: 100
                        }}>
                            <TextEllipsisComponent
                                rawText={data?.[field]}
                                text={truncateText(data?.[field])}
                                numberLines={1}
                            />
                        </div>
                    </div>
                );
            default:
                return (
                    <TextEllipsisComponent
                        rawText={data?.[field]}
                        text={truncateText(data?.[field])}
                        numberLines={1}
                    />
                )
        }
    }

    const validateRenderAction = (value: ProviderLocationData) => {
        const enableEdit = value?.hasDetail
        const isLocationActive = location?.status?.trim?.()?.toLowerCase?.() === 'active';
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminConnections, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminConnections, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminConnections, AccessType.consult),
            [DataTableConnectionAction.viewDetail]: enableEdit && hasAccessPermission(PermissionType.resource, NavigationPage.adminConnections, AccessType.consult),
            [DataTableConnectionAction.createDetail]: !enableEdit && hasAccessPermission(PermissionType.resource, NavigationPage.adminConnections, AccessType.create),
            [DataTableConnectionAction.updateDetail]: enableEdit && hasAccessPermission(PermissionType.resource, NavigationPage.adminConnections, AccessType.edit)
        }
        let status = value?.status as string
        if (status?.trim?.()?.toLowerCase?.() !== 'active' || !isLocationActive) {
            actions[DataTableActions.delete] = false;
        }
        if (status?.trim?.()?.toLowerCase?.() === 'deleted' || !isLocationActive) {
            actions[DataTableActions.update] = false;
            actions[DataTableConnectionAction.createDetail] = false;
            actions[DataTableConnectionAction.updateDetail] = false;
        }
        return actions
    }

    return {
        title,
        filterSearch,
        sidebarConnection,
        findData,
        onPressAction,
        renderConnectionForm,
        renderStartContent,
        renderEndContent,
        alertFactor,
        alertConnection,
        location,
        sidebarConnectionDetail,
        renderConnectionDetailForm,
        renderFilters,
        renderBodyValue,
        validateRenderAction,
        onGetAllProviderByLocation,
        onPaginateGetAllProviderByLocation,
        onCancelGetAllProviderByLocation
    }
}