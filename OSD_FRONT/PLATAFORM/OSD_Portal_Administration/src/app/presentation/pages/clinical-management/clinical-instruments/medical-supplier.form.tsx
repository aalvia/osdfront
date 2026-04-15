import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DataTableActions, FieldValidationType, FormComponentPropsRef, FormResult, IFormField, ToastActionId, TypeFormField } from 'shared-types';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { ToastContext } from 'ui_components/toast.provider';
import { MedicalSupplierField } from '.';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { consoleLog } from 'services/console-log.helper';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { FormComponent } from 'ui_components/form.component';


const toastId = ToastActionId.clinicalInstruments

export const useMedicalSupplierFormHook = (props: Record<string, any>) => {
    const {
        supplierSidebarAction,
        setSupplierSidebarAction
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
        submitButtonCreate,
        submitButtonUpdate,
        saleLabel,
        salePlaceholder,
        saleHint,
        tradeLabel,
        tradePlaceholder,
        tradeHint,
        phoneLabel,
        phonePlaceholder,
        phoneHint,
        emailLabel,
        emailPlaceholder,
        emailHint,
        addressLabel,
        addressPlaceholder,
        addressHint,
    } = getLabelLanguage('administration.clinicalManagement.medicalSupplier.form')

    const submitData = useLoadingData()

    const formRef = useRef<FormComponentPropsRef>(null)
    const [fields, setFields] = useState<IFormField[]>([
        {
            field: MedicalSupplierField.sale,
            label: saleLabel,
            placeholder: salePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: saleHint,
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
            field: MedicalSupplierField.trade,
            label: tradeLabel,
            placeholder: tradePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: tradeHint,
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
            field: MedicalSupplierField.phone,
            label: phoneLabel,
            placeholder: phonePlaceholder,
            type: TypeFormField.inputPhone,
            value: '',
            hint: phoneHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
        },
        {
            field: MedicalSupplierField.email,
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
            field: MedicalSupplierField.address,
            label: addressLabel,
            placeholder: addressPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: addressHint,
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
        }
    ])

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        supplierSidebarAction
    ])

    const onCloseSidebar = () => {
        submitData.setData(null)
        setSupplierSidebarAction(null)
        const auxFields = formRef?.current?.onResetForm?.()
        consoleLog('onCloseSidebar', auxFields)
        setFields(auxFields)
    }

    const supplierSidebar = useSidebarContentHook({
        onClose: onCloseSidebar
    })

    const onChangeActionSidebar = () => {
        if (supplierSidebarAction === DataTableActions.create) {
            supplierSidebar.onChangeDisplay(true, {
                title: titleCreate
            })
        }
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        console.log({data})
    }

    const renderSupplierForm = useMemo(() => {
        let textSubmit: string = null
        switch (supplierSidebarAction) {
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
                containerStyle={{ padding: '5%' }}
                handlerSubmit={(data) => handlerSubmit(data)}
                onChangeField={onChangeField}
                loading={submitData?.loadingsRef?.current?.find}
            />
        )
    }, [
        fields,
        supplierSidebarAction,
        submitData?.loadingsRef?.current?.find
    ])

    return {
        supplierSidebar,
        renderSupplierForm
    }
}