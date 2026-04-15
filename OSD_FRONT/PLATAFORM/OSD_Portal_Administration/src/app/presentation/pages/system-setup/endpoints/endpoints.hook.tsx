import { InputSwitch } from 'primereact/inputswitch';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ConnectionController } from 'services/connection.controller';
import { consoleLog } from 'services/console-log.helper';
import {
    onCancelCreateServerEndpoint,
    onCancelDeleteServerEndpoint,
    onCancelGetAllServerEndpoints,
    onCancelGetServerEndpointById,
    onCancelUpdateServerEndpoint
} from 'services/security.use-cases';
import {
    AccessType,
    ButtonIconPosition,
    CreateUpdateEndpointRequest,
    DataTableActions,
    EndpointData,
    EndpointDetailResponse,
    EndpointRequest,
    EndpointResponse,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IFormField,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    StatusType,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { AuthenticationFactorComponent } from 'ui_components/authentication-factor.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { colors } from 'ui_components/resources.util';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { StatusComponent } from 'ui_components/status.component';
import { TextEllipsisComponent } from 'ui_components/text-ellipsis.component';
import { ToastContext } from 'ui_components/toast.provider';
import { truncateText } from 'ui_components/truncate-text.helper';

enum Field {
    idServerEndpoint = 'idServerEndpoint',
    idClinicServer = 'idClinicServer',
    name = 'name',
    payors = 'payors',
    procedureCode = 'procedureCode',
    provider = 'provider',
    activeApi = 'activeApi',
    status = 'status'
}

const toastId = ToastActionId.endpoints

export const useEndpointsHook = () => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext);

    const {
            hasAccessPermission
        } = useActivePermission()

    const {
        title,
        titleCreate,
        serverNameLabel,
        serverNamePlaceholder,
        serverNameHint,
        idClinicServerLabel,
        idClinicServerPlaceholder,
        idClinicServerHint,
        payorsLabel,
        payorsPlaceholder,
        payorsHint,
        procedureCodeLabel,
        procedureCodePlaceholder,
        procedureCodeHint,
        providersLabel,
        providersPlaceholder,
        providersHint,
        statusPlaceholder,
        statusHint,
        submitButtonCreate,
        submitButtonUpdate,
        titleUpdate,
        textNew
    } = getLabelLanguage('administration.systemSetup.endpoints')

    const {
            hideToast,
            showToast
        } = useContext(ToastContext)

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(DataTableActions.create)
    const [itemSelected, setItemSelected] = useState<EndpointData>(null)
    const findData = useLoadingData<EndpointResponse, EndpointData>({ dataKey: 'data' })
    const endpoint = useLoadingData<EndpointDetailResponse, EndpointData>({ dataKey: 'data' })
    const createUpdateData = useLoadingData()
    const [displayAlert, setDisplayAlert] = useState(false)

    const formRef = useRef<FormComponentPropsRef>(null)


    const onCancelRequestSidebar = () => {
        onCancelGetServerEndpointById?.()
        onCancelCreateServerEndpoint?.()
        onCancelUpdateServerEndpoint?.()
    }

    const onResetForm = () => {
        onCancelRequestSidebar()
        const auxFields = formRef?.current?.onResetForm?.()
        setFields(auxFields)
        setSidebarAction(null)
        setItemSelected(null)
    }

    const sidebar = useSidebarContentHook({
        onClose: onResetForm
    })

    const onDelete = async (data: EndpointData) => {
        setSidebarAction(null)
        await onDeleteEndpoint(data)
    }

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.idClinicServer,
            label: idClinicServerLabel,
            placeholder: idClinicServerPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: idClinicServerHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true
        },
        {
            field: Field.name,
            label: serverNameLabel,
            placeholder: serverNamePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: serverNameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true
        },
        {
            field: Field.payors,
            label: payorsLabel,
            placeholder: payorsPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: payorsHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true
        },
        {
            field: Field.procedureCode,
            label: procedureCodeLabel,
            placeholder: procedureCodePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: procedureCodeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true
        },
        {
            field: Field.provider,
            label: providersLabel,
            placeholder: providersPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: providersHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true
        },
        {
            field: Field.status,
            type: TypeFormField.checkBox,
            value: [],
            hint: statusHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle
                },
            },
            extraData: {
                data: [
                    { name: statusPlaceholder, code: Field.status }
                ]
            }
        }
    ]);

    const onCloseAlertFactor = () => {
        setDisplayAlert(false)
    }

    const alertFactor = useAlertConfirmHook({
        onClose: onCloseAlertFactor
    })

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alertFactor.onGetAlertData()
        const success = result.status === ResponseCodeDB.success
        if (success) {
            consoleLog('onHandlerSubmit', data)
            data?.extraData?.action?.()
            alertFactor.onChangeDisplay(false)
            onCloseAlertFactor()
        }
    }

    useEffect(() => {
        onGetInitData()
        return () => {
            onCancelGetAllServerEndpoints?.()
            onCancelCreateServerEndpoint?.()
            onCancelGetServerEndpointById?.()
            onCancelUpdateServerEndpoint?.()
            onCancelDeleteServerEndpoint()
        }
    }, []);

    useEffect(() => {
        onGetServerEndpointById()
    }, [itemSelected, sidebarAction])

    useEffect(() => {
        onChangeFieldUpdate()
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onFillFields()
    }, [
        endpoint.dataRef.current
    ])

    const onGetInitData = () => {
        onGetAllEndpoints()
    }

    const onGetAllEndpoints = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await ConnectionController.getAllServerEndpoints()
        consoleLog('onGetAllServerEndpoints', result)
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetServerEndpointById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if ((sidebarAction === DataTableActions.update || sidebarAction === DataTableActions.view) && itemSelected) {
                endpoint.onChangeLoading(
                    true,
                    typeLoading,
                    enableLoading
                )
                const result = await ConnectionController.getServerEndpointById({
                    idServerEndpoint: itemSelected?.idServerEndpoint
                })
                consoleLog('onGetServerEndpointById', result, itemSelected)
                endpoint.setData(result)
                endpoint.onChangeLoading(
                    false,
                    typeLoading,
                    enableLoading
                )
            }
    }

    const onFillFields = () => {
        if (endpoint?.dataRef?.current?.data) {
            const auxEndpoint = { ...endpoint.dataRef.current.data }
            
            const auxFields = [...fields]
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true
                    switch (field.type) {
                        case TypeFormField.input:
                            field.value = auxEndpoint[field.field]
                            field.valid = field.value?.trim?.()?.length > 0
                            break;
                        case TypeFormField.checkBox:
                            field.value = auxEndpoint[field.field] ? field.extraData.data : []
                            field.valid = field.value?.length > 0
                            break;
                        default:
                            field.value = auxEndpoint[field.field]
                            break;
                    }
                }
            })
            setFields(auxFields)
        }
    }

    const onDeleteEndpoint = async (data: EndpointData) => {
        const enableLoading = true;
        const typeLoading: TypeLoading = TypeLoading.find;
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await ConnectionController.deleteServerEndpoint({
            idServerEndpoint: data?.idServerEndpoint
        })
        consoleLog('onDeleteEndpoint', result, data)        
        if (result?.status === ResponseCodeDB.success) await onGetAllEndpoints(false)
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

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const onChangeFieldUpdate = () => {
        const active = sidebarAction === DataTableActions.update;
        const auxFields = [...fields]
        const indexStatus = getIndexField(auxFields, Field.status)
        auxFields[indexStatus].active = active
        setFields(auxFields)
    }

    const renderForm = useMemo(() => {
        let textSubmit = submitButtonCreate
        if (sidebarAction === DataTableActions.update) textSubmit = submitButtonUpdate
        return (
            <FormComponent
                ref={formRef}
                fields={fields}
                handlerSubmitText={textSubmit}
                containerStyle={{
                    padding: '10%'
                }}
                renderBottomSubmitForm={sidebarAction === DataTableActions.view ? () => <></> : null }
                handlerSubmit={(data) => handlerSubmit(data)}
                onChangeField={onChangeField}
                loading={createUpdateData?.loadingsRef?.current?.find}
                loadingView={endpoint?.loadingsRef?.current?.find}
            />
        )
    }, [
        fields,
        sidebarAction,
        createUpdateData?.loadingsRef?.current?.find,
        endpoint?.loadingsRef?.current?.find,
        endpoint.data
    ]);

    const onPaginateGetEndpoints = async (
        enableLoading = true,
        typeLoading = TypeLoading.page
    ) => {
        if (!findData?.canPaginate) return null
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: EndpointRequest = {
            numberPage: findData.pageRef.current + 1
        }
        const result = await ConnectionController.getAllServerEndpoints(body)
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idServerEndpoint')
        }
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const setDisabledValueFields = (value: boolean) => {
        const newFields: IFormField[] = fields.map((item: IFormField) => {
            return {
                ...item,
                disabled: value
            }
        });
        setFields(newFields);
    }

    const onPressAction = (action: DataTableActions, data: EndpointData) => {
        setSidebarAction(action)
        consoleLog('onPressAction', action, data)
        if (data) setItemSelected(data)
        const tint = colors.warning as PaletteColors
        switch (action) {
            case DataTableActions.create:
                setDisabledValueFields(false);
                sidebar.onChangeDisplay(true, {
                    title: titleCreate
                })
                break;
            case DataTableActions.update:
                setDisabledValueFields(false);
                sidebar.onChangeDisplay(true, {
                    title: titleUpdate
                })
                break;
            case DataTableActions.view:
                setDisabledValueFields(true);
                sidebar.onChangeDisplay(true, {
                    title: ''
                });
                break;
            case DataTableActions.delete:
                alertFactor.onChangeDisplay(true, {
                    message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlert} />,
                    color: tint,
                    extraData: {
                        colorClassName: 'warning',
                        action: () => onDelete(data),
                        enableConfirm: false,
                        enableCancel: false,
                        enableClose: true
                    }
                });
                setDisplayAlert(true);
                break;
            default:
                
                break;
        }
    }

    const titleForm = useMemo(() => {
        let auxTitle = ''
        switch (sidebarAction) {
            case DataTableActions.create:
                auxTitle = titleCreate
                break;
            case DataTableActions.update:
                auxTitle = titleUpdate
                break;
            default:
                break;
        }
        return auxTitle
    }, [ sidebarAction ]);

    const onUpdateEndpoint = async (body: Record<string, any>) => {
        createUpdateData.onChangeLoading(
            true
        )
        let result: GenericResponse = undefined
        result = await ConnectionController.updateServerEndpoint(body as CreateUpdateEndpointRequest)
        consoleLog('handlerSubmit', result, body)
        createUpdateData.setData(result)
        const success = result.status === ResponseCodeDB.success
        if (success) {
            sidebar.onChangeDisplay(false)
            onGetAllEndpoints()
        }
        createUpdateData.onChangeLoading(
            false
        )
        showToast({
            id: toastId,
            title: titleForm,
            subtitle: result?.message,
            resultCode: result?.status
        })
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            setFields([...data.raw])
            let auxData = { ...data.data }
            auxData[Field.status] = auxData?.[Field.status]?.length > 0
            const body = { ...auxData } as CreateUpdateEndpointRequest
            body.idServerEndpoint = endpoint?.dataRef?.current?.data?.idServerEndpoint
            let result: GenericResponse = undefined
            switch (sidebarAction) {
                case DataTableActions.create:
                    createUpdateData.onChangeLoading(
                        true
                    )
                    result = await ConnectionController.createServerEndpoint(body)
                    break;
                case DataTableActions.update:
                    onConfirmUpdateEndpoint(body)
                    return;
                default:
                    break;
            }
            consoleLog('handlerSubmit', result, body)
            createUpdateData.setData(result)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebar.onChangeDisplay(false)
                onGetAllEndpoints()
            }
            createUpdateData.onChangeLoading(
                false
            )
            showToast({
                id: toastId,
                title: titleForm,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    const onConfirmUpdateEndpoint = (body: Record<string, any>) => {
        const tint = colors.warning as PaletteColors
        alertFactor.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlert} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onUpdateEndpoint(body),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true
            }
        });
        setDisplayAlert(true);
    }

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupEndpoints, AccessType.create);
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
        return null;
    }, []);

    const canEditActiveApi = (data: EndpointData) => {
        return hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupEndpoints, AccessType.edit)
        && data?.status?.trim?.()?.toLowerCase?.() === 'active';
    }

    const onChangeApiActive = async (data: EndpointData) => {
        const enableLoading = true;
        const typeLoading: TypeLoading = TypeLoading.find;
        let isActive = 0;
        if (data?.activeApi?.trim()?.toLocaleLowerCase() === 'inactive') {
            isActive = 1;
        }
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await ConnectionController.apiServerEndpoint({
            idServerEndpoint: data?.idServerEndpoint,
            api: isActive
        })
        consoleLog('onChangeApiActive', result, data)
        findData.setData(result)
        await onGetAllEndpoints(false)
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

    const onConfirmApiActive = (data: EndpointData) => {
        const tint = colors.warning as PaletteColors
        alertFactor.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlert} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onChangeApiActive(data),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true
            }
        });
        setDisplayAlert(true);
    }

    const renderBodyValue = (data: EndpointData, field: any) => {
        
        switch (field) {
            case Field.status:
                return (
                    <StatusComponent value={data?.[field]} />
                )
            case Field.activeApi:
                return (
                    <InputSwitch
                        checked={data.activeApi === StatusType.active}
                        disabled={!canEditActiveApi(data)}
                        onChange={() => onConfirmApiActive(data)}
                    />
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

    const validateRenderAction = (value: EndpointData) => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupEndpoints, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupEndpoints, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupEndpoints, AccessType.consult)
        }
        if (value?.status?.trim?.()?.toLowerCase?.() !== 'active') actions[DataTableActions.delete] = false;
        if (value?.status?.trim?.()?.toLowerCase?.() === 'deleted') actions[DataTableActions.update] = false;
        return  actions
    }

    return {
        title,
        fields,
        sidebar,
        renderForm,
        renderEndContent,
        findData,
        alertFactor,
        onPressAction,
        renderBodyValue,
        onPaginateGetEndpoints,
        validateRenderAction
    }
}