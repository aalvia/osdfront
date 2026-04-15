import { InputSwitch } from 'primereact/inputswitch'
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { ConnectionController } from 'services/connection.controller'
import { onCancelGetAllConnectionProviders } from 'services/connection.use-cases'
import { consoleLog } from 'services/console-log.helper'
import { useNavigation } from 'services/navigation.helper'
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    ConnectionProviderChangeStatusRequest,
    ConnectionProviderData,
    ConnectionProviderDeleteRequest,
    ConnectionProviderRequest,
    ConnectionProviderResponse,
    DataTableActions,
    GenericResponse,
    IconFamily,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    StatusType,
    ToastActionId,
    TypeLoading
} from 'shared-types'
import { useActivePermission } from 'ui_components/active-permission.hook'
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook'
import { AuthenticationFactorComponent } from 'ui_components/authentication-factor.hook'
import { ButtonComponent } from 'ui_components/button.component'
import { DictionaryContext } from 'ui_components/dictionary.provider'
import { getIndexField } from 'ui_components/get-index-field.helper'
import { IconComponent } from 'ui_components/icon.component'
import { ImageComponent } from 'ui_components/image.component'
import { useLoadingData } from 'ui_components/loading-data.hook'
import { colors } from 'ui_components/resources.util'
import { StatusComponent } from 'ui_components/status.component'
import { TextEllipsisComponent } from 'ui_components/text-ellipsis.component'
import { ToastContext } from 'ui_components/toast.provider'
import {
    IntegrationProviderField,
    IntegrationProviderFilter,
    useIntegrationProviderManagementFiltersHook,
    useIntegrationProviderManagementFormHook
} from '.'

const toastId = ToastActionId.integrationProvider

export const useIntegrationProviderManagementHook = () => {

    const {
        goBack,
        redirectTo
    } = useNavigation()

    const {
        showToast
    } = useContext(ToastContext)

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hasAccessPermission
    } = useActivePermission()

    const {
        title,
        textNew,
        textGoBack
    } = getLabelLanguage('administration.integrationProviderManagement')

    const findData = useLoadingData<ConnectionProviderResponse, ConnectionProviderData>({ dataKey: 'data' })

    const [itemSelected, setItemSelected] = useState<ConnectionProviderData>(null)
    const itemSelectedRef = useRef<ConnectionProviderData>(null)
    itemSelectedRef.current = itemSelected

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const sidebarActionRef = useRef<DataTableActions>(null)
    sidebarActionRef.current = sidebarAction

    const {
        filtersRef,
        formFilterRef,
        renderFilters
    } = useIntegrationProviderManagementFiltersHook()

    const callBack = (
        enableLoading?: boolean,
        typeLoading?: TypeLoading
    ) => {
        onGetAllConnectionProviders(enableLoading, typeLoading)
    }

    const {
        sidebar,
        renderForm,
        sidebarFields,
        renderFormFields
    } = useIntegrationProviderManagementFormHook({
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

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alert.onGetAlertData()
        const success = result.status === ResponseCodeDB.success
        if (success) {
            consoleLog('onHandlerSubmit', data)
            data?.extraData?.action?.()
            alert.onChangeDisplay(false)
        }
    }

    useEffect(() => {
        onGetAllConnectionProviders()
        return () => {
            onCancelGetAllConnectionProviders()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationProviderFilter.search)].value,
        filtersRef?.current?.[getIndexField(filtersRef.current, IntegrationProviderFilter.status)].value?.code,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

    const onPressAction = (action: DataTableActions, data: ConnectionProviderData) => {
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
                    action: onDeleteConnectionProvider
                }
            })
        }
    }

    const onGetAllConnectionProviders = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: ConnectionProviderRequest = {
            [IntegrationProviderFilter.search]: data?.data?.[IntegrationProviderFilter.search] ?? null,
            [IntegrationProviderFilter.status]: data?.data?.[IntegrationProviderFilter.status]?.code,
            [IntegrationProviderFilter.numberPage]: 1,
            [IntegrationProviderFilter.totalRow]: 20,
            [IntegrationProviderFilter.field]: findData?.sortRef?.current?.field,
            [IntegrationProviderFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await ConnectionController.getAllConnectionProviders(body)
        consoleLog('onGetAllConnectionProviders', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllConnectionProviders = async (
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
        const body: ConnectionProviderRequest = {
            [IntegrationProviderFilter.search]: data?.data?.[IntegrationProviderFilter.search] ?? null,
            [IntegrationProviderFilter.status]: data?.data?.[IntegrationProviderFilter.status]?.code,
            [IntegrationProviderFilter.numberPage]: findData.pageRef.current + 1,
            [IntegrationProviderFilter.totalRow]: 20,
            [IntegrationProviderFilter.field]: findData?.sortRef?.current?.field,
            [IntegrationProviderFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await ConnectionController.getAllConnectionProviders(body)
        consoleLog('onPaginateGetAllConnectionProviders', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idProvider')
        }
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onDeleteConnectionProvider = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: ConnectionProviderDeleteRequest = {
            [IntegrationProviderField.id]: itemSelectedRef?.current?.[IntegrationProviderField.id]
        }
        const result = await ConnectionController.deleteConnectionProvider(body)
        consoleLog('onDeleteConnectionProvider', result, body)
        if (result?.status === ResponseCodeDB.success) await onGetAllConnectionProviders(false)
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

    const onChangeApiActive = async (data: ConnectionProviderData) => {
        findData.onChangeLoading(
            true
        )
        const body: ConnectionProviderChangeStatusRequest = {
            [IntegrationProviderField.id]: data?.[IntegrationProviderField.id],
            [IntegrationProviderField.status]: !data?.[IntegrationProviderField.api]
        }
        const result = await ConnectionController.changeStatusConnectionProvider(body)
        consoleLog('onChangeApiActive', result)
        if (result?.status === ResponseCodeDB.success) await onGetAllConnectionProviders(false)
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

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationManagement, AccessType.create)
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

    const onConfirmChangeStatus = (data: ConnectionProviderData) => {
        const tint = colors.warning as PaletteColors
        alert.onChangeDisplay(true, {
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

    const canEditActiveApi = (data: ConnectionProviderData) => {
        const enabled = data?.[IntegrationProviderField.status] === StatusType.active ||
            data?.[IntegrationProviderField.status] === StatusType.inactive
        return hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationManagement, AccessType.edit) && enabled;
    }

    const renderBodyValue = (data: ConnectionProviderData, field: any) => {
        const onPressText = () => {
            if (field !== IntegrationProviderField.domain) return null
            if (data?.[IntegrationProviderField.redirect]?.trim?.()?.length > 0) {
                redirectTo(data[IntegrationProviderField.redirect])
            }
        }
        switch (field) {
            case IntegrationProviderField.status:
                return (
                    <StatusComponent value={data?.[field]} />
                )
            case IntegrationProviderField.api:
                return (
                    <InputSwitch
                        checked={data?.[IntegrationProviderField.api]}
                        disabled={!canEditActiveApi(data)}
                        onChange={() => onConfirmChangeStatus(data)}
                    />
                );
            case IntegrationProviderField.name:
                return (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center'
                    }}>
                        <ImageComponent
                            width='25'
                            height='25'
                            source={data?.[IntegrationProviderField.providerImg] as string}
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
                        onPressText={onPressText}
                    />
                )
        }
    }

    const validateRenderAction = (data: ConnectionProviderData) => {
        const active = data?.[IntegrationProviderField.status] === StatusType.active ||
            data?.[IntegrationProviderField.status] === StatusType.inactive
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationManagement, AccessType.edit) && active,
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationManagement, AccessType.delete) && active,
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminIntegrationManagement, AccessType.consult),
        }
        return actions
    }

    return {
        title,
        textGoBack,
        alert,
        findData,
        renderEndContent,
        renderFilters,
        sidebar,
        sidebarFields,
        renderForm,
        renderFormFields,
        goBack,
        onPressAction,
        onGetAllConnectionProviders,
        onCancelGetAllConnectionProviders,
        onPaginateGetAllConnectionProviders,
        renderBodyValue,
        validateRenderAction
    }
}