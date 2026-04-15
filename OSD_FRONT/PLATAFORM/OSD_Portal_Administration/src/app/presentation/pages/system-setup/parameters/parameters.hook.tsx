import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { CatalogController } from "services/catalog.controller"
import { onCancelCreateMasterCatalog, onCancelGetAllMasterCatalog, onCancelGetDetailCatalogById, onCancelInactiveMasterCatalog, onCancelUpdateMasterCatalog } from "services/catalog.use-cases"
import { consoleLog } from "services/console-log.helper"
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    CreateModuleDetailData,
    CreateUpdateModuleRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IconFamily,
    IFormField,
    InactiveModuleRequest,
    ModuleData,
    ModuleDetailData,
    ModuleDetailResponse,
    ModuleResponse,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { StatusComponent } from "ui_components/status.component"
import { TextEllipsisComponent } from "ui_components/text-ellipsis.component"
import { ToastContext } from "ui_components/toast.provider"
import { truncateText } from "ui_components/truncate-text.helper"
import { ParametersStyles } from "."

enum Field {
    name = 'catalogName',
    description = 'description',
    code = 'value',
    descriptionCode = 'name',
    order = 'orderLevel',
    level = 'level',
    details = 'details',
    status = 'status'
}

enum Filter {
    parameter = 'parameter'
}

const toastId = ToastActionId.clients

export const useParametersHook = () => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        hasAccessPermission
    } = useActivePermission()

    const findData = useLoadingData<ModuleResponse, ModuleData>({ dataKey: 'data' })
    const parameter = useLoadingData<ModuleDetailResponse, ModuleDetailData>({ dataKey: 'data' })
    const createUpdateData = useLoadingData()

    const {
        title,
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        nameLabel,
        namePlaceholder,
        nameHint,
        descriptionLabel,
        descriptionPlaceholder,
        descriptionHint,
        codeLabel,
        codePlaceholder,
        codeHint,
        descriptionCodeLabel,
        descriptionCodePlaceholder,
        descriptionCodeHint,
        orderLabel,
        orderPlaceholder,
        orderHint,
        levelLabel,
        levelPlaceholder,
        levelHint,
        parameterLabel,
        parameterPlaceholder,
        parameterHint,
        deleteMasterCatalogButton
    } = getLabelLanguage('administration.systemSetup.parameters')

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(DataTableActions.create)
    const sidebarActionRef = useRef<DataTableActions>(DataTableActions.create)
    sidebarActionRef.current = sidebarAction

    const [itemSelected, setItemSelected] = useState<ModuleData>(null)
    const itemSelectedRef = useRef<ModuleData>(null)
    itemSelectedRef.current = itemSelected

    const formRef = useRef<FormComponentPropsRef>(null)

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: Filter.parameter,
            label: parameterLabel,
            placeholder: parameterPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: parameterHint,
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
            size: 4
        }
    ])
    const filtersRef = useRef<IFormField[]>([])
    filtersRef.current = filters

    const masterCatalogSelected: ElementIteration = useMemo(() => {
        const indexFilter = getIndexField(filtersRef.current, Filter.parameter)
        return filtersRef?.current?.[indexFilter]?.value
    }, [filtersRef?.current])

    const canCreateUpdate = useMemo(() => {
        const indexFilter = getIndexField(filtersRef.current, Filter.parameter)
        let hasAccess = hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupParameters, AccessType.create)
        if (filtersRef?.current?.[indexFilter]?.value?.code) {
            hasAccess = hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupParameters, AccessType.edit)
        }
        return hasAccess
    }, [])

    const renderBodyValue = (data: any, field: any) => {
        if (field === Field.status) {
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

    const onDeleteDetail = (action: DataTableActions, data: ModuleData) => {
        onPressAction(action, data)
    }

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.name,
            label: nameLabel,
            placeholder: namePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: nameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true
        },
        {
            field: Field.description,
            label: descriptionLabel,
            placeholder: descriptionPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: descriptionHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true
        },
        {
            field: Field.code,
            label: codeLabel,
            placeholder: codePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: codeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true
        },
        {
            field: Field.descriptionCode,
            label: descriptionCodeLabel,
            placeholder: descriptionCodePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: descriptionCodeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true
        },
        {
            field: Field.order,
            label: orderLabel,
            placeholder: orderPlaceholder,
            type: TypeFormField.input,
            value: 0,
            hint: orderHint,
            validationType: FieldValidationType.none,
            dirty: true,
            valid: true,
            required: false,
            active: true,
            size: 6,
            config: {
                input: {
                    isNumber: true
                }
            }
        },
        {
            field: Field.level,
            label: levelLabel,
            placeholder: levelPlaceholder,
            type: TypeFormField.input,
            value: 0,
            hint: levelHint,
            validationType: FieldValidationType.none,
            dirty: true,
            valid: true,
            required: false,
            active: true,
            size: 6,
            config: {
                input: {
                    isNumber: true
                }
            }
        },
        {
            field: Field.details,
            type: TypeFormField.table,
            value: [],
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                table: {
                    headerRowFields: [Field.code, Field.descriptionCode, Field.order, Field.level],
                    headerRowLabels: ['Code', 'Desc.', 'Order', 'level'],
                    enableActions: true,
                    enableEdit: false,
                    enableSearch: false,
                    idRow: 'code',
                    className: 'unstyle-data-table',
                    classNameContainer: '',
                    container: {
                        padding: 0
                    },
                    renderBodyValue,
                    onPressAction: onDeleteDetail
                }
            },
            extraData: {
                data: []
            }
        }
    ])
    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    useEffect(() => {
        onGetParameters()
        return () => {
            onCancelGetAllMasterCatalog?.()
            onCancelInactiveMasterCatalog?.()
        }
    }, [])

    const onCancelRequestSidebar = () => {
        onCancelCreateMasterCatalog?.()
        onCancelUpdateMasterCatalog?.()
        onCancelGetDetailCatalogById?.()
    }

    useEffect(() => {
        onGetDetailCatalogById()
        return () => {
            onCancelGetDetailCatalogById()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef?.current, Filter.parameter)]?.value?.code
    ])

    useEffect(() => {
        onFillDropdown()
    }, [findData?.dataRef?.current])

    
    useEffect(() => {
        onChangeFieldsByAction()
    }, [
        filtersRef?.current?.[getIndexField(filtersRef?.current, Filter.parameter)]?.value,
        parameter?.dataRef?.current,
        sidebarActionRef?.current
    ])

    const actionDataTable = useMemo(() => {
        const indexFilter = getIndexField(filtersRef.current, Filter.parameter)
        const isUpdate = filtersRef.current[indexFilter].value?.code
        return isUpdate ? DataTableActions.update : DataTableActions.create
    }, [
        filtersRef?.current
    ])

    const onChangeFieldsByAction = () => {
        const auxFields = [...fieldsRef.current]
        const indexFilter = getIndexField(filtersRef.current, Filter.parameter)
        const indexName = getIndexField(auxFields, Field.name)
        const indexDescription = getIndexField(auxFields, Field.description)
        const indexDetails = getIndexField(auxFields, Field.details)


        const isUpdate = filtersRef.current[indexFilter].value?.code

        auxFields[indexName].disabled = isUpdate
        auxFields[indexName].value = filtersRef.current[indexFilter].value?.name ?? ''
        auxFields[indexName].dirty = !!auxFields[indexName].value
        auxFields[indexName].valid = !!auxFields[indexName].value

        auxFields[indexDescription].disabled = isUpdate
        auxFields[indexDescription].value = filtersRef.current[indexFilter].value?.description ?? ''
        auxFields[indexDescription].dirty = !!auxFields[indexDescription].value
        auxFields[indexDescription].valid = !!auxFields[indexDescription].value

        const details = parameter?.dataRef?.current?.data?.length > 0 ? parameter.dataRef.current.data.map((item, index) => ({
            [Field.code]: item[Field.code],
            [Field.descriptionCode]: item[Field.descriptionCode],
            [Field.level]: item[Field.level],
            relationOrder: item?.relationOrder ?? 0,
            orderLevel: index
        })) : []
        
        auxFields[indexDetails].value = details
        auxFields[indexDetails].extraData['data'] = details

        consoleLog('onChangeFieldsByAction', details)

        setFields(auxFields)
    }

    const onGetDetailCatalogById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        parameter.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getDetailCatalogById({
            idMasterCatalog: filtersRef?.current?.[getIndexField(filtersRef?.current, Filter.parameter)]?.value?.code
        })
        consoleLog('onGetDetailCatalogById', result)
        parameter.setData(result)
        parameter.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onFillDropdown = () => {
        const items: ElementIteration[] = findData.existDataList() ? findData.getDataList().map(item => ({
            code: item.idMasterCatalog,
            name: item.name,
            description: item.description
        })) : []
        const auxFilters = [...filtersRef.current]
        const indexFilter = getIndexField(auxFilters, Filter.parameter)
        auxFilters[indexFilter].extraData = { data: items }
        setFilters(auxFilters)
    }

    const onDeleteDetailParameter = async () => {
        const auxFields = [...fieldsRef.current]
        const indexDetail = getIndexField(auxFields, Field.details)
        const indexItem = auxFields[indexDetail]?.value?.findIndex?.(item => item[Field.code] === itemSelectedRef?.current?.[Field.code])
        consoleLog('indexItem', indexItem)
        if (typeof indexItem === 'number' && indexItem >= 0) {
            auxFields[indexDetail].value.splice(indexItem, 1)
            setFields(auxFields)
        }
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

    const onGetParameters = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getAllMasterCatalog()
        consoleLog('onGetParameters', result)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPressAction = (action: DataTableActions, data: ModuleData) => {
        setSidebarAction(action)
        if (data) setItemSelected(data)
        const tint = colors.warning as PaletteColors
        switch (action) {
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
            case DataTableActions.delete:
                alert.onChangeDisplay(true, {
                    title: 'Are you sure to delete this element',
                    message: 'This action cannot be reversed',
                    color: tint,
                    icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
                    extraData: {
                        colorClassName: 'warning',
                        action: onDeleteDetailParameter
                    }
                })
                break;
            default:
                
                break;
        }
    }

    const handlerSubmit = async (data: FormResult) => {
            
        hideToast(toastId)
        if (data?.valid) {
            setFields([...data.raw])
            
            const indexFilter = getIndexField(filtersRef.current, Filter.parameter)
            const idMasterCatalog = filtersRef.current[indexFilter].value?.code
            const body: CreateUpdateModuleRequest = {
                masterData: {
                    idMasterCatalog,
                    name: data.data[Field.name],
                    [Field.description]: data.data[Field.description]
                },
                details:  data.data[Field.details]?.length > 0 ? data.data[Field.details].map((item) => ({
                    ...item,
                    orderLevel: item[Field.order],
                    [Field.level]: item[Field.level] ?? 0
                })) : []
            }
            createUpdateData.onChangeLoading(true)
           
            let result: GenericResponse = undefined
            if (idMasterCatalog) {
                result = await CatalogController.updateMasterCatalog(body)
            } else {
                result = await CatalogController.createMasterCatalog(body)
            }
            consoleLog('handlerSubmit', result, body)
            createUpdateData.setData(result)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebar.onChangeDisplay(!!idMasterCatalog)
                await onGetParameters()
                await onGetDetailCatalogById()
            }
            createUpdateData.onChangeLoading(false)
            
            showToast({
                id: toastId,
                title: idMasterCatalog ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const onChangeFilters = (data: IFormField[]) => {
        setFilters([...data])
    }
    

    const onPressAdd = () => {
        const fieldList: Field[] = [
            Field.code,
            Field.descriptionCode
        ]
        const auxFields = [...fieldsRef.current]
        const indexCode = getIndexField(auxFields, Field.code)
        const indexDescriptionCode = getIndexField(auxFields, Field.descriptionCode)
        const indexOrder = getIndexField(auxFields, Field.order)
        const indexLevel = getIndexField(auxFields, Field.level)
        const indexDetails = getIndexField(auxFields, Field.details)

        const errors = auxFields.filter(field => {
            return fieldList.some(f => f === field.field) && !field.valid
        })

        if (errors?.length > 0) {
            showToast({
                id: 'addDetail' as any,
                title: 'Add Detail',
                subtitle: 'Please fill in the fields correctly to add a detail',
                resultCode: ResponseCodeDB.warning
            })
        } else {
            const detail: CreateModuleDetailData = {
                [Field.code]: auxFields[indexCode].value,
                [Field.descriptionCode]: auxFields[indexDescriptionCode].value,
                [Field.order]: auxFields[indexOrder].value ?? 0,
                [Field.level]: auxFields[indexLevel].value ?? 0,
                relationOrder: 0
            }
            const existDetail = auxFields[indexDetails]?.value?.find?.(value => value[Field.code] === detail[Field.code])
            consoleLog('', existDetail, detail)
            if (!existDetail) {
                auxFields[indexDetails].value.push(detail)
                auxFields[indexDetails].extraData['data'] = auxFields[indexDetails].value
                auxFields[indexCode].value = ''
                auxFields[indexDescriptionCode].value = ''
                auxFields[indexOrder].value = 0
                auxFields[indexLevel].value = 0
            } else {
                showToast({
                    id: 'addDetail' as any,
                    title: 'Add Detail',
                    subtitle: 'The detail code is already added',
                    resultCode: ResponseCodeDB.warning
                })
                
            }
        }
        setFields(auxFields)
    }

    const renderTopFieldComponent = (formField: IFormField) => {
        let header = undefined
        switch (formField.field) {
            case Field.name:
                header = <div className={ParametersStyles.headerFieldContainer}><p className={ParametersStyles.headerField}>Master</p></div>
                break;
            case Field.code:
                header = <div className={ParametersStyles.container}
                    style={{
                        marginBottom: 5,
                        paddingLeft: 0,
                        paddingRight: 0
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            flex: 1
                        }}
                    ><p className={ParametersStyles.headerField}>Detail</p></div>
                    <div>
                        <ButtonComponent
                            textButton='Add'
                            rounded={false}
                            onPressButton={() => onPressAdd()}
                            icon='pi pi-plus'
                            iconPos={ButtonIconPosition.right}
                            className='btn-secondary btn-icon'
                            container={{
                                borderRadius: 5,
                                padding: 5
                            }}
                        />
                    </div>
                </div>
                break;
            default:
                break;
        }
        return header
    }

    const renderForm = useMemo(() => {
        let textSubmit = submitButtonCreate
        const indexFilter = getIndexField(filtersRef.current, Filter.parameter)
        if (filtersRef?.current?.[indexFilter]?.value?.code) textSubmit = submitButtonUpdate 
        return (
            <FormComponent
                ref={formRef}
                fields={fieldsRef.current}
                handlerSubmitText={textSubmit}
                containerStyle={{
                    padding: '10%'
                }}
                handlerSubmit={(data) => handlerSubmit(data)}
                onChangeField={onChangeField}
                loading={createUpdateData?.loadingsRef?.current?.find}
                renderTopFieldComponent={renderTopFieldComponent}
                loadingView={parameter?.loadingsRef?.current?.find}
            />
        )
    }, [
        fieldsRef?.current,
        filtersRef?.current,
        formRef?.current,
        parameter?.dataRef?.current?.data,
        parameter?.loadingsRef?.current?.find,
        createUpdateData?.loadingsRef?.current?.find
    ])

    const textAdd = useMemo(() => {
        let auxTextAdd = submitButtonCreate
        const indexFilter = getIndexField(filtersRef.current, Filter.parameter)
        if (filtersRef?.current?.[indexFilter]?.value?.code) auxTextAdd = submitButtonUpdate
        return auxTextAdd
    }, [
        filtersRef?.current
    ])

    const onDeleteMasterCatalog = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        parameter.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: InactiveModuleRequest = {
            idMasterCatalog: masterCatalogSelected?.code
        }
        const result = await CatalogController.inactiveMasterCatalog(body)
        consoleLog('onDeleteMasterCatalog', result, body)
        if (result?.status === ResponseCodeDB.success) {
            const auxFilters = [...filtersRef.current]
            const indexFilter = getIndexField(auxFilters, Filter.parameter)
            auxFilters[indexFilter].value = null
            setFilters(auxFilters)
            onGetParameters(false)
        }
        parameter.onChangeLoading(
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

    const onPressDeleteMasterAction = () => {
        const tint = colors.warning as PaletteColors
        alert.onChangeDisplay(true, {
                title: 'Are you sure to delete this element',
                message: 'This action cannot be reversed',
                color: tint,
                icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
                extraData: {
                    colorClassName: 'warning',
                    action: onDeleteMasterCatalog
                }
            })
    }

    const renderCreateUpdateButton = () => {
        const masterSelected = filtersRef?.current?.[getIndexField(filtersRef?.current, Filter.parameter)]?.value
        if (!canCreateUpdate) return null
        return (
            <div>
                <ButtonComponent
                    textButton={textAdd}
                    rounded={false}
                    onPressButton={() => onPressAction(actionDataTable, null)}
                    icon='pi pi-plus'
                    iconPos={ButtonIconPosition.right}
                    className='btn-secondary btn-icon'
                    container={{
                        borderRadius: 5,
                        margin: 10
                    }}
                />
                {
                    masterSelected &&
                    <ButtonComponent
                        textButton={deleteMasterCatalogButton}
                        rounded={false}
                        onPressButton={onPressDeleteMasterAction}
                        icon='pi pi-trash'
                        iconPos={ButtonIconPosition.right}
                        className='btn-warning btn-icon'
                        container={{
                            borderRadius: 5,
                            margin: 10
                        }}
                    />
                }
            </div>
        )
    }
    
    return {
        title,
        alert,
        sidebar,
        parameter,
        filtersRef,
        renderForm,
        onChangeFilters,
        onPressAction,
        renderCreateUpdateButton,
        renderBodyValue
    }
}