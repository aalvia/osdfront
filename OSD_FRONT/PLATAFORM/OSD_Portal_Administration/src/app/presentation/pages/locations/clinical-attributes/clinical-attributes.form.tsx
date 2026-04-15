import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ClinicalController } from 'services/clinical.controller';
import { onCancelGetClinicalAttributesByLocationId } from 'services/clinical.use-cases';
import { consoleLog } from 'services/console-log.helper';
import { CreateUpdateAttributeRequest, DataTableActions, FieldValidationType, FormComponentPropsRef, FormResult, GenericResponse, GetAttributeRequest, IFormField, ResponseCodeDB, ToastActionId, TypeFormField, TypeLoading } from 'shared-types';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { ToastContext } from 'ui_components/toast.provider';
import { ClinicalAttributes } from '.';


const toastId = ToastActionId.clinicalInstruments

export const useClinicalAttributesFormHook = (props: Record<string, any>) => {
    const {
        sidebarAction,
        locationSelected,
        setSidebarAction
    } = {...props}

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        capacityLabel,
        capacityPlaceholder,
        capacityHint,
        professionalsQuantityLabel,
        professionalsQuantityPlaceholder,
        professionalsQuantityHint,
        officesQuantityLabel,
        officesQuantityPlaceholder,
        officesQuantityHint,
        dentistPerOfficeLabel,
        dentistPerOfficePlaceholder,
        dentistPerOfficeHint,
        patientsPerOfficeLabel,
        patientsPerOfficePlaceholder,
        patientsPerOfficeHint,
        equipmentPerOfficeLabel,
        equipmentPerOfficePlaceholder,
        equipmentPerOfficeHint,
    } = getLabelLanguage('administration.clinicalManagement.clinicalAttributes.form')

    const submitData = useLoadingData()

    const formRef = useRef<FormComponentPropsRef>(null)
    const [fields, setFields] = useState<IFormField[]>([
        {
            field:ClinicalAttributes.capacity,
            label: capacityLabel,
            placeholder: capacityPlaceholder,
            type: TypeFormField.input,
            value: 0,
            hint: capacityHint,
            validationType: FieldValidationType.none,
            dirty: true,
            valid: true,
            required: false,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    min: 0
                }
            }
        },
        {
            field:ClinicalAttributes.professionalsQuantity,
            label: professionalsQuantityLabel,
            placeholder: professionalsQuantityPlaceholder,
            type: TypeFormField.input,
            value: 0,
            hint: professionalsQuantityHint,
            validationType: FieldValidationType.none,
            dirty: true,
            valid: true,
            required: false,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    min: 0
                }
            }
        },
        {
            field:ClinicalAttributes.officesQuantity,
            label: officesQuantityLabel,
            placeholder: officesQuantityPlaceholder,
            type: TypeFormField.input,
            value: 0,
            hint: officesQuantityHint,
            validationType: FieldValidationType.none,
            dirty: true,
            valid: true,
            required: false,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    min: 0
                }
            }
        },
        {
            field:ClinicalAttributes.dentistPerOffice,
            label: dentistPerOfficeLabel,
            placeholder: dentistPerOfficePlaceholder,
            type: TypeFormField.input,
            value: 0,
            hint: dentistPerOfficeHint,
            validationType: FieldValidationType.none,
            dirty: true,
            valid: true,
            required: false,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    min: 0
                }
            }
        },
        {
            field:ClinicalAttributes.patientsPerOffice,
            label: patientsPerOfficeLabel,
            placeholder: patientsPerOfficePlaceholder,
            type: TypeFormField.input,
            value: 0,
            hint: patientsPerOfficeHint,
            validationType: FieldValidationType.none,
            dirty: true,
            valid: true,
            required: false,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    min: 0
                }
            }
        },
        {
            field:ClinicalAttributes.equipmentPerOffice,
            label: equipmentPerOfficeLabel,
            placeholder: equipmentPerOfficePlaceholder,
            type: TypeFormField.input,
            value: 0,
            hint: equipmentPerOfficeHint,
            validationType: FieldValidationType.none,
            dirty: true,
            valid: true,
            required: false,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    min: 0
                }
            }
        }
    ])
    const findData = useLoadingData<any, any>({ dataKey: 'data' })
    const attributeData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    useEffect(() => {
        onGetAttributesByLocation()

        return () => {
            onCancelGetClinicalAttributesByLocationId()
        }
    }, [])

    useEffect(() => {
        onChangeActionSidebar()
    }, [sidebarAction])

    useEffect(() => {
        onFillFields()
    }, [attributeData, sidebarAction])

    const onCloseSidebar = () => {
        submitData.setData(null)
        setSidebarAction(null)
    }

    const sidebar = useSidebarContentHook({
        onClose: onCloseSidebar
    })

    const onFillFields = () => {
        const auxFields = [...fields];
        auxFields.forEach(field => {
            if (field?.active) {
                if (field.type === TypeFormField.input) {
                    field.value = attributeData?.[field.field] ?? 0
                }
                field.valid = !!field.value
                field.dirty = !!field?.value
            }
        })
        setFields(auxFields)
    }

    const onGetAttributesByLocation = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: GetAttributeRequest = {
            idLocation: locationSelected?.idLocation
        }
        const result = await ClinicalController.getClinicalAttributeByLocationId(body)
        consoleLog('onGetAttributesByLocation', result, body)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
        
    }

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
            const body: CreateUpdateAttributeRequest = {
                ...data.data,
                idLocation: locationSelected?.idLocation
            }
            let result: GenericResponse = undefined
            result = await ClinicalController.insertAndUpdateClinicalAttributes(body);
            consoleLog('handlerSubmit', result, body)
            submitData.setData(result)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebar.onChangeDisplay(false)
                onGetAttributesByLocation()
            }
            submitData.onChangeLoading(
                false
            )
            showToast({
                id: toastId,
                title: "Clinical Attributes",
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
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
        return (
            <FormComponent
                ref={formRef}
                fields={fields}
                handlerSubmitText={textSubmit}
                containerStyle={{ padding: '10%' }}
                handlerSubmit={(data) => handlerSubmit(data)}
                onChangeField={onChangeField}
                loading={submitData?.loadingsRef?.current?.find}
                loadingView={findData?.loadingsRef?.current?.find}
            />
        )
    }, [
        fields,
        sidebarAction,
        submitData?.loadingsRef?.current?.find
    ])

    return {
        attributesSidebar: sidebar,
        renderAttributesForm: renderForm
    }
}