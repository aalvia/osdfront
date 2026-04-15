import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AnalyticsController } from 'services/analytics.controller';
import { onCancelDeleteOsCodeCategory, onCancelUpdateOsCodeCategory } from 'services/analytics.use-cases';
import { consoleLog } from 'services/console-log.helper';
import { AlertAction, DataTableActions, DeleteOsCodeCategoryRequest, ElementIteration, FieldValidationType, FormComponentPropsRef, IconFamily, IFormField, KpiListData, PaletteColors, ResponseCodeDB, ToastActionId, TypeFormField, TypeLoading, UpdateOsCodeCategoryRequest } from 'shared-types';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { colors } from 'ui_components/resources.util';
import { ToastContext } from 'ui_components/toast.provider';
import { TooltipComponent } from 'ui_components/tooltip.component';
import { OsCodeContext, OsCodeField, OsCodeFilter } from '.';

interface OsCodeFormProps {
    data: KpiListData;
    callBack?: (enableLoading?: boolean, typeLoading?: TypeLoading) => void;
    setActiveIndex: React.Dispatch<any>;
}


const toastId = ToastActionId.osCode

export const OsCodeForm = ({ data, callBack, setActiveIndex }: OsCodeFormProps) => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)
    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        title,
        codeLabel,
        codePlaceholder,
        codeHint,
        typeLabel,
        typePlaceholder,
        typeHint,
        clientLabel,
        clientPlaceholder,
        clientHint,
        kpiLabel,
        kpiPlaceholder,
        kpiHint
    } = getLabelLanguage('analytics.osCode.form')
    const formRef = useRef<FormComponentPropsRef>(null)

    const { catalogs, catalogItems, apiCodesCatalog, filtersRef } = useContext(OsCodeContext)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: OsCodeField.codes,
            label: codeLabel,
            placeholder: codePlaceholder,
            type: TypeFormField.multiselect,
            value: [],
            hint: codeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: true,
            config: {
                multiselect: {
                    enableFilter: true,
                    display: "chip",
                    maxSelectedLabels: 10
                }
            },
            extraData: {
                data: []
            },
            size: 12
        },
        {
            field: OsCodeField.type,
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
            disabled: true,
            config: {
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                data: []
            },
            size: 6
        },
        {
            field: OsCodeField.client,
            label: clientLabel,
            placeholder: clientPlaceholder,
            type: TypeFormField.input,
            value: data?.clientName,
            hint: clientHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: data?.kpis?.toLowerCase() === 'custom',
            disabled: true,
            size: 3
        },
        {
            field: OsCodeField.kpi,
            label: kpiLabel,
            placeholder: kpiPlaceholder,
            type: TypeFormField.input,
            value: data?.kpis,
            hint: kpiHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            disabled: true,
            size: 3
        }
    ])
    const [formChanged, setFormChanged] = useState(false)
    const [action, setAction] = useState<DataTableActions>(null)
    const submitData = useLoadingData()

    const apiCodeItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (apiCodesCatalog?.dataRef?.current) {
            items = apiCodesCatalog.existDataList() ? apiCodesCatalog.getDataList().map(item => ({
                code: item.idAdaStandard,
                name: item.code
            })) : []
        }
        return items
    }, [apiCodesCatalog?.dataRef?.current])

    useEffect(() => {
        return () => {
            onCancelUpdateOsCodeCategory?.()
            onCancelDeleteOsCodeCategory?.()
        }
    }, [])

    useEffect(() => {
        onFillDropdowns()
    }, [apiCodeItems, catalogItems])

    useEffect(() => {
        onFillFields()
    }, [data, catalogItems, apiCodeItems])

    useEffect(() => {
        if (action === DataTableActions.update) {
            setDisabledValueFields(false)
        } else if (action === DataTableActions.delete || action === DataTableActions.cancel) {
            onFillFields()
            setDisabledValueFields(true)
        }
    }, [action])

    useEffect(() => {
        // Verify if the form has been changed
        const typeSelected = fields[getIndexField(fields, OsCodeField.type)]?.value;
        const codesSelected = fields[getIndexField(fields, OsCodeField.codes)]?.value;
        if (
            typeSelected?.code !== data?.idType ||
            !codesSelected?.every?.(item => data?.codes.includes(item.name)) || 
            codesSelected?.length <  data?.codes?.length
        ) {
            setFormChanged(true)
        } else {
            setFormChanged(false)
        }
    }, [
        fields[getIndexField(fields, OsCodeField.type)]?.value,
        fields[getIndexField(fields, OsCodeField.codes)]?.value
    ])

    const setDisabledValueFields = (value: boolean) => {
        const newFields: IFormField[] = fields.map((item: IFormField) => {
            if (item.field !== OsCodeField.client && item.field !== OsCodeField.kpi) {
                return {
                    ...item,
                    disabled: value
                }
            }
            return {
                ...item
            }
        });
        setFields(newFields);
    }

    const onFillDropdowns = () => {
        const auxFields = [...fields]
        const [indexCodes, indexType] = getIndexField(auxFields, [OsCodeField.codes, OsCodeField.type])
        auxFields[indexCodes].extraData.data = apiCodeItems
        auxFields[indexType].extraData.data = catalogItems?.osCodesTypes
        setFields(auxFields)
    }

    const onFillFields = () => {
        const auxFields = [...fields]
        auxFields.forEach(field => {
            if (field?.active) {
                if (field.type === TypeFormField.dropdown) {
                    field.value = field?.extraData?.data?.find?.(item => item?.code === data?.[field.field])
                } else if (field.type === TypeFormField.multiselect) {
                    field.value = field?.extraData?.data?.filter?.(item => data?.codes.includes(item.name))
                }
                field.valid = !!field.value
                field.dirty = !!field?.value
            }
        })
        setFields(auxFields)
    }

    const onClose = (action: AlertAction, data: any) => {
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
        onClose: onClose
    })

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const renderRightFieldComponent = (formField: IFormField)=>  {
        if (formField.field === OsCodeField.type) {
            let url = null
            if (catalogItems?.adaPdfUrl.length > 0) {
                url = catalogItems?.adaPdfUrl[0]?.name
            }
            return (
                <div className="flex align-items-center">
                    <div className="ml-2 flex justify-content-center align-items-center">
                        <TooltipComponent                   
                            content="ADA Codes">
                            <a href={url} target="_blank">
                                <IconComponent family={IconFamily.bootstrap} name='BsFillFileEarmarkPdfFill' size={25} container={{ padding: 0 }} color={colors.warning} />
                            </a>
                        </TooltipComponent>
                    </div>
                </div>
            )
        } else if (formField.field === OsCodeField.codes) {
            return (
                <Actions
                    action={action} 
                    onPressAction={onPressAction}
                    data={data}
                    loading={submitData?.loadingsRef?.current?.find}
                    disabledSave={!formChanged} />
            )
        } else {
            return null
        }
    }

    const onDeleteCategory = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        submitData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: DeleteOsCodeCategoryRequest = {
            idKpi: data?.idKpi,
            kpis: data?.kpis
        }
        const result = await AnalyticsController.deleteOsCodeCategory(body)
        consoleLog('onDeleteCategory', result, body)
        submitData.onChangeLoading(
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
        if (result?.status === ResponseCodeDB.success) {
            setActiveIndex(null)
            callBack?.(true)
        }
    }

    const onUpdateCategory = async () => {
        hideToast(toastId)
        const dataForm = formRef?.current?.onPressSubmit?.()
        if (dataForm?.valid) {
            submitData.onChangeLoading(true)
            const type = dataForm?.data?.[OsCodeField.type]
            const codes = dataForm?.data?.[OsCodeField.codes]
            const body: UpdateOsCodeCategoryRequest = {
                idKpi: data?.idKpi,
                idType: type?.code,
                category: data?.category,
                kpis: data?.kpis,
                codes: codes.map(item => item.code),
                idExternalEnterprise: filtersRef?.current?.[getIndexField(filtersRef.current, OsCodeFilter.client)].value?.code,
            }       
            const result = await AnalyticsController.updateOsCodeCategory(body)
            consoleLog('onUpdateOsCodeCategory', result, body)
            showToast({
                id: toastId,
                title: title,
                subtitle: result?.message,
                resultCode: result?.status
            })
            submitData.onChangeLoading(false)
            if (result?.status === ResponseCodeDB.success) {
                setActiveIndex(null)
                callBack?.(true)
                setDisabledValueFields(true)
                setAction(DataTableActions.save)
            }
        }
    }

    const onPressAction = (action: DataTableActions) => {
        if (action !== DataTableActions.save) {
            setAction(action)
        }
        if (action === DataTableActions.save) {
           onUpdateCategory()
        } else if (action === DataTableActions.delete) {
            const tint = colors.warning as PaletteColors
            alert.onChangeDisplay(true, {
                title,
                message: 'Do you agree to delete the record?',
                subMessage: 'This action cannot be reversed',
                color: tint,
                icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
                extraData: {
                    colorClassName: 'warning',
                    action: onDeleteCategory
                }
            })
        }
    }

    return (
        <div className="grid p-3">
            <div className="w-full">
                <FormComponent
                    ref={formRef}
                    fields={fields}
                    containerStyle={{ padding: '0px' }}                    
                    renderBottomSubmitForm={() => <></>}
                    onChangeField={onChangeField}
                    loading={submitData?.loadingsRef?.current?.find}
                    loadingView={catalogs?.loadingsRef?.current?.find || apiCodesCatalog?.loadingsRef?.current?.find || submitData?.loadingsRef?.current?.find}
                    renderRightFieldComponent={renderRightFieldComponent}
                />
            </div>
            { alert.renderAlert }
        </div>
    );
}

interface ActionsProps {
    onPressAction: (action: DataTableActions) => void;
    action: DataTableActions;
    data: KpiListData;
    loading: boolean;
    disabledSave: boolean;
}

const Actions = ({ action, data, loading, disabledSave, onPressAction }: ActionsProps) => {

     return (
        <div className="flex align-items-center">
            {
                action === DataTableActions.update &&
                <TooltipComponent                   
                    content="Save">
                    <ButtonComponent disable={loading || disabledSave} isText rounded={false} outlined={false} icon="pi pi-save" className="btn-secondary btn-icon btn-icon-18" onPressButton={() => onPressAction(DataTableActions.save)} />                    
                </TooltipComponent>
            }
            {
                action !== DataTableActions.update &&
                <TooltipComponent                   
                    content="Edit">
                    <ButtonComponent disable={loading} isText rounded={false} outlined={false} icon="pi pi-pencil" className="btn-secondary btn-icon btn-icon-18" onPressButton={() => onPressAction(DataTableActions.update)} />                    
                </TooltipComponent>
            }
            {
                action === DataTableActions.update &&
                <TooltipComponent                   
                    content="Cancel">
                    <ButtonComponent disable={loading} isText rounded={false} outlined={false} icon="pi pi-times" className="btn-warning btn-icon btn-icon-18" onPressButton={() => onPressAction(DataTableActions.cancel)} />
                </TooltipComponent>
            }
            {
                data?.kpis?.toLowerCase() === 'custom' &&
                <TooltipComponent                   
                    content="Delete">
                    <ButtonComponent disable={loading} isText rounded={false} outlined={false} icon="pi pi-trash" className="btn-warning btn-icon btn-icon-18" onPressButton={() => onPressAction(DataTableActions.delete)} />
                </TooltipComponent>
            }
        </div>
    );
}