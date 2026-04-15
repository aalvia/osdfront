import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { AnalyticsController } from "services/analytics.controller"
import {
    onCancelGetOrthodonticTreatmentById
} from "services/analytics.use-cases"
import { consoleLog } from "services/console-log.helper"
import {
    CatalogData,
    CatalogDataResponse,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    IFormField,
    OrthodonticTreatmentDetailData,
    OrthodonticTreatmentDetailRequest,
    OrthodonticTreatmentDetailResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading
} from "shared-types"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { useLoadingData } from "ui_components/loading-data.hook"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { FieldOrthodonticTreatment } from "./orthodontic-treatment-management.enum"
import { CatalogController } from "services/catalog.controller"
import { onCancelGetCatalogOrthodonticAge, onCancelGetCatalogOrthodonticDuration, onCancelGetCatalogOrthodonticInsurance, onCancelGetCatalogOrthodonticType } from "services/catalog.use-cases"

const toastId = ToastActionId.goals

export const useOrthodonticTreatmentManagementFormHook = (props: Record<string, any>) => {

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
        showToast
    } = useContext(ToastContext)

    const {
        titleCreate = 'Create Orthodontic Treatment',
        titleUpdate = 'Update Orthodontic Treatment',
        submitButtonUpdate = 'Update',
        submitButtonCreate = 'Create',
        ageLabel = 'Age',
        agePlaceholder = 'Select age group',
        ageHint = 'Select the age group for this treatment',
        typeLabel = 'Type',
        typePlaceholder = 'Select type',
        typeHint = 'Select the type of treatment',
        insuranceTypeLabel = 'Insurance Type',
        insuranceTypePlaceholder = 'Select insurance type',
        insuranceTypeHint = 'Select the insurance type',
        durationLabel = 'Duration',
        durationPlaceholder = 'Enter duration',
        durationHint = 'Enter the duration of the treatment',
    } = getLabelLanguage('analytics.orthodonticTreatment.form')


    const findData = useLoadingData<OrthodonticTreatmentDetailResponse, OrthodonticTreatmentDetailData>({ dataKey: 'data' })
    const catalogAgeData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const catalogDurationData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const catalogTypeData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const catalogInsuranceData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const itemSelected: OrthodonticTreatmentDetailData = useMemo(() => {
        return itemSelectedRef?.current?.idOrthodonticsTreatment ? { ...itemSelectedRef.current } : null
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
            field: FieldOrthodonticTreatment.type,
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
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true
                }
            }
        },
        {
            field: FieldOrthodonticTreatment.age,
            label: ageLabel,
            placeholder: agePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: ageHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true
                }
            }
        },
        {
            field: FieldOrthodonticTreatment.insuranceType,
            label: insuranceTypeLabel,
            placeholder: insuranceTypePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: insuranceTypeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true
                }
            }
        },
        {
            field: FieldOrthodonticTreatment.duration,
            label: durationLabel,
            placeholder: durationPlaceholder,
            type: TypeFormField.dropdown,
            value: '',
            hint: durationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true
                }
            }
        }
    ])

    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    useEffect(() => {
        onGetData()
        return () => {
            onCancelGetOrthodonticTreatmentById()
            onCancelGetCatalogOrthodonticAge()
            onCancelGetCatalogOrthodonticDuration()
            onCancelGetCatalogOrthodonticType()
            onCancelGetCatalogOrthodonticInsurance()
        }
    }, [
        itemSelected,
        sidebarAction
    ])

    const orthodonticTreatmentData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    const orthoAgeItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (catalogAgeData?.dataRef?.current) {
            items = catalogAgeData.existDataList() ? catalogAgeData.getDataList().map(item => ({
                code: item.idDetail,
                name: item.value
            })) : []
        }
        return items
    }, [
        catalogAgeData?.dataRef?.current
    ])

    const orthoDurationItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (catalogDurationData?.dataRef?.current) {
            items = catalogDurationData.existDataList() ? catalogDurationData.getDataList().map(item => ({
                code: item.idDetail,
                name: item.value
            })) : []
        }
        return items
    }, [
        catalogDurationData?.dataRef?.current
    ])

    const orthoTypeItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (catalogTypeData?.dataRef?.current) {
            items = catalogTypeData.existDataList() ? catalogTypeData.getDataList().map(item => ({
                code: item.idDetail,
                name: item.value
            })) : []
        }
        return items
    }, [
        catalogTypeData?.dataRef?.current
    ])

    const orthoInsuranceItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (catalogInsuranceData?.dataRef?.current) {
            items = catalogInsuranceData.existDataList() ? catalogInsuranceData.getDataList().map(item => ({
                code: item.idDetail,
                name: item.value
            })) : []
        }
        return items
    }, [
        catalogInsuranceData?.dataRef?.current
    ])

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        sidebarAction
    ])


    const onCloseSidebar = () => {
        findData.setData(null)
        submitData.setData(null)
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

    useEffect(() => {
        onFillFields()
    }, [
        orthodonticTreatmentData,
        orthoAgeItems,
        orthoDurationItems,
        orthoTypeItems,
        orthoInsuranceItems,
        itemSelected
    ])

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
            onGetOrthodonticTreatmentById(),
            onGetCatalogOrthodonticAge(),
            onGetCatalogOrthodonticDuration(),
            onGetCatalogOrthodonticType(),
            onGetCatalogOrthodonticInsurance()
        ])
        loadingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetOrthodonticTreatmentById = async (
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
            const body: OrthodonticTreatmentDetailRequest = {
                idOrthodonticTreatment: itemSelected?.idOrthodonticsTreatment
            }
            const result = await AnalyticsController.getOrthodonticTreatmentById(body)
            consoleLog('onGetOrthodonticTreatmentById', result, body)
            findData.setData(result)
            findData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }
    }

    const onGetCatalogOrthodonticAge = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        catalogAgeData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogOrthodonticAge()
        consoleLog('onGetCatalogOrthodonticAge', result)
        catalogAgeData.setData(result)
        catalogAgeData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogOrthodonticDuration = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        catalogDurationData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogOrthodonticDuration()
        consoleLog('onGetCatalogOrthodonticDuration', result)
        catalogDurationData.setData(result)
        catalogDurationData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogOrthodonticType = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        catalogTypeData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogOrthodonticType()
        consoleLog('onGetCatalogOrthodonticType', result)
        catalogTypeData.setData(result)
        catalogTypeData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogOrthodonticInsurance = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        catalogInsuranceData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogOrthodonticInsurance()
        consoleLog('onGetCatalogOrthodonticInsurance', result)
        catalogInsuranceData.setData(result)
        catalogInsuranceData.onChangeLoading(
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
            indexAge,
            indexDuration,
            indexType,
            indexInsuranceType
        ] = getIndexField(auxFields, [
            FieldOrthodonticTreatment.age,
            FieldOrthodonticTreatment.duration,
            FieldOrthodonticTreatment.type,
            FieldOrthodonticTreatment.insuranceType
        ])
        auxFields[indexAge].extraData.data = orthoAgeItems
        auxFields[indexDuration].extraData.data = orthoDurationItems
        auxFields[indexType].extraData.data = orthoTypeItems
        auxFields[indexInsuranceType].extraData.data = orthoInsuranceItems
        if (
            fillForms.some(i => i === sidebarAction) &&
            orthodonticTreatmentData?.idOrthodonticTreatment
        ) {
            auxFields.forEach(field => {
                if (field?.active) {
                    field.value = field?.extraData?.data?.find?.(item => item?.code === orthodonticTreatmentData?.[field.field])
                    field.valid = !!field.value
                    field.dirty = !!field?.value
                }
            })
        }
        setFields(auxFields)
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async (data: FormResult) => {
        if (data?.valid) {
            setFields([...data.raw])
            const body = {
                idOrthodonticTreatment: orthodonticTreatmentData?.idOrthodonticTreatment,
                [FieldOrthodonticTreatment.age]: data.data[FieldOrthodonticTreatment.age]?.code,
                [FieldOrthodonticTreatment.duration]: data.data[FieldOrthodonticTreatment.duration]?.code,
                [FieldOrthodonticTreatment.type]: data.data[FieldOrthodonticTreatment.type]?.code,
                [FieldOrthodonticTreatment.insuranceType]: data.data[FieldOrthodonticTreatment.insuranceType]?.code,
            }
            submitData.onChangeLoading(true)
            const result = await AnalyticsController.updateOrthodonticTreatment(body);
            submitData.setData(result)
            consoleLog('handlerSubmit', result, body)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebar.onChangeDisplay(false)
                callBack?.(true)
            }
            submitData.onChangeLoading(false)
            showToast({
                id: toastId,
                title: sidebarActionRef?.current === DataTableActions.update ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status
            })

        }
    }

    const renderForm = useMemo(() => {
        let textSubmit = sidebarAction === DataTableActions.update ? submitButtonUpdate : submitButtonCreate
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
            />
        )
    }, [
        fieldsRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find
    ])

    return {
        sidebar,
        renderForm
    }
}

