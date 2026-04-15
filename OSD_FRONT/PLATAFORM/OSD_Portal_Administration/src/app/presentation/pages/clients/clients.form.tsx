import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { consoleLog } from "services/console-log.helper"
import { SecurityController } from "services/security.controller"
import { onCancelCreateClient, onCancelGetClientById, onCancelUpdateClient } from "services/security.use-cases"
import {
    AccessType,
    ButtonIconPosition,
    ClientData,
    ClientDetailData,
    ClientDetailResponse,
    CreateUpdateClientRequest,
    DataTableActions,
    FieldValidationType,
    FileType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IFormField,
    NavigationPage,
    PermissionType,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton,
    UserProfileType
} from "shared-types"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { useLoadingData } from "ui_components/loading-data.hook"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { ClientField, usePaymentClientHook } from '.'
import { useActivePermission } from "ui_components/active-permission.hook"
import { ButtonComponent } from "ui_components/button.component"

const toastId = ToastActionId.clients

export const useClientsFormHook = (props: Record<string, any>) => {

    const {
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack
    } = { ...props }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()

    const {
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        logoLabel,
        logoPlaceholder,
        logoHint,
        taxLabel,
        taxPlaceholder,
        taxHint,
        nameLabel,
        namePlaceholder,
        nameHint,
        emailLabel,
        emailPlaceholder,
        emailHint,
        phoneLabel,
        phonePlaceholder,
        phoneHint,
        statusPlaceholder,
        statusHint
    } = getLabelLanguage('administration.clients.form')

    const paymentLabels = getLabelLanguage('administration.clients.payment')

    const findData = useLoadingData<ClientDetailResponse, ClientDetailData>({ dataKey: 'data' })
    const submitData = useLoadingData()

    const itemSelected: ClientData = useMemo(() => {
        return itemSelectedRef?.current?.idExternalEnterprise ? { ...itemSelectedRef.current } : null
    }, [
        itemSelectedRef?.current
    ])

    const sidebarAction: DataTableActions = useMemo(() => {
        return sidebarActionRef?.current
    }, [
        sidebarActionRef?.current
    ])

    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: ClientField.tax,
            label: taxLabel,
            placeholder: taxPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: taxHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {

                input: {
                    maxLength: 16,
                    minLength: 10
                }
            }
        },
        {
            field: ClientField.name,
            label: nameLabel,
            placeholder: namePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: nameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {

                input: {
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: ClientField.email,
            label: emailLabel,
            placeholder: emailPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: emailHint,
            validationType: FieldValidationType.emailFormat,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {

                input: {
                    maxLength: 64,
                    minLength: 11
                }
            }
        },
        {
            field: ClientField.phone,
            label: phoneLabel,
            placeholder: phonePlaceholder,
            type: TypeFormField.inputPhone,
            value: '',
            hint: phoneHint,
            validationType: FieldValidationType.numeric,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                input: {
                    maxLength: 16,
                    minLength: 8
                }
            }
        },
        {
            field: ClientField.logo,
            label: logoLabel,
            placeholder: logoPlaceholder,
            type: TypeFormField.file,
            value: '',
            hint: logoHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                file: {
                    maxSize: 128000,
                    maxWidth: 512,
                    maxHeight: 512
                }
            }
        },
        {
            field: ClientField.status,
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
                    { name: statusPlaceholder, code: ClientField.status }
                ]
            }
        }
    ])
    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    const {
        renderPaymentForm,
        sidebarPaymentClient,
        alertPaymentClient
    } = usePaymentClientHook({
        client: findData
    })

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onGetClientById()
        return () => {
            onCancelGetClientById()
        }
    }, [
        itemSelected,
        sidebarAction
    ])

    const clientData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    useEffect(() => {
        onFillFields()
    }, [
        clientData
    ])

    useEffect(() => {
        onChangeFieldUpdate()
    }, [
        sidebarActionRef?.current
    ])

    const onCloseSidebar = () => {
        findData.setData(null)
        submitData.setData(null)
        onCancelGetClientById()
        onCancelUpdateClient()
        onCancelCreateClient()
        setSidebarAction(null)
        setItemSelected(null)
        const auxFields = formRef?.current?.onResetForm?.()
        setFields(auxFields)
    }

    const sidebar = useSidebarContentHook({
        onClose: onCloseSidebar
    })

    const onChangeActionSidebar = () => {
        switch (sidebarAction) {
            case DataTableActions.create:
                sidebar.onChangeDisplay(true, {
                    title: titleCreate
                })
                break;
            case DataTableActions.update:
                sidebar.onChangeDisplay(true, {
                    title: titleUpdate
                })
                break;
            case DataTableActions.view:
                sidebar.onChangeDisplay(true)
                break;
            default:
                break;
        }
    }

    const onGetClientById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const includeActions = [
            DataTableActions.update,
            DataTableActions.view
        ]
        if (
            includeActions.some(i => i === sidebarAction) &&
            itemSelected
        ) {
            findData.onChangeLoading(
                true,
                typeLoading,
                enableLoading
            )
            const result = await SecurityController.getClientById({
                idExternalEnterprise: itemSelectedRef?.current?.idExternalEnterprise
            })
            consoleLog('onGetClientById', result)
            findData.setData(result)
            findData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }
    }

    const onFillFields = () => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        const fillForms = [
            DataTableActions.view,
            DataTableActions.update,
        ]
        const auxFields = [...fieldsRef.current]
        const [
            indexLogo,
            indexStatus
        ] = getIndexField(auxFields, [
            ClientField.logo,
            ClientField.status
        ])

        if (
            fillForms.some(i => i === sidebarAction) &&
            clientData?.idExternalEnterprise
        ) {
            auxFields[indexStatus].active = sidebarAction === DataTableActions.update
            auxFields[indexLogo].disabled = !hasAccessPermission(PermissionType.resource, NavigationPage.adminClients, AccessType.upload)
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true
                    switch (field.type) {
                        case TypeFormField.input:
                            field.value = clientData[field.field]
                            field.valid = field.value?.trim?.()?.length > 0
                            break;
                        case TypeFormField.checkBox:
                            field.value = clientData[field.field] ? field.extraData.data : []
                            field.valid = field.value?.length > 0
                            break;
                        default:
                            field.value = clientData[field.field]
                            break;
                    }
                }
            })
            auxFields[indexLogo].value = clientData?.[ClientField.logo] ? [
                {
                    ...clientData[ClientField.logo],
                    mimeType: `image/${clientData[ClientField.logo].ext}`,
                    type: FileType.image
                }
            ] : []
        }
        setFields(auxFields)
    }

    const onChangeFieldUpdate = () => {
        const disabled = sidebarActionRef?.current === DataTableActions.update || sidebarActionRef?.current === DataTableActions.view;
        const auxFields = [...fieldsRef.current]
        const indexEmail = getIndexField(auxFields, ClientField.email)
        auxFields[indexEmail].disabled = disabled
        setFields(auxFields)
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            submitData.onChangeLoading(
                true
            )
            setFields([...data.raw])
            const body: CreateUpdateClientRequest = {
                ...data.data,
                [ClientField.logo]: data.data?.[ClientField.logo]?.[0] ?? null,
                [ClientField.status]: data.data?.[ClientField.status]?.length > 0,
                idExternalEnterprise: clientData?.idExternalEnterprise
            }
            
            let result: GenericResponse = undefined
            switch (sidebarAction) {
                case DataTableActions.create:
                    result = await SecurityController.createClient(body)
                    break;
                case DataTableActions.update:
                    result = await SecurityController.updateClient(body)
                    break;
                default:
                    break;
            }
            consoleLog('handlerSubmit', result, body)
            submitData.setData(result)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebar.onChangeDisplay(false)
                callBack?.(true)

            }
            submitData.onChangeLoading(
                false
            )
            showToast({
                id: toastId,
                title: sidebarAction === DataTableActions.update ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    const onPressCreateUpdateRate = () => {
        sidebarPaymentClient.onChangeDisplay(true, {
            title: paymentLabels.title
        })
    }

    const renderFooterForm = () => {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'end'
            }}>
                <ButtonComponent
                    textButton={paymentLabels.title}
                    rounded={false}
                    onPressButton={() => onPressCreateUpdateRate()}
                    icon='pi pi-plus'
                    iconPos={ButtonIconPosition.left}
                    className='btn-secondary btn-icon'
                    isText
                    container={{
                        borderRadius: 5
                    }}
                />
            </div>
        )
    }

    const renderForm = useMemo(() => {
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
        const accessPaymentSetting = !!clientData?.idExternalEnterprise &&
        sidebarActionRef?.current === DataTableActions.update &&
        hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) &&
        hasAccessPermission(PermissionType.resource, NavigationPage.adminClients, [AccessType.create, AccessType.edit])
        return (
            <FormComponent
                ref={formRef}
                fields={fieldsRef.current}
                handlerSubmitText={textSubmit}
                containerStyle={{ padding: '10%' }}
                handlerSubmit={(data) => handlerSubmit(data)}
                renderBottomSubmitForm={sidebarAction === DataTableActions.view ? () => <></> : null}
                onChangeField={onChangeField}
                loading={submitData?.loadingsRef?.current?.find}
                loadingView={
                    findData?.loadingsRef?.current?.find
                }
                renderFooterForm={accessPaymentSetting ? renderFooterForm : null}
                disabled={sidebarAction === DataTableActions.view}
            />
        )
    }, [
        fieldsRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find,
        clientData
    ])

    return {
        sidebar,
        renderForm,
        sidebarPaymentClient,
        alertPaymentClient,
        renderPaymentForm,
    }
}