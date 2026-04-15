import { InputSwitch } from "primereact/inputswitch"
import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import { ConnectionController } from "services/connection.controller"
import { onCancelCreateConnectionClientUrl, onCancelDeleteConnectionClient, onCancelGetListConnection, onCancelGetUrlConnection } from "services/connection.use-cases"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from "services/navigation.helper"
import {
    AccessType,
    AlertAction,
    ApiIntegrationConnectionRequest,
    ButtonIconPosition,
    ConnectionUrlRequestBase,
    CreateConnectionUrlData,
    CreateConnectionUrlResponse,
    DataTableActions,
    GenericResponse,
    GetUrlConnectionData,
    GetUrlConnectionRequest,
    GetUrlConnectionResponse,
    IconFamily,
    ListConnectionData,
    ListConnectionResponse,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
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
import { StatusComponent } from "ui_components/status.component"
import { TextEllipsisComponent } from "ui_components/text-ellipsis.component"
import { ToastContext } from "ui_components/toast.provider"
import { truncateText } from "ui_components/truncate-text.helper"
import {
    IntegrationManagementField,
    IntegrationManagementFilter,
    useIntegrationManagementFiltersHook
} from '.'

const toastId = ToastActionId.locations

export const useIntegrationManagementHook = () => {

    const {
        goBack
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

    const findDataOrigin = useLoadingData<ListConnectionResponse, ListConnectionData>({ dataKey: 'data' })
    const findData = useLoadingData<ListConnectionResponse, ListConnectionData>({ dataKey: 'data' })
    const iframeUrl = useLoadingData<CreateConnectionUrlResponse, CreateConnectionUrlData>({ dataKey: 'data' })
    const urlConnection = useLoadingData<GetUrlConnectionResponse, GetUrlConnectionData>({ dataKey: 'data' })

    const {
        title,
        textGoBack,
        textNew
    } = getLabelLanguage('administration.integrationManagement')

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const sidebarActionRef = useRef<DataTableActions>(null)
    sidebarActionRef.current = sidebarAction

    const [itemSelected, setItemSelected] = useState<ListConnectionData>(null)
    const itemSelectedRef = useRef<ListConnectionData>(null)
    itemSelectedRef.current = itemSelected
    const apiData = useLoadingData()

    const {
        filtersRef,
        formFilterRef,
        renderFilters
    } = useIntegrationManagementFiltersHook()

    useEffect(() => {
        onGetListConnection()
        return () => {
            onCancelGetListConnection?.()
            onCancelGetUrlConnection?.()
            onCancelCreateConnectionClientUrl?.()
            onCancelDeleteConnectionClient?.()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationManagementFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationManagementFilter.statusConnection)].value?.code,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

    useEffect(() => {
        onSearchListConnection()
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationManagementFilter.search)].value
    ])

    const selectedClient = useMemo(() => {
        return filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationManagementFilter.client)].value;
    }, [filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationManagementFilter.client)].value?.code])

    const onDeleteConnection = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: GetUrlConnectionRequest = {
            idConnection: itemSelectedRef?.current.id,
            idAccount: itemSelectedRef?.current?.idAccount
        }
        const result = await ConnectionController.deleteConnectionClient(body)
        consoleLog('onDeleteConnection', result, body)
        if (result?.status === ResponseCodeDB.success) await onGetListConnection(false)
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

    const alertFactor = useAlertConfirmHook()

    const onGetListConnection = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const data = formFilterRef?.current?.onPressSubmit?.()
        if (hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) && !data?.data?.[IntegrationManagementFilter.client]?.code) {
            let dataReset = { ...findData.data };
            dataReset.data = [];
            findData.setData(data);
            return;
        }
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: ConnectionUrlRequestBase = {
            [IntegrationManagementFilter.client]: data?.data?.[IntegrationManagementFilter.client]?.code ?? null,
            [IntegrationManagementFilter.statusConnection]: data?.data?.[IntegrationManagementFilter.statusConnection]?.code,
            [IntegrationManagementFilter.integration]: integration?.codeIntegration,
            [IntegrationManagementFilter.field]: findData?.sortRef?.current?.field,
            [IntegrationManagementFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await ConnectionController.getListConnection(body)
        consoleLog('onGetListConnection', result, body)
        if (!result) return null
        findData.setData(result)
        findDataOrigin.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const getNewItems = (item: ListConnectionData, search: string) => {
        return (
            item.name?.toLowerCase().includes(search?.toLowerCase()) ||
            item.statusConnection?.toLowerCase().includes(search?.toLowerCase()) ||
            item.dataSource?.toLowerCase().includes(search?.toLowerCase())
        )
    }

    const onSearchListConnection = () => {
        const enableLoading = true
        const typeLoading: TypeLoading = TypeLoading.find
        const search = filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationManagementFilter.search)].value;
        if (!search) return null;
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const items = findDataOrigin.getDataList();
        const newItems = items.filter(item => getNewItems(item, search));
        let data = { ...findData.data };
        data.data = newItems;
        findData.setData(data);
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }


    const onPressAction = (action: any, data: ListConnectionData) => {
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
                        action: onDeleteConnection
                    }
                })
                break;
            case DataTableActions.update:
                onGetUrlConnection(data)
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

    const onGetUrlConnection = async (data: ListConnectionData) => {
        const enableLoading = true;
        const typeLoading: TypeLoading = TypeLoading.find;
        urlConnection.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: GetUrlConnectionRequest = {
            idConnection: data?.id,
            idAccount: data?.idAccount
        }
        const result = await ConnectionController.getUrlConnection(body)
        consoleLog('onGetUrlConnection', result, body)
        urlConnection.setData(result)
        urlConnection.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
        if (result?.status === ResponseCodeDB.success) {
            window.location.href = result?.data?.redirectURL
        } else {
            showToast({
                id: toastId,
                title: 'Get Connection Url',
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    }


    const onGetCreateConnectionClientUrl = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const data = formFilterRef?.current?.onPressSubmit?.()
        iframeUrl.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: ConnectionUrlRequestBase = {
            [IntegrationManagementFilter.client]: data?.data?.[IntegrationManagementFilter.client]?.code ?? null,
            codeIntegration: integration?.codeIntegration
        }
        const result = await ConnectionController.createConnectionClientUrl(body)
        consoleLog('onGetCreateConnectionClientUrl', result, body)
        iframeUrl.setData(result)
        iframeUrl.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )

        if (result?.status === ResponseCodeDB.success) {
            window.location.href = result?.data?.redirectUrl
        } else {
            showToast({
                id: toastId,
                title: 'Create Connection Url',
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    }

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationConnection, AccessType.create)
        const isAdminProfile = hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])
        if ((hasPermission && !isAdminProfile) || (isAdminProfile && selectedClient?.code)) {
            return (
                <div>
                    <ButtonComponent
                        textButton={textNew}
                        rounded={false}
                        onPressButton={() => onGetCreateConnectionClientUrl()}
                        icon='pi pi-plus'
                        iconPos={ButtonIconPosition.right}
                        className='btn-secondary btn-icon'
                        loading={iframeUrl?.loadingsRef?.current?.find}
                        container={{
                            borderRadius: 5
                        }}
                    />
                </div>
            )
        }
        return null
    }, [iframeUrl?.loadingsRef?.current?.find, selectedClient?.code])

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alertFactor.onGetAlertData()
        const success = result.status === ResponseCodeDB.success
        if (success) {
            consoleLog('onHandlerSubmit', data)
            data?.extraData?.action?.()
            alertFactor.onChangeDisplay(false)
        }
    }

    const onChangeApiActive = async (data: ListConnectionData) => {
        apiData.onChangeLoading(true)
        let result: GenericResponse = null
        const body: ApiIntegrationConnectionRequest = {
            idProviderIntegration: data?.idProviderIntegration,
            api: !data?.api
        }
        result = await ConnectionController.changeApiProviderIntegration(body)
        apiData.setData(result)
        consoleLog('onChangeApiProviderIntegration', result, body)
        apiData.onChangeLoading(false)
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status
        })
        if (result?.status === ResponseCodeDB.success) await onGetListConnection()
    }

    const onConfirmApiActive = (data: ListConnectionData) => {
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

    const renderBodyValue = (data: ListConnectionData, field: any) => {
        if (field === IntegrationManagementField.status) {
            return (
                <StatusComponent value={data?.[field]} />
            );
        } else if (field === IntegrationManagementField.api) {
            return (
                <InputSwitch
                    checked={data?.api}
                    onChange={() => onConfirmApiActive(data)}
                />
            );
        } else if (field === IntegrationManagementField.dataSource) {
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
        }
        return (
            <TextEllipsisComponent
                rawText={data?.[field]}
                text={truncateText(data?.[field])}
                numberLines={1}
            />
        )
    }

    const validateRenderAction = (value: ListConnectionData) => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationConnection, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationConnection, AccessType.delete),
            [DataTableActions.view]: false,
        }
        let status = value?.statusConnection
        if (status?.trim?.()?.toLowerCase?.() === 'deleted') actions[DataTableActions.update] = false;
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
        urlConnection,
        alertFactor,
        apiData,
        hasPermissionProfile,
        onPressAction,
        onGetListConnection,
        onCancelGetListConnection,
        renderBodyValue,
        validateRenderAction,
        goBack,
    }
}
