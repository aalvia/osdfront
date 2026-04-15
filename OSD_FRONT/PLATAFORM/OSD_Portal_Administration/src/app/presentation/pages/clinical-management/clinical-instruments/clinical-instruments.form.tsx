import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ButtonIconPosition, DataTableActions, FieldValidationType, FormComponentPropsRef, FormResult, IFormField, ToastActionId, TypeFormField, TypeLoading } from "shared-types";
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { ToastContext } from 'ui_components/toast.provider';
import { UserContext } from 'ui_components/user.provider';
import { ClinicalInstrumentField, useMedicalSupplierFormHook, useClinicalStockFormHook } from '.';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { consoleLog } from 'services/console-log.helper';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { FormComponent } from 'ui_components/form.component';
import { ButtonComponent } from 'ui_components/button.component';

const toastId = ToastActionId.clinicalInstruments

export const useClinicalInstrumentFormHook = (props: Record<string, any>) => {
    const {
        sidebarAction,
        itemSelected,
        setSidebarAction,
        setItemSelected
    } = {...props}

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        userData
    } = useContext(UserContext)
    

    const {
        titleUpdate,
        titleCreate,
        submitButtonCreate,
        submitButtonUpdate,
        codeLabel,
        codePlaceholder,
        codeHint,
        nameLabel,
        namePlaceholder,
        nameHint,
        descriptionLabel,
        descriptionPlaceholder,
        descriptionHint,
        typeLabel,
        typePlaceholder,
        typeHint,
        categoryLabel,
        categoryPlaceholder,
        categoryHint,
        optionsLabel,
        optionsPlaceholder,
        optionsHint,
        supplierLabel,
        supplierPlaceholder,
        supplierHint,
        imageLabel,
        imagePlaceholder,
        imageHint,
    } = getLabelLanguage('administration.clinicalManagement.clinicalInstruments.form')

    const findData = useLoadingData<any, any>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: ClinicalInstrumentField.code,
            label: codeLabel,
            placeholder: codePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: codeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    minLength: 2
                }
            }
        },
        {
            field: ClinicalInstrumentField.name,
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
                    minLength: 2
                }
            }
        },
        {
            field: ClinicalInstrumentField.description,
            label: descriptionLabel,
            placeholder: descriptionPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: descriptionHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                input: {
                    minLength: 2
                }
            }
        },
        {
            field: ClinicalInstrumentField.type,
            label: typeLabel,
            placeholder: typePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: typeHint,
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
            field: ClinicalInstrumentField.category,
            label: categoryLabel,
            placeholder: categoryPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: categoryHint,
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
            field: ClinicalInstrumentField.options,
            label: optionsLabel,
            placeholder: optionsPlaceholder,
            type: TypeFormField.checkBox,
            value: [],
            hint: optionsHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                radio: {
                    multipleCheckBox: true,
                    enableAllCheckOption: false,
                    containerStyle: {
                        display: 'grid',
                        gridTemplateColumns: "repeat(2, 1fr)",
                        columnGap: 10
                    }
                }
            },
            extraData: {
                data: [
                    {
                        code: 'CLINICAL_USE',
                        name: 'Clinical Use'
                    },
                    {
                        code: 'STERILIZABLE',
                        name: 'Sterilizable'
                    },
                    {
                        code: 'REUSABLE',
                        name: 'Reusable'
                    },
                    {
                        code: 'EXPIRATION_DATE',
                        name: 'Expiration Date Required'
                    }
                ]
            },
        },
        {
            field: ClinicalInstrumentField.supplier,
            label: supplierLabel,
            placeholder: supplierPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: supplierHint,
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
            field: ClinicalInstrumentField.image,
            label: imageLabel,
            placeholder: imagePlaceholder,
            type: TypeFormField.file,
            value: '',
            hint: imageHint,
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
    ]);

    const [supplierSidebarAction, setSupplierSidebarAction] = useState<DataTableActions>(null)
    const [stockSidebarAction, setStockSidebarAction] = useState<DataTableActions>(null)

    const {
        supplierSidebar,
        renderSupplierForm
    } = useMedicalSupplierFormHook({
        supplierSidebarAction,
        setSupplierSidebarAction
    })

    const {
        stockSidebar,
        renderStockForm
    } = useClinicalStockFormHook({
        stockSidebarAction,
        setStockSidebarAction
    })

    const clinicalInstrumentData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onGetData()
        /*return () => {
            onCancelGetGoalById()
            onCancelGetCatalogData()
            onCancelGetAllLocationsByClient()
            onCancelGetGroupsByClient()
        }*/
    }, [
        itemSelected,
        sidebarAction
    ])

    const onCloseSidebar = () => {
        //findData.setData(null)
        submitData.setData(null)
        /*onCancelGetGoalById()
        onCancelCreateGoal?.()
        onCancelUpdateGoal?.()*/
        setSidebarAction(null)
        setItemSelected(null)
        const auxFields = formRef?.current?.onResetForm?.()
        consoleLog('onCloseSidebar', auxFields)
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
        await Promise.all([
            
        ])
        loadingData.onChangeLoading(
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
        const auxFields = [...fields]
        const [
            indexType,
            indexCategory
        ] = getIndexField(auxFields, [
            ClinicalInstrumentField.type,
            ClinicalInstrumentField.category
        ])
        auxFields[indexType].extraData.data = []
        auxFields[indexCategory].extraData.data = []
        if ( fillForms.some(i => i === sidebarAction) && clinicalInstrumentData?.idGoal ) {
            auxFields.forEach(field => {
                if (field?.active) {
                    switch (field.field) {
                        case TypeFormField.dropdown:
                            field.value = field?.extraData?.data?.find?.(item => item?.code === clinicalInstrumentData?.[field.field])
                            break;
                        default:
                            field.value = clinicalInstrumentData?.[field.field]
                            break;
                    }
                    field.valid = !!field.value
                    field.dirty = !!field?.value
                }
            })
        }
        consoleLog('onFillFields', auxFields)
        setFields(auxFields)
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        console.log({data})
    }

    const renderRightFieldComponent = useCallback((formField: IFormField) => {
        if (formField.field !== ClinicalInstrumentField.supplier) return null
        return (
            <ButtonComponent
                rounded={false}
                onPressButton={() => setSupplierSidebarAction(DataTableActions.create)}
                icon='pi pi-plus'
                iconPos={ButtonIconPosition.left}
                className='btn-secondary btn-icon'
                container={{
                    borderRadius: 3.5,
                    paddingLeft: 20,
                    paddingRight: 20,
                    paddingBottom: 13.5,
                    paddingTop: 13.5,
                    marginLeft: 10,
                    marginBottom: 'auto'
                }}
                disable={
                    loadingData?.loadingsRef?.current?.find
                }
            />
        )
    }, [
        loadingData?.loadingsRef?.current?.find,
        //createUpdateData?.loadingsRef?.current?.find, 
    ])

    const renderBottomFieldComponent = useCallback((formField: IFormField) => {
        if (formField.field !== ClinicalInstrumentField.supplier) return null
        return (
            <div className="flex justify-content-end">
                <ButtonComponent
                    rounded={false}
                    isText={true}
                    textButton="Stock"
                    onPressButton={() => setStockSidebarAction(DataTableActions.create)}
                    icon='pi pi-plus'
                    iconPos={ButtonIconPosition.left}
                    className='btn-secondary btn-icon'
                    container={{
                        borderRadius: 3.5,
                        paddingLeft: 0,
                        paddingRight: 0,
                        paddingBottom: 13.5,
                        paddingTop: 13.5,
                        marginBottom: 'auto'
                    }}
                    disable={
                        loadingData?.loadingsRef?.current?.find
                    }
                />
            </div>
        )
    }, [
        loadingData?.loadingsRef?.current?.find,
        //createUpdateData?.loadingsRef?.current?.find, 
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
            <>
                <FormComponent
                    ref={formRef}
                    fields={fields}
                    handlerSubmitText={textSubmit}
                    containerStyle={{ padding: '5%' }}
                    handlerSubmit={(data) => handlerSubmit(data)}
                    renderBottomSubmitForm={sidebarAction === DataTableActions.view ? () => <></> : null}
                    onChangeField={onChangeField}
                    loading={submitData?.loadingsRef?.current?.find}
                    loadingView={
                        findData?.loadingsRef?.current?.find
                    }
                    renderRightFieldComponent={renderRightFieldComponent}
                    renderBottomFieldComponent={renderBottomFieldComponent}
                    disabled={sidebarAction === DataTableActions.view}
                />
                {
                    supplierSidebar.renderSidebarConfirm(
                        renderSupplierForm,
                        'custom-advance-sidebar'
                    )
                }
                {
                    stockSidebar.renderSidebarConfirm(
                        renderStockForm,
                        'custom-advance-sidebar'
                    )
                }
            </>
        )
    }, [
        fields,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find
    ])

    return {
        sidebar,
        renderForm
    }
}