import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { CatalogController } from "services/catalog.controller"
import { ConnectionController } from "services/connection.controller"
import {
    onCancelCreateProviderLocation,
    onCancelGetAllConnectionByIntegrations,
    onCancelGetProviderByConnType,
    onCancelGetProviderLocationById,
    onCancelUpdateProviderLocation
} from "services/connection.use-cases"
import { consoleLog } from "services/console-log.helper"
import {
    AlertAction,
    CatalogData,
    CatalogDataResponse,
    ConnectionByIntegrationData,
    ConnectionByIntegrationResponse,
    CreateUpdateProviderLocationRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    GetConnectionByIntegrationRequest,
    IFormField,
    PaletteColors,
    ProviderConnectionTypeData,
    ProviderConnectionTypeRequest,
    ProviderConnectionTypeResponse,
    ProviderLocationData,
    ProviderLocationDetailData,
    ProviderLocationDetailRequest,
    ProviderLocationDetailResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading
} from "shared-types"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { AuthenticationFactorComponent } from "ui_components/authentication-factor.hook"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { ConnectionField } from '.'
import { onCancelGetCatalogData } from "services/catalog.use-cases"

const toastId = ToastActionId.clients

export const useConnectionFormHook = (props: Record<string, any>) => {

    const {
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack,
        client,
        location
    } = { ...props }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        titleView,
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        connectionTypeLabel,
        connectionLabel,
        connectionTypePlaceholder,
        connectionPlaceholder,
        connectionTypeHint,
        connectionHint,
        integrationLabel,
        integrationPlaceholder,
        integrationHint
    } = getLabelLanguage('administration.connections.form')

    const findData = useLoadingData<ProviderLocationDetailResponse, ProviderLocationDetailData>({ dataKey: 'data' })
    const typeData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const providerData = useLoadingData<ProviderConnectionTypeResponse, ProviderConnectionTypeData>({ dataKey: 'data' })
    const integrationData = useLoadingData<ConnectionByIntegrationResponse, ConnectionByIntegrationData>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const itemSelected: ProviderLocationData = useMemo(() => {
        return itemSelectedRef?.current?.idLocation ? { ...itemSelectedRef.current } : null
    }, [
        itemSelectedRef?.current
    ])

    const sidebarAction: DataTableActions = useMemo(() => {
        return sidebarActionRef?.current
    }, [
        sidebarActionRef?.current
    ])

    const formClinicalRef = useRef<FormComponentPropsRef>(null)

    const [fieldsConnection, setFieldsConnection] = useState<IFormField[]>([
        {
            field: ConnectionField.connectionType,
            label: connectionTypeLabel,
            placeholder: connectionTypePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: connectionTypeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: true,
            config: {
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                data: []
            }
        },
        {
            field: ConnectionField.connection,
            label: integrationLabel,
            placeholder: integrationPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: integrationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: true,
            config: {
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                data: []
            }
        },
        {
            field: ConnectionField.integration,
            label: connectionLabel,
            placeholder: connectionPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: connectionHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: true,
            config: {
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                data: []
            }
        }
    ])
    const fieldsConnectionRef = useRef<IFormField[]>([])
    fieldsConnectionRef.current = fieldsConnection

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onGetData()
        return () => {
            onCancelGetProviderLocationById()
            onCancelGetCatalogData()
        }
    }, [
        itemSelected,
        sidebarAction
    ])

    useEffect(() => {
        onGetAllConnectionByIntegrations()
        return () => {
            onCancelGetAllConnectionByIntegrations()
        }
    }, [
        fieldsConnectionRef?.current?.[getIndexField(fieldsConnectionRef?.current, ConnectionField.connection)]?.value?.code,
    ])

    useEffect(() => {
        onGetProviderByConnType()
        return () => {
            onCancelGetProviderByConnType()
        }
    }, [
        fieldsConnectionRef?.current?.[getIndexField(fieldsConnectionRef?.current, ConnectionField.connectionType)]?.value?.code,
    ])

    useEffect(() => {
        onClearItems()
        return () => {
            onCancelGetAllConnectionByIntegrations()
            onCancelGetProviderByConnType()
        }
    }, [
        fieldsConnectionRef?.current?.[getIndexField(fieldsConnectionRef?.current, ConnectionField.connectionType)]?.value?.code,
    ])

    useEffect(() => {
        onClearIntegrationItems()
        return () => {
            onCancelGetAllConnectionByIntegrations()
        }
    }, [
        fieldsConnectionRef?.current?.[getIndexField(fieldsConnectionRef?.current, ConnectionField.connection)]?.value?.code,
    ])

    const connectionData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    const typeItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = [];
        if (typeData?.dataRef?.current) {
            items = typeData.existDataList() ? typeData.getDataList().map(item => ({
                code: item.idDetail,
                name: item.value
            })) : []
        }
        return items
    }, [
        typeData?.dataRef?.current
    ])

    const integrationItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = [];
        if (integrationData?.dataRef?.current) {
            items = integrationData.existDataList() ? integrationData.getDataList().map(item => ({
                code: item.idProviderIntegration,
                name: item.name
            })) : []
        }
        return items
    }, [
        integrationData?.dataRef?.current
    ])

    const providerItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = [];
        if (providerData?.dataRef?.current) {
            items = providerData.existDataList() ? providerData.getDataList().map(item => ({
                code: item.idProvider,
                name: item.name
            })) : []
        }
        return items
    }, [
        providerData?.dataRef?.current
    ])

    const fetchData = useMemo(() => {
        if (!sidebarAction) return false
        if (sidebarAction === DataTableActions.delete) return false
        const fillForms = [
            DataTableActions.view,
            DataTableActions.create,
            DataTableActions.update,
        ]
        if (!fillForms.some(i => i === sidebarAction)) return false
        return true
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onFillFields()
    }, [
        connectionData,
        typeItems
    ])

    useEffect(() => {
        onFillFieldConnectionData()
    }, [
        providerItems
    ])

    useEffect(() => {
        onFillFieldIntegrationData()
    }, [
        integrationItems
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

    const alertConnection = useAlertConfirmHook({
        onClose: onCloseAlert
    })

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alertConnection.onGetAlertData()
        const success = result.status === ResponseCodeDB.success
        if (success) {
            consoleLog('onHandlerSubmit', data)
            data?.extraData?.action?.()
            alertConnection.onChangeDisplay(false)
        }
    }

    const enableFields = (fields: IFormField[]) => {
        const [indexClinicId] = getIndexField(fields, [
            ConnectionField.connectionType
        ])
        fields.forEach(fields => {
            fields.disabled = true
        })
        fields[indexClinicId].disabled = false
        return fields
    }

    const onCloseSidebar = () => {
        findData.setData(null)
        submitData.setData(null)
        onCancelGetProviderLocationById()
        onCancelCreateProviderLocation()
        onCancelUpdateProviderLocation()
        setSidebarAction(null)
        setItemSelected(null)
        let auxFields = formClinicalRef?.current?.onResetForm?.()
        auxFields = enableFields(auxFields)
        setFieldsConnection(auxFields)
    }

    const sidebarConnection = useSidebarContentHook({
        onClose: onCloseSidebar
    })

    const onChangeActionSidebar = () => {
        switch (sidebarAction) {
            case DataTableActions.create:
                sidebarConnection.onChangeDisplay(true, {
                    title: titleCreate
                })
                break;
            case DataTableActions.update:
                sidebarConnection.onChangeDisplay(true, {
                    title: titleUpdate
                })
                break;
            case DataTableActions.view:
                sidebarConnection.onChangeDisplay(true, {
                    title: titleView
                })
                break;
            default:
                break;
        }
    }

    const onClearItems = () => {
        const auxFields = [...fieldsConnectionRef.current]
        const [
            indexIntegration,
            indexConnection,
        ] = getIndexField(auxFields, [
            ConnectionField.integration,
            ConnectionField.connection,
        ])
        if (auxFields[indexIntegration].value?.code) {
            auxFields[indexIntegration].value = null
            auxFields[indexIntegration].valid = false
            auxFields[indexIntegration].dirty = true
            auxFields[indexIntegration].disabled = true
        }
        if (auxFields[indexConnection].value?.code) {
            auxFields[indexConnection].value = null
            auxFields[indexConnection].valid = false
            auxFields[indexConnection].dirty = true
            auxFields[indexConnection].disabled = true
        }
        setFieldsConnection(auxFields)
        integrationData.setData(null)
        providerData.setData(null)
    }

    const onClearIntegrationItems = () => {
        const auxFields = [...fieldsConnectionRef.current]
        const [
            indexIntegration,
        ] = getIndexField(auxFields, [
            ConnectionField.integration
        ])
        if (auxFields[indexIntegration].value?.code) {
            auxFields[indexIntegration].value = null
            auxFields[indexIntegration].valid = false
            auxFields[indexIntegration].dirty = true
            auxFields[indexIntegration].disabled = true
        }
        setFieldsConnection(auxFields)
        integrationData.setData(null)
    }

    const onFillFields = () => {
        if (!fetchData) return null
        const auxFields = [...fieldsConnectionRef.current]
        const [
            indexType
        ] = getIndexField(auxFields, [
            ConnectionField.connectionType
        ])
        auxFields[indexType].extraData.data = typeItems
        auxFields[indexType].disabled = sidebarAction === DataTableActions.update
        if (connectionData?.idProviderLocation) {
            auxFields.forEach(field => {
                if (field?.active && field.field === ConnectionField.connectionType) {
                    field.value = field.extraData.data.find(item => item.code === connectionData?.[field.field])
                    field.dirty = !!field.value
                    field.valid = !!field.value
                }
            })
        }
        setFieldsConnection(auxFields)
    }

    const onFillFieldConnectionData = () => {
        if (!fetchData) return null
        const auxFields = [...fieldsConnectionRef.current]
        const [
            indexConnection
        ] = getIndexField(auxFields, [
            ConnectionField.connection
        ])
        auxFields[indexConnection].disabled = (!Array.isArray(providerItems) && !auxFields?.[getIndexField(auxFields, ConnectionField.connectionType)]?.value?.code) || !auxFields?.[getIndexField(auxFields, ConnectionField.connectionType)]?.value?.code
        if (!auxFields[indexConnection].disabled) {
            auxFields[indexConnection].extraData.data = providerItems
            auxFields[indexConnection].value = auxFields[indexConnection].extraData.data.find(item => item?.code === connectionData?.[ConnectionField.connection])
            auxFields[indexConnection].valid = !!auxFields[indexConnection].value
            auxFields[indexConnection].dirty = !!auxFields[indexConnection].value
        }
        if (sidebarAction === DataTableActions.update) {
            auxFields[indexConnection].disabled = true
        }
        setFieldsConnection(auxFields)
    }

    const onFillFieldIntegrationData = () => {
        if (!fetchData) return null
        const auxFields = [...fieldsConnectionRef.current]
        const [
            indexIntegration
        ] = getIndexField(auxFields, [
            ConnectionField.integration
        ])
        auxFields[indexIntegration].disabled = (!Array.isArray(integrationItems) && !auxFields?.[getIndexField(auxFields, ConnectionField.connection)]?.value?.code) || !auxFields?.[getIndexField(auxFields, ConnectionField.connection)]?.value?.code
        if (!auxFields[indexIntegration].disabled) {
            auxFields[indexIntegration].extraData.data = integrationItems
            auxFields[indexIntegration].value = auxFields[indexIntegration].extraData.data.find(item => item?.code === connectionData?.[ConnectionField.integration])
            auxFields[indexIntegration].valid = !!auxFields[indexIntegration].value
            auxFields[indexIntegration].dirty = !!auxFields[indexIntegration].value
        }
        setFieldsConnection(auxFields)
    }

    const onGetData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        loadingData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const callbacks = [
            onGetProviderLocationById(),
            onGetCatalogConnectionTypes()
        ]
        await Promise.all(callbacks)
        loadingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetProviderLocationById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return false
        if (sidebarAction === DataTableActions.delete as any) return null
        const fillForms = [
            DataTableActions.view,
            DataTableActions.update,
        ]
        if (!fillForms.some(i => i === sidebarAction as any)) return null
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: ProviderLocationDetailRequest = {
            idProviderLocation: itemSelectedRef?.current?.idProviderLocation
        }
        const result = await ConnectionController.getProviderLocationById(body)
        consoleLog('onGetProviderLocationById', result)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetProviderByConnType = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!fetchData) return null
        if (!fieldsConnectionRef?.current?.[getIndexField(fieldsConnectionRef?.current, ConnectionField.connectionType)]?.value?.code) return null
        providerData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: ProviderConnectionTypeRequest = {
            idTypeConnection: fieldsConnectionRef?.current?.[getIndexField(fieldsConnectionRef?.current, ConnectionField.connectionType)]?.value?.code,
        }
        const result = await ConnectionController.getProviderByConnType(body)
        consoleLog('onGetProviderByConnType', result, body)
        providerData.setData(result)
        providerData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllConnectionByIntegrations = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!fetchData) return null
        if (!fieldsConnectionRef?.current?.[getIndexField(fieldsConnectionRef?.current, ConnectionField.connection)]?.value?.code) return null
        integrationData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: GetConnectionByIntegrationRequest = {
            idProvider: fieldsConnectionRef?.current?.[getIndexField(fieldsConnectionRef?.current, ConnectionField.connection)]?.value?.code,
            idExternalEnterprise: client?.code
        }
        const result = await ConnectionController.getAllConnectionByIntegrations(body)
        consoleLog('onGetAllConnectionByIntegrations', result, body)
        integrationData.setData(result)
        integrationData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogConnectionTypes = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!fetchData) return null
        typeData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogConnectionTypes()
        consoleLog('onGetCatalogConnectionTypes', result)
        typeData.setData(result)
        typeData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeField = (data: IFormField[]) => {
        setFieldsConnection([...data])
    }

    const onUpdateProviderLocation = async (body: Record<string, any>) => {
        let result: GenericResponse = undefined
        submitData.onChangeLoading(
            true
        )
        result = await ConnectionController.updateProviderLocation(body)
        consoleLog('', result, body)
        submitData.setData(result)
        const success = result.status === ResponseCodeDB.success
        if (success) {
            sidebarConnection.onChangeDisplay(false)
            callBack?.()
        }
        submitData.onChangeLoading(
            false
        )
        showToast({
            id: toastId,
            title: titleUpdate,
            subtitle: result?.message,
            resultCode: result?.status
        })
    }

    const onConfirmUpdateConnection = (body: Record<string, any>) => {
        const tint = colors.warning as PaletteColors
        alertConnection.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onUpdateProviderLocation(body),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true
            }
        });
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            setFieldsConnection([...data.raw])
            const body: CreateUpdateProviderLocationRequest = {
                ...data.data,
                [ConnectionField.connectionType]: data.data[ConnectionField.connectionType]?.code,
                [ConnectionField.connection]: data.data[ConnectionField.connection]?.code,
                [ConnectionField.integration]: data.data[ConnectionField.integration]?.code,
                idLocation: location?.idLocation
            }
            let result: GenericResponse = undefined
            switch (sidebarAction) {
                case DataTableActions.create:
                    submitData.onChangeLoading(
                        true
                    )
                    result = await ConnectionController.createProviderLocation(body)
                    break;
                case DataTableActions.update:
                    body.idProviderLocation = itemSelected?.idProviderLocation
                    onConfirmUpdateConnection(body);
                    break;
                default:
                    break;
            }
            if (sidebarAction === DataTableActions.update) return null
            consoleLog('handlerSubmit', result, body)
            submitData.setData(result)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebarConnection.onChangeDisplay(false)
                callBack?.()
            }
            submitData.onChangeLoading(
                false
            )
            showToast({
                id: toastId,
                title: titleCreate,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    const renderConnectionForm = useMemo(() => {
        let textSubmit: string = null
        switch (sidebarAction) {
            case DataTableActions.create:
                textSubmit = submitButtonCreate
                break;
            case DataTableActions.update:
                textSubmit = submitButtonUpdate
                break;
            default:
                break;
        }
        return (
            <FormComponent
                ref={formClinicalRef}
                fields={fieldsConnectionRef.current}
                handlerSubmitText={textSubmit}
                containerStyle={{ padding: '10%' }}
                handlerSubmit={(data) => handlerSubmit(data)}
                renderBottomSubmitForm={sidebarAction === DataTableActions.view ? () => <></> : null}
                onChangeField={onChangeField}
                loading={submitData?.loadingsRef?.current?.find}
                loadingView={
                    findData?.loadingsRef?.current?.find
                }
                disabled={sidebarAction === DataTableActions.view}
            />
        )
    }, [
        fieldsConnectionRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find,
        connectionData
    ])

    return {
        sidebarConnection,
        renderConnectionForm,
        alertConnection
    }
}