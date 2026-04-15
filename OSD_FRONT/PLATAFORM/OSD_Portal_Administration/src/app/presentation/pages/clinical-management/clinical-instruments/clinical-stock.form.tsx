import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DataTableActions, FieldValidationType, FormComponentPropsRef, FormResult, IFormField, InputNumberMode, ToastActionId, TypeFormField } from 'shared-types';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { ToastContext } from 'ui_components/toast.provider';
import { MedicalSupplierField, StockField } from '.';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { consoleLog } from 'services/console-log.helper';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { FormComponent } from 'ui_components/form.component';


const toastId = ToastActionId.clinicalInstruments

export const useClinicalStockFormHook = (props: Record<string, any>) => {
    const {
        stockSidebarAction,
        setStockSidebarAction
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
        acquisitionDateLabel,
        acquisitionDatePlaceholder,
        acquisitionDateHint,
        creationDateLabel,
        creationDatePlaceholder,
        creationDateHint,
        expirationDateLabel,
        expirationDatePlaceholder,
        expirationDateHint,
        quantityLabel,
        quantityPlaceholder,
        quantityHint,
        unitLabel,
        unitPlaceholder,
        unitHint,
        unitPriceLabel,
        unitPricePlaceholder,
        unitPriceHint,
        salePriceLabel,
        salePricePlaceholder,
        salePriceHint,
        lowStockAlertLabel,
        lowStockAlertPlaceholder,
        lowStockAlertHint,
        minimumOrderLabel,
        minimumOrderPlaceholder,
        minimumOrderHint,
    } = getLabelLanguage('administration.clinicalManagement.stock.form')

    const submitData = useLoadingData()

    const formRef = useRef<FormComponentPropsRef>(null)
    const [fields, setFields] = useState<IFormField[]>([
        {
            field: StockField.acquisitionDate,
            label: acquisitionDateLabel,
            placeholder: acquisitionDatePlaceholder,
            type: TypeFormField.calendar,
            value: null,
            hint: acquisitionDateHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true
        },
        {
            field: StockField.createDate,
            label: creationDateLabel,
            placeholder: creationDatePlaceholder,
            type: TypeFormField.calendar,
            value: null,
            hint: creationDateHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true
        },
        {
            field: StockField.expirationDate,
            label: expirationDateLabel,
            placeholder: expirationDatePlaceholder,
            type: TypeFormField.calendar,
            value: null,
            hint: expirationDateHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true
        },
        {
            field: StockField.quantity,
            label: quantityLabel,
            placeholder: quantityPlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: quantityHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6
                },
                input: {
                    isNumber: true,
                    min: 1
                }
            }
        },
        {
            field: StockField.unit,
            label: unitLabel,
            placeholder: unitPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: unitHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6
                },
            },
            extraData: {
                data: []
            }
        },
        {
            field: StockField.unitPrice,
            label: unitPriceLabel,
            placeholder: unitPricePlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: unitPriceHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    currency: 'USD',
                    mode: InputNumberMode.currency,
                    maxFractionDigits: 2,
                    minFractionDigits: 2,
                    locale: 'en-US',
                    min: 1
                }
            }
        },
        {
            field: StockField.salePrice,
            label: salePriceLabel,
            placeholder: salePricePlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: salePriceHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    isNumber: true,
                    currency: 'USD',
                    mode: InputNumberMode.currency,
                    maxFractionDigits: 2,
                    minFractionDigits: 2,
                    locale: 'en-US',
                    min: 1
                }
            }
        },
        {
            field: StockField.lowStockAlert,
            label: lowStockAlertLabel,
            placeholder: lowStockAlertPlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: lowStockAlertHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6
                },
                input: {
                    isNumber: true,
                    min: 1
                }
            }
        },
        {
            field: StockField.minimumOrder,
            label: minimumOrderLabel,
            placeholder: minimumOrderPlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: minimumOrderHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6
                },
                input: {
                    isNumber: true,
                    min: 1
                }
            }
        }
    ])

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        stockSidebarAction
    ])

    const onCloseSidebar = () => {
        submitData.setData(null)
        setStockSidebarAction(null)
        const auxFields = formRef?.current?.onResetForm?.()
        consoleLog('onCloseSidebar', auxFields)
        setFields(auxFields)
    }

    const stockSidebar = useSidebarContentHook({
        onClose: onCloseSidebar
    })

    const onChangeActionSidebar = () => {
        if (stockSidebarAction === DataTableActions.create) {
            stockSidebar.onChangeDisplay(true, {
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

    const renderStockForm = useMemo(() => {
        let textSubmit: string = null
        switch (stockSidebarAction) {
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
        stockSidebarAction,
        submitData?.loadingsRef?.current?.find
    ])

    return {
        stockSidebar,
        renderStockForm
    }
}