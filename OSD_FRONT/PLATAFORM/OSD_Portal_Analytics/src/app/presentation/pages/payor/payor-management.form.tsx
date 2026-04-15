import _ from 'lodash'
import { Checkbox } from 'primereact/checkbox'
import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { AnalyticsController } from "services/analytics.controller"
import {
    onCancelGetAllPayorsName,
    onCancelUpdatePayor
} from "services/analytics.use-cases"
import { consoleLog } from "services/console-log.helper"
import {
    AlertAction,
    CreateUpdatePayorRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    IconFamily,
    IFormField,
    PaletteColors,
    PayorDetailData,
    PayorDetailRequest,
    PayorDetailResponse,
    PayorNameData,
    PayorNameResponse,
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
import { PayorField } from '.'
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook'
import { colors } from 'ui_components/resources.util'
import { IconComponent } from 'ui_components/icon.component'

const toastId = ToastActionId.goals

const usePayorManagementFormHook = (props: Record<string, any>) => {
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
        serverNameLabel,
        serverNamePlaceholder,
        serverNameHint,
        payorNameLabel,
        payorNamePlaceholder,
        payorNameHint,
        osdPayorLabel,
        osdPayorPlaceholder,
        osdPayorHint
    } = getLabelLanguage('analytics.payor.form')

    const findData = useLoadingData<PayorDetailResponse, PayorDetailData>({ dataKey: 'data' })
    const payorNameData = useLoadingData<PayorNameResponse, PayorNameData>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const itemSelected: PayorDetailData | null = useMemo(() => {
        return itemSelectedRef?.current?.idPayor ? { ...itemSelectedRef.current } : null
    }, [
        itemSelectedRef?.current
    ])

    const sidebarAction: DataTableActions | null = useMemo(() => {
        return sidebarActionRef?.current
    }, [
        sidebarActionRef?.current
    ])

    const [allowAll, setAllowAll] = useState(false);
    const allowAllRef = useRef(false)
    allowAllRef.current = allowAll

    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: PayorField.serverName,
            label: serverNameLabel,
            placeholder: serverNamePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: serverNameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: true,
            config: {
                input: {
                    maxLength: 100,
                    minLength: 2
                }
            }
        },
        {
            field: PayorField.payorName,
            label: payorNameLabel,
            placeholder: payorNamePlaceholder,
            type: TypeFormField.multiselect,
            value: [],
            hint: payorNameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                multiselect: {
                    dataKey: 'code',
                    enableFilter: true
                }
            },
            extraData: {
                data: [],
                defaultItem: null
            }
        },
        {
            field: PayorField.osdPayor,
            label: osdPayorLabel,
            placeholder: osdPayorPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: osdPayorHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 100,
                    minLength: 2
                }
            }
        }
    ])

    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        sidebarAction
    ])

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

    const alertForm = useAlertConfirmHook({
        onClose: onCloseAlert
    })

    const payorData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    const payorNameItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (payorNameData?.dataRef?.current) {
            items = payorNameData.existDataList() ? payorNameData.getDataList().map(item => ({
                code: item.idPayor,
                name: item.payorName
            })) : []
            if (!allowAllRef?.current) {
                items = items.filter(item => payorData?.idPayorGroup?.some?.(i => i === item.code))
            }
        }
        return items
    }, [
        payorNameData?.dataRef?.current,
        allowAllRef?.current,
        payorData
    ])

    useEffect(() => {
        onGetData()
        return () => {
            onCancelUpdatePayor()
            onCancelGetAllPayorsName()
        }
    }, [
        sidebarAction,
        itemSelected
    ])

    useEffect(() => {
        onFillFields()
    }, [
        payorData,
        payorNameItems
    ])

    const onCloseSidebar = () => {
        findData.setData(null)
        submitData.setData(null)
        onCancelUpdatePayor?.()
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
                sidebar.onChangeDisplay(true, {
                    title: 'Payor'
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

        const includeActions = [
            DataTableActions.update,
            DataTableActions.view
        ]
        if (
            includeActions.some(i => i === sidebarAction) &&
            itemSelected
        ) {
            loadingData.onChangeLoading(
                true,
                typeLoading,
                enableLoading
            )
            await Promise.all([
                onGetAllPayorsName(),
                onGetPayorById()
            ])
            loadingData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }

    }

    const onGetPayorById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!itemSelectedRef?.current) return;

        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: PayorDetailRequest = {
            idPayor: itemSelected?.idPayor
        }
        const result = await AnalyticsController.getPayorById(body)
        findData.setData(result)
        consoleLog('onGetPayorById', result, body)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllPayorsName = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        payorNameData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await AnalyticsController.getAllPayorsName()
        consoleLog('onGetAllPayorsName', result)
        payorNameData.setData(result)
        payorNameData.setData(result)
        payorNameData.onChangeLoading(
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
            indexPayorName
        ] = getIndexField(auxFields, [
            PayorField.payorName
        ])
        auxFields[indexPayorName].extraData.data = payorNameItems
        if (fillForms.some(i => i === sidebarAction) && payorData?.idPayor) {
            auxFields.forEach(field => {
                if (field?.active) {
                    switch (field.type) {
                        case TypeFormField.multiselect:
                            field.value = _.filter(field?.extraData?.data, (item) => _.includes(payorData?.[field.field], item.code));
                            field.valid = field?.value?.length > 0
                            field.dirty = field.valid
                            break;
                        case TypeFormField.input:
                            field.value = payorData?.[field.field]
                            field.valid = !!field.value
                            field.dirty = !!field?.value
                            break;
                        default: break;
                    }
                }
            })
        }
        setFields(auxFields)
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const onUpdatePayor = async (data: FormResult) => {
        submitData.onChangeLoading(
            true
        )
        setFields([...data.raw])
        const body: CreateUpdatePayorRequest = {
            idPayor: itemSelected?.idPayor,
            [PayorField.osdPayor]: data.data?.[PayorField.osdPayor],
            [PayorField.payorName]: data.data?.[PayorField.payorName]?.map(item => item?.code)
        };
        const result = await AnalyticsController.updatePayor(body)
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

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            
            if (_.isEqual(data.data[PayorField.payorName].map(p => p.code).sort(), payorData[PayorField.payorName].sort())) {
                onUpdatePayor(data)
            } else {
                const tint = colors.alert as PaletteColors
                alertForm.onChangeDisplay(true, {
                    title: titleUpdate,
                    message: 'Do you agree to update the record?',
                    subMessage: 'This action will change your payor group.',
                    color: tint,
                    icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
                    extraData: {
                        colorClassName: 'alert',
                        action: () => onUpdatePayor(data)
                    }
                })
            }
        }
    };

    const renderTopFieldComponent = (formField: IFormField) => {
        if (formField.field !== PayorField.payorName) return null
        return (
            <div className="flex" style={{ position: "absolute", top: 10, right: 10 }}>
                <Checkbox
                    inputId="allowInactive"
                    onChange={e => setAllowAll(e.checked)}
                    checked={allowAllRef?.current}
                    disabled={
                        submitData?.loadingsRef?.current?.find ||
                        findData?.loadingsRef?.current?.find
                    }
                />
                <p style={{ fontSize: 10 }} className="ml-2">Display All</p>
            </div>
        );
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
                renderTopFieldComponent={renderTopFieldComponent}
            />
        )
    }, [
        fieldsRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find,
        allowAllRef?.current
    ])

    return {
        sidebar,
        alertForm,
        renderForm
    }
}

export default usePayorManagementFormHook