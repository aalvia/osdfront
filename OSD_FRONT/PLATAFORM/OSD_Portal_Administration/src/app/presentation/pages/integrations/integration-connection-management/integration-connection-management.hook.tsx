import { InputSwitch } from "primereact/inputswitch"
import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import { ConnectionController } from "services/connection.controller"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from "services/navigation.helper"
import {
    onCancelGetAllProviderIntegrations
} from "services/security.use-cases"
import {
    AccessType,
    AlertAction,
    ApiIntegrationConnectionRequest,
    ButtonIconPosition,
    DataTableActions,
    DeleteIntegrationConnectionRequest,
    GenericResponse,
    IconFamily,
    IntegrationConnectionData,
    IntegrationConnectionRequest,
    IntegrationConnectionResponse,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    StatusType,
    ToastActionId,
    TypeLoading,
    UserProfileType
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { AuthenticationFactorComponent } from "ui_components/authentication-factor.hook"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { ImageComponent } from "ui_components/image.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { TextEllipsisComponent } from "ui_components/text-ellipsis.component"
import { ToastContext } from "ui_components/toast.provider"
import {
    IntegrationConnectionManagementFilter,
    useIntegrationConnectionManagementFiltersHook
} from '.'

const toastId = ToastActionId.locations

export const useIntegrationConnectionManagementHook = () => {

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

    const {
        state = {}
    } = useLocation()

    const {
        integration
    } = { ...state }

    const findData = useLoadingData<IntegrationConnectionResponse, IntegrationConnectionData>({ dataKey: 'data' })

    const {
        title,
        textGoBack,
        textNew
    } = getLabelLanguage('administration.integrationConnectionManagement')

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const sidebarActionRef = useRef<DataTableActions>(null)
    sidebarActionRef.current = sidebarAction

    const [itemSelected, setItemSelected] = useState<IntegrationConnectionData>(null)
    const itemSelectedRef = useRef<IntegrationConnectionData>(null)
    itemSelectedRef.current = itemSelected

    const {
        filtersRef,
        formFilterRef,
        renderFilters
    } = useIntegrationConnectionManagementFiltersHook()

    useEffect(() => {
        onGetAllProviderIntegrations()
        return () => {
            onCancelGetAllProviderIntegrations()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationConnectionManagementFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationConnectionManagementFilter.status)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationConnectionManagementFilter.search)].value,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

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

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alert.onGetAlertData()
        const success = result.status === ResponseCodeDB.success
        if (success) {
            consoleLog('onHandlerSubmit', data)
            data?.extraData?.action?.()
            alert.onChangeDisplay(false)
        }
    }

    const onGetAllProviderIntegrations = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const data = formFilterRef?.current?.onPressSubmit?.()
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: IntegrationConnectionRequest = {
            [IntegrationConnectionManagementFilter.client]: data?.data?.[IntegrationConnectionManagementFilter.client]?.code,
            [IntegrationConnectionManagementFilter.status]: data?.data?.[IntegrationConnectionManagementFilter.status]?.code,
            [IntegrationConnectionManagementFilter.search]: data?.data?.[IntegrationConnectionManagementFilter.search],
            [IntegrationConnectionManagementFilter.provider]: integration?.idProvider,
            [IntegrationConnectionManagementFilter.numberPage]: 1,
            [IntegrationConnectionManagementFilter.totalRow]: 20,
            [IntegrationConnectionManagementFilter.field]: findData?.sortRef?.current?.field,
            [IntegrationConnectionManagementFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await ConnectionController.getAllProviderIntegrations(body)
        consoleLog('onGetAllProviderIntegrations', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllProviderIntegrations = async (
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
        const body: IntegrationConnectionRequest = {
            [IntegrationConnectionManagementFilter.client]: data?.data?.[IntegrationConnectionManagementFilter.client]?.code,
            [IntegrationConnectionManagementFilter.status]: data?.data?.[IntegrationConnectionManagementFilter.status]?.code,
            [IntegrationConnectionManagementFilter.search]: data?.data?.[IntegrationConnectionManagementFilter.search],
            [IntegrationConnectionManagementFilter.provider]: integration?.idProvider,
            [IntegrationConnectionManagementFilter.numberPage]: findData.pageRef.current + 1,
            [IntegrationConnectionManagementFilter.totalRow]: 20,
            [IntegrationConnectionManagementFilter.field]: findData?.sortRef?.current?.field,
            [IntegrationConnectionManagementFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await ConnectionController.getAllProviderIntegrations(body)
        consoleLog('onPaginateGetAllLocations', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idProviderIntegration')
        }
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onDeleteProviderIntegration = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: DeleteIntegrationConnectionRequest = {
            idProviderIntegration: itemSelectedRef?.current?.idProviderIntegration
        }
        const result = await ConnectionController.deleteProviderIntegration(body)
        consoleLog('onDeleteProviderIntegration', result, body)
        if (result?.status === ResponseCodeDB.success) await onGetAllProviderIntegrations(false)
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

    const onChangeApiProviderIntegration = async (data: IntegrationConnectionData) => {
        findData.onChangeLoading(
            true
        )
        let result: GenericResponse = null
        const body: ApiIntegrationConnectionRequest = {
            idProviderIntegration: data?.idProviderIntegration,
            api: !data?.api
        }
        result = await ConnectionController.changeApiProviderIntegration(body)
        consoleLog('onChangeApiProviderIntegration', result, body)
        if (result?.status === ResponseCodeDB.success) await onGetAllProviderIntegrations(false)
        findData.onChangeLoading(
            false
        )
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status
        })
    }

    const onPressAction = (action: any, data?: IntegrationConnectionData) => {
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
                        action: onDeleteProviderIntegration
                    }
                })
                break;
            case DataTableActions.create:
                navigateTo(NavigationPage.adminIntegrationConnectionCreate, {
                    state: {
                        integration,
                        client: filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationConnectionManagementFilter.client)]?.value
                    }
                })
                break
            case DataTableActions.update:
                navigateTo(NavigationPage.adminIntegrationConnectionUpdate, {
                    state: {
                        integration,
                        connection: data,
                        client: filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationConnectionManagementFilter.client)]?.value
                    }
                })
                break
            case DataTableActions.view:
                navigateTo(NavigationPage.adminIntegrationConnectionView, {
                    state: {
                        integration,
                        connection: data,
                        client: filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationConnectionManagementFilter.client)]?.value
                    }
                })
                break
            default: break;
        }
    }

    const renderStartContent = useMemo(() => {
        if (!filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationConnectionManagementFilter.client)]?.value) return null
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
        const selectedClient = filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationConnectionManagementFilter.client)]?.value
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationConnectionManagement, AccessType.create)
        const isAdminProfile = hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])
        if ((hasPermission && !isAdminProfile) || (isAdminProfile && selectedClient?.code)) {
            return (
                <div>
                    <ButtonComponent
                        textButton={textNew}
                        rounded={false}
                        onPressButton={() => onPressAction(DataTableActions.create)}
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
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationConnectionManagementFilter.client)]?.value?.code
    ])

    const onDisplayAlertChangeApi = (data: IntegrationConnectionData) => {
        const tint = colors.warning as PaletteColors
        alert.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onChangeApiProviderIntegration(data),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true
            }
        });
    }

    const renderBodyValue = (data: IntegrationConnectionData, field: any) => {
        let status = data?.status as string
        const enable = hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationConnectionManagement, AccessType.edit) && (
            status == StatusType.active || status == StatusType.inactive
        );
        switch (field) {
            case 'api':
                return (
                    <InputSwitch
                        checked={data?.api}
                        disabled={!enable}
                        onChange={() => onDisplayAlertChangeApi(data)}
                    />
                );
            case 'dataSource':
                return (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center'
                    }}>
                        <ImageComponent
                            width='25'
                            height='25'
                            source={integration?.image?.url}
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
                                text={data?.[field]}
                                numberLines={1}
                            />
                        </div>
                    </div>
                );
            default:
                return (
                    <TextEllipsisComponent
                        rawText={data?.[field]}
                        text={data?.[field]}
                        numberLines={1}
                    />
                )
        }
    }

    const validateRenderAction = (value: IntegrationConnectionData) => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationConnectionManagement, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationConnectionManagement, AccessType.delete),
            [DataTableActions.view]: false,
        }
        let status = value?.status as string
        if (status === StatusType.deleted) actions[DataTableActions.update] = false;
        return actions
    }

    return {
        title,
        textGoBack,
        alert,
        findData,
        renderStartContent,
        renderEndContent,
        renderFilters,
        integration,
        hasPermissionProfile,
        onPressAction,
        onGetAllProviderIntegrations,
        onPaginateGetAllProviderIntegrations,
        onCancelGetAllProviderIntegrations,
        renderBodyValue,
        validateRenderAction,
        goBack,
    }
}
