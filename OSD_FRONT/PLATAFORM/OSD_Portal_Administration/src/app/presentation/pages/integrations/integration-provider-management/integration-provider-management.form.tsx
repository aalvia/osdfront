import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import { CatalogController } from "services/catalog.controller"
import { onCancelGetCatalogData } from "services/catalog.use-cases"
import { ConnectionController } from "services/connection.controller"
import {
    onCancelCreateConnectionProvider,
    onCancelGetConnectionProviderById,
    onCancelUpdateConnectionProvider
} from "services/connection.use-cases"
import { consoleLog } from "services/console-log.helper"
import {
    ButtonIconPosition,
    CatalogData,
    CatalogDataRequest,
    CatalogDataResponse,
    CatalogKey,
    ConnectionProviderData,
    ConnectionProviderDetailData,
    ConnectionProviderDetailRequest,
    ConnectionProviderDetailResponse,
    CreateUpdateConnectionProviderRequest,
    DataTableActions,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IconFamily,
    IFormField,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading
} from "shared-types"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getErrorMessageRegularExpression } from "ui_components/get-error-regular-expression.helper"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { groupItemsWithAlias } from "ui_components/json-parse.helper"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { extractDomain } from "ui_components/truncate-text.helper"
import { validateFieldValue } from "ui_components/validate-field-value.helper"
import { IntegrationProviderField, useIntegrationProviderManagementFieldsFormHook } from '.'

const toastId = ToastActionId.integrationProvider

export const useIntegrationProviderManagementFormHook = (props: Record<string, any>) => {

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
        titleUpdate,
        titleCreate,
        submitButtonCreate,
        submitButtonUpdate,
        addForm,
        updateForm,
        nameLabel,
        namePlaceholder,
        nameHint,
        connectionTypeLabel,
        connectionTypePlaceholder,
        connectionTypeHint,
        providerLabel,
        providerPlaceholder,
        providerHint,
        descriptionLabel,
        descriptionPlaceholder,
        descriptionHint,
        integrationLabel,
        integrationPlaceholder,
        integrationHint,
        connectionLabel,
        connectionPlaceholder,
        connectionHint,
        redirectLabel,
        redirectPlaceholder,
        redirectHint,
        domainLabel,
        domainPlaceholder,
        domainHint,
        imageLabel,
        imagePlaceholder,
        imageHint,
        createDynamicFieldSubtitle
    } = getLabelLanguage('administration.integrationProviderManagement.form')

    const findData = useLoadingData<ConnectionProviderDetailResponse, ConnectionProviderDetailData>({ dataKey: 'data' })
    const catalogData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const itemSelected: ConnectionProviderData = useMemo(() => {
        return itemSelectedRef?.current?.idProvider ? { ...itemSelectedRef.current } : null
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
            field: IntegrationProviderField.name,
            label: nameLabel,
            placeholder: namePlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: nameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: false
        },
        {
            field: IntegrationProviderField.type,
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
            field: IntegrationProviderField.provider,
            label: providerLabel,
            placeholder: providerPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: providerHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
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
            field: IntegrationProviderField.description,
            label: descriptionLabel,
            placeholder: descriptionPlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: descriptionHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: false
        },
        {
            field: IntegrationProviderField.integration,
            label: integrationLabel,
            placeholder: integrationPlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: integrationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: false
        },
        {
            field: IntegrationProviderField.connection,
            label: connectionLabel,
            placeholder: connectionPlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: connectionHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: false
        },
        {
            field: IntegrationProviderField.redirect,
            label: redirectLabel,
            placeholder: redirectPlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: redirectHint,
            validationType: FieldValidationType.url,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: false
        },
        {
            field: IntegrationProviderField.domain,
            label: domainLabel,
            placeholder: domainPlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: domainHint,
            validationType: FieldValidationType.domain,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: true
        },
        {
            field: IntegrationProviderField.image,
            label: imageLabel,
            placeholder: imagePlaceholder,
            type: TypeFormField.file,
            value: null,
            hint: imageHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: false
        }
    ])
    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onGetData()
        return () => {
            onCancelGetConnectionProviderById()
            onCancelGetCatalogData()
        }
    }, [
        itemSelected,
        sidebarAction
    ])

    const hasIntegrationForm = useMemo(() => {
        return !!findData?.dataRef?.current?.data?.hasIntegrationForm
    }, [
        findData?.dataRef?.current?.data?.hasIntegrationForm
    ])

    const {
        existDynamicForm,
        sidebarFields,
        renderFormFields,
        onOpenSidebarFields,
        generateCreateUpdateData,
        onClearFields
    } = useIntegrationProviderManagementFieldsFormHook({
        sidebarActionRef,
        itemSelectedRef,
        hasIntegrationForm
    })

    const connectionProviderData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    const catalogItems = useMemo(() => {
        return groupItemsWithAlias(
            catalogData.getDataList(),
            'nameCatalog',
            {
                [CatalogKey.connectionType]: IntegrationProviderField.type,
                [CatalogKey.connectionProvider]: IntegrationProviderField.provider,
            },
        )
    }, [
        catalogData?.dataRef?.current
    ])

    useEffect(() => {
        onFillFields()
    }, [
        connectionProviderData,
        catalogItems
    ])

    useEffect(() => {
        onChangeDomain()
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, IntegrationProviderField.redirect)]?.value
    ])

    const onChangeDomain = () => {
        const auxFields = [...fieldsRef.current]
        const [
            indexRedirect,
            indexDomain
        ] = getIndexField(auxFields, [
            IntegrationProviderField.redirect,
            IntegrationProviderField.domain
        ])
        const domain = extractDomain(auxFields[indexRedirect].value)
        auxFields[indexDomain].value = domain
        auxFields[indexDomain].valid = validateFieldValue(auxFields[indexDomain].validationType, auxFields[indexDomain].value)
        auxFields[indexDomain].hint = getLabelLanguage(getErrorMessageRegularExpression(auxFields[indexDomain].validationType))
        auxFields[indexDomain].dirty = !!auxFields[indexDomain].value
        setFields(auxFields)
    }

    const onCloseSidebar = () => {
        onClearFields()
        findData.setData(null)
        submitData.setData(null)
        onCancelGetConnectionProviderById()
        onCancelCreateConnectionProvider()
        onCancelUpdateConnectionProvider()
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
            onGetConnectionProviderById(),
            onGetCatalogData(),
        ]
        await Promise.all(callbacks)
        loadingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetConnectionProviderById = async (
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
            const body: ConnectionProviderDetailRequest = {
                [IntegrationProviderField.id]: itemSelected?.[IntegrationProviderField.id]
            }
            const result = await ConnectionController.getConnectionProviderById(body)
            consoleLog('onGetConnectionProviderById', result, body)
            findData.setData(result)
            findData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }
    }

    const onGetCatalogData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        catalogData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: CatalogDataRequest = {
            name: [
                CatalogKey.connectionType,
                CatalogKey.connectionProvider,
            ]
        }
        const result = await CatalogController.getCatalogData(body)
        consoleLog('onGetCatalogData', result, body)
        catalogData.setData(result)
        catalogData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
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
            indexConnectionType,
            indexProvider,
        ] = getIndexField(auxFields, [
            IntegrationProviderField.type,
            IntegrationProviderField.provider
        ])

        auxFields[indexConnectionType].extraData.data = catalogItems[IntegrationProviderField.type]
        auxFields[indexProvider].extraData.data = catalogItems[IntegrationProviderField.provider]
        if (
            fillForms.some(i => i === sidebarAction) &&
            connectionProviderData?.idProvider
        ) {
            const existImage = !!connectionProviderData?.[IntegrationProviderField.image]?.name
            auxFields.forEach(field => {
                if (field?.active) {
                    switch (field.type) {
                        case TypeFormField.dropdown:
                            field.value = field?.extraData?.data?.find?.(item => item?.code === connectionProviderData?.[field.field] || item?.name === connectionProviderData?.[field.field])
                            field.valid = !!field?.value
                            field.dirty = !!field?.value
                            break;
                        case TypeFormField.file:
                            field.value = connectionProviderData?.[field.field]?.name ? [{ ...connectionProviderData?.[field.field] }] : []
                            field.valid = existImage
                            field.dirty = existImage
                            break;
                        case TypeFormField.input:
                            field.value = connectionProviderData?.[field.field]
                            field.valid = !!field?.value
                            field.dirty = !!field?.value
                            break;
                        default:
                            break;
                    }
                }
            })
        } else {
            auxFields[indexProvider].value = catalogItems[IntegrationProviderField.provider]?.[0]
            auxFields[indexProvider].valid = !!auxFields[indexProvider].value
            auxFields[indexProvider].dirty = !!auxFields[indexProvider].value
        }
        setFields(auxFields)
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            if (sidebarAction === DataTableActions.create && !existDynamicForm) {
                showToast({
                    id: toastId,
                    title: titleCreate,
                    subtitle: createDynamicFieldSubtitle,
                    resultCode: ResponseCodeDB.warning
                })
                return null
            }
            submitData.onChangeLoading(
                true
            )
            setFields([...data.raw])
            const body: CreateUpdateConnectionProviderRequest = {
                ...data.data,
                [IntegrationProviderField.type]: data.data[IntegrationProviderField.type]?.code,
                [IntegrationProviderField.provider]: data.data[IntegrationProviderField.provider]?.name,
                [IntegrationProviderField.image]: data.data[IntegrationProviderField.image]?.[0],
                integrationForm: generateCreateUpdateData()
            }
            let result: GenericResponse = undefined
            switch (sidebarAction) {
                case DataTableActions.create:
                    result = await ConnectionController.createConnectionProvider(body)
                    break;
                case DataTableActions.update:
                    body[IntegrationProviderField.id] = itemSelected?.[IntegrationProviderField.id]
                    result = await ConnectionController.updateConnectionProvider(body)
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

    const renderBottomFieldComponent = useCallback((formField: IFormField) => {
        if (formField.field !== IntegrationProviderField.image) return null
        let textButton = addForm
        let iconName = 'FiPlus'
        if (existDynamicForm) {
            textButton = updateForm
            iconName = 'FiEdit'
        }
        return (
            <div className="flex justify-content-end">
                <ButtonComponent
                    rounded={false}
                    isText={true}
                    textButton={textButton}
                    onPressButton={onOpenSidebarFields}
                    icon={<IconComponent family={IconFamily.feather} name={iconName} color={colors.secondary} />}
                    iconPos={ButtonIconPosition.left}
                    className='btn-secondary btn-icon'
                    container={{
                        borderRadius: 3.5,
                        padding: 5,
                        marginTop: 5,
                        paddingRight: 10
                    }}
                    disable={
                        loadingData?.loadingsRef?.current?.find ||
                        submitData?.loadingsRef?.current?.find
                    }
                />
            </div>
        )
    }, [
        fieldsRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find,
        connectionProviderData,
        existDynamicForm
    ])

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
                disabled={sidebarAction === DataTableActions.view}
                renderBottomFieldComponent={renderBottomFieldComponent}
            />
        )
    }, [
        fieldsRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find,
        existDynamicForm,
    ])

    return {
        sidebar,
        renderForm,
        sidebarFields,
        renderFormFields
    }
}