import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import { CatalogController } from "services/catalog.controller"
import {
    onCancelGetCatalogData,
    onCancelGetIntegrationProviderFormById
} from "services/catalog.use-cases"
import {
    onCancelUpdateIntegrationProviderForm
} from "services/connection.use-cases"
import { consoleLog } from "services/console-log.helper"
import { existUuid, generateUuid } from "services/uuid.helper"
import {
    ButtonIconPosition,
    CatalogData,
    CatalogDataResponse,
    ConnectionProviderData,
    CreateUpdateIntegrationProviderFormRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    IconFamily,
    IFormField,
    IntegrationProviderFormDetailData,
    IntegrationProviderFormDetailRequest,
    IntegrationProviderFormDetailResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading
} from "shared-types"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import {
    handlerSubmitForm,
    parseDynamicForm
} from "ui_components/form.helper"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { IntegrationProviderField } from '.'

const toastId = ToastActionId.integrationProvider

export const useIntegrationProviderManagementFieldsFormHook = (props: Record<string, any>) => {

    const {
        sidebarActionRef,
        itemSelectedRef,
        hasIntegrationForm,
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
        addForm,
        title,
        titleUpdate,
        titleCreate,
        submitButtonCreate,
        submitButtonUpdate,
        formTypeLabel,
        formTypePlaceholder,
        formTypeHint,
        addDynamicFieldSubtitle
    } = getLabelLanguage('administration.integrationProviderManagement.fields.form')

    const findData = useLoadingData<IntegrationProviderFormDetailResponse, IntegrationProviderFormDetailData>({ dataKey: 'data' })
    const formTypeData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const onClose = () => {
        onCloseSidebar()
    }

    const sidebarFields = useSidebarContentHook({
        onClose
    })

    const sidebarAction: DataTableActions = useMemo(() => {
        if (!sidebarFields?.displayRef?.current) return null
        return sidebarActionRef?.current
    }, [
        sidebarActionRef?.current,
        sidebarFields?.displayRef?.current
    ])

    const itemSelected: ConnectionProviderData = useMemo(() => {
        return itemSelectedRef?.current?.idProvider ? { ...itemSelectedRef.current } : null
    }, [
        itemSelectedRef?.current
    ])

    const dynamicFormRef = useRef<FormComponentPropsRef>(null)

    const [dynamicFields, setDynamicFields] = useState<IFormField[]>([
        {
            field: IntegrationProviderField.formType,
            label: formTypeLabel,
            placeholder: formTypePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: formTypeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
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
    const dynamicFieldsRef = useRef<IFormField[]>([])
    dynamicFieldsRef.current = dynamicFields

    const existDynamicForm = useMemo(() => {
        return !sidebarFields?.displayRef?.current && dynamicFieldsRef?.current?.length > 1
    }, [
        sidebarActionRef?.current,
        sidebarFields?.displayRef?.current,
        dynamicFieldsRef?.current
    ])

    useEffect(() => {
        onGetData()
        return () => {
            onCancelGetIntegrationProviderFormById()
            onCancelGetCatalogData()
        }
    }, [
        sidebarFields?.displayRef?.current,
        hasIntegrationForm
    ])

    const formType = useMemo(() => {
        return dynamicFieldsRef?.current[getIndexField(dynamicFieldsRef.current, IntegrationProviderField.formType)].value
    }, [
        dynamicFieldsRef?.current[getIndexField(dynamicFieldsRef.current, IntegrationProviderField.formType)].value?.code
    ])

    const formTypeItems: ElementIteration[] = useMemo(() => {
        let items = null
        if (formTypeData?.dataRef?.current) {
            items = formTypeData.existDataList() ? formTypeData.getDataList().map(item => ({
                code: item.idDetail,
                name: item.value
            })) : []
        }
        return items
    }, [
        formTypeData?.dataRef?.current
    ])

    useEffect(() => {
        onFillFields()
    }, [
        findData?.dataRef?.current?.data,
        formTypeItems,
        sidebarFields?.displayRef?.current
    ])

    const onOpenSidebarFields = () => {
        sidebarFields.onChangeDisplay(true, {
            title
        })
    }

    const onClearFields = () => {
        let auxFields = [...dynamicFieldsRef.current]
        if (!Array.isArray(auxFields)) return null
        if (auxFields?.find?.(field => field.field === IntegrationProviderField.formType)) {
            auxFields = auxFields.filter(field => field.field === IntegrationProviderField.formType)
        }
        setDynamicFields(auxFields)
    }

    const onCloseSidebar = () => {
        findData.setData(null)
        submitData.setData(null)
        onCancelGetIntegrationProviderFormById()
        onCancelUpdateIntegrationProviderForm()
        if (
            sidebarActionRef?.current == DataTableActions.update ||
            sidebarActionRef?.current == DataTableActions.view
        ) {
            onClearFields()
        }
    }

    const onGetData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarFields?.displayRef?.current) return null
        loadingData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const callbacks = [
            onGetIntegrationProviderFormById(),
            onGetCatalogFormTypes(),
        ]
        await Promise.all(callbacks)
        loadingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetIntegrationProviderFormById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const includeActions = [
            DataTableActions.update,
            DataTableActions.view
        ]
        if (
            !includeActions.some(i => i === sidebarActionRef?.current) &&
            !hasIntegrationForm
        ) return null
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: IntegrationProviderFormDetailRequest = {
            [IntegrationProviderField.id]: itemSelected?.[IntegrationProviderField.id]
        }
        const result = await CatalogController.getIntegrationProviderFormById(body)
        consoleLog('onGetIntegrationProviderFormById', result, body)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogFormTypes = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        formTypeData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogFormTypes()
        consoleLog('onGetCatalogFormTypes', result)
        formTypeData.setData(result)
        formTypeData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onFillFields = () => {
        if (!sidebarFields?.displayRef?.current) return null
        const auxFields = [...dynamicFieldsRef.current]
        const [
            indexFormType,
        ] = getIndexField(auxFields, [
            IntegrationProviderField.formType,
        ])
        auxFields[indexFormType].extraData.data = formTypeItems
        if (
            findData.existDataList()
        ) {
            findData.getDataList().forEach(item => {
                if (!auxFields.some(field => field.field === item.formType)) {
                    const auxField = {
                        field: item.formType,
                        label: item.formTypeName,
                        type: TypeFormField.dynamicFields,
                        value: item.fields.map(f => ({
                            ...f,
                            extraData: {
                                ...f.extraData,
                                id: generateUuid()
                            }
                        })),
                        hint: `${item.formTypeName} form is required`,
                        validationType: FieldValidationType.none,
                        dirty: true,
                        valid: item.fields?.length > 0,
                        required: !item?.embedded,
                        active: true,
                        group: { code: item.formType },
                        extraData: {
                            data: [],
                            embedded: !!item?.embedded,
                        }
                    } as IFormField
                    auxFields.push(auxField)
                }
            })
        }
        setDynamicFields(auxFields)
    }

    const onChangeField = (data: IFormField[]) => {
        consoleLog('onChangeField', data)
        setDynamicFields([...data])
    }

    const generateCreateUpdateData = () => {
        const data = handlerSubmitForm(dynamicFieldsRef.current)
        return parseDynamicForm(data)
    }

    const onUpdateIntegrationProviderForm = async (data: FormResult) => {
        submitData.onChangeLoading(
            true
        )
        const body: CreateUpdateIntegrationProviderFormRequest = {
            [IntegrationProviderField.id]: itemSelected?.idProvider,
            integrationForm: parseDynamicForm(data)
        }
        const result = await CatalogController.updateIntegrationProviderForm(body)
        consoleLog('onUpdateIntegrationProviderForm', result, body)
        submitData.setData(result)
        const success = result.status === ResponseCodeDB.success
        if (success) {
            sidebarFields.onChangeDisplay(false)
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

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            if (!existUuid<IFormField>(data.raw, (i) => i.field)) {
                showToast({
                    id: toastId,
                    title: titleCreate,
                    subtitle: addDynamicFieldSubtitle,
                    resultCode: ResponseCodeDB.warning
                })
                return null
            }
            setDynamicFields([...data.raw])
            switch (sidebarAction) {
                case DataTableActions.create:
                    sidebarFields.onChangeDisplay(false)
                    break;
                case DataTableActions.update:
                    onUpdateIntegrationProviderForm(data)
                    break;
                default:
                    break;
            }
        }
    };

    const onAddForm = () => {
        const auxFields = [...dynamicFieldsRef.current]
        const indexField = getIndexField(auxFields, formType?.code)
        if (!auxFields?.[indexField]?.field) {
            auxFields.push({
                field: formType.code,
                label: formType.name,
                type: TypeFormField.dynamicFields,
                value: [],
                hint: `${formType.name} form is required`,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: true,
                group: { code: formType.code }
            })
            setDynamicFields(auxFields)
        }
    }

    const renderBottomFieldComponent = useCallback((formField: IFormField) => {
        if (formField.field !== IntegrationProviderField.formType) return null
        if (!formField.value?.code) return null
        return (
            <div className="flex justify-content-end">
                <ButtonComponent
                    rounded={false}
                    isText={true}
                    textButton={addForm}
                    onPressButton={onAddForm}
                    icon={<IconComponent family={IconFamily.feather} name='FiPlus' color={colors.secondary} />}
                    iconPos={ButtonIconPosition.left}
                    className='btn-secondary btn-icon'
                    container={{
                        borderRadius: 3.5,
                        padding: 5,
                        marginTop: 5,
                        paddingRight: 10,
                        marginLeft: 'auto'
                    }}
                    disable={
                        submitData?.loadingsRef?.current?.find ||
                        findData?.loadingsRef?.current?.find
                    }
                />
            </div>
        )
    }, [
        dynamicFieldsRef?.current,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find
    ])

    const onRemoveField = (field: IFormField) => {
        const auxField = [...dynamicFieldsRef.current]
        const indexField = getIndexField(auxField, field.field)
        auxField.splice(indexField, 1)
        setDynamicFields(auxField)
    }

    const renderCustomLabel = useCallback((labelComponent: React.JSX.Element, field: IFormField) => {
        if (field.field === IntegrationProviderField.formType) return null
        return (
            <div className="w-full flex flex-wrap justify-content-between align-items-center">
                {labelComponent}
                <div className="flex flex-wrap align-items-center">
                    <ButtonComponent
                        rounded
                        isText
                        onPressButton={() => onRemoveField(field)}
                        disable={
                            submitData?.loadingsRef?.current?.find ||
                            findData?.loadingsRef?.current?.find
                        }
                        icon={<IconComponent family={IconFamily.feather} name='FiTrash2' color={colors.warning} />}
                        className='btn-warning'
                        container={{
                            borderRadius: 3.5,
                            padding: 0,
                            height: 25,
                            width: 25
                        }}
                    />
                </div>
            </div>
        )
    }, [
        dynamicFieldsRef?.current,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find
    ])

    const renderFormFields = useMemo(() => {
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
                ref={dynamicFormRef}
                fields={dynamicFieldsRef.current}
                handlerSubmitText={textSubmit}
                containerStyle={{ padding: '10%' }}
                handlerSubmit={handlerSubmit}
                renderBottomSubmitForm={sidebarAction === DataTableActions.view ? () => <></> : null}
                onChangeField={onChangeField}
                loading={submitData?.loadingsRef?.current?.find}
                loadingView={
                    findData?.loadingsRef?.current?.find
                }
                disabled={sidebarAction === DataTableActions.view}
                renderBottomFieldComponent={renderBottomFieldComponent}
                renderCustomLabel={renderCustomLabel}
            />
        )
    }, [
        dynamicFormRef?.current,
        dynamicFieldsRef?.current,
        sidebarActionRef?.current,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find
    ])

    return {
        existDynamicForm,
        sidebarFields,
        renderFormFields,
        onOpenSidebarFields,
        generateCreateUpdateData,
        onClearFields
    }
}