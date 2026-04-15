import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import { CatalogController } from "services/catalog.controller"
import {
    onCancelGetCatalogPaymentMethod,
    onCancelGetCatalogPaymentPeriod,
    onCancelGetCatalogPaymentType
} from "services/catalog.use-cases"
import { consoleLog } from "services/console-log.helper"
import { PaymentController } from "services/payment.controller"
import {
    onCancelGetPaymentLocationsById,
    onCancelGetPaymentSettingCustomerById,
    onCancelGetRatesForPayment
} from "services/payment.use-cases"
import {
    ButtonIconPosition,
    CatalogData,
    CatalogDataResponse,
    ClientDetailData,
    CreateUpdateSettingPaymentRequest,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    IFormField,
    LocationPaymentDetailData,
    LocationPaymentDetailResponse,
    PaletteColors,
    RateData,
    RateResponse,
    ResponseCodeDB,
    SettingPaymentDetailData,
    SettingPaymentDetailResponse,
    SettingPaymentRequest,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton
} from "shared-types"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { GridComponent } from "ui_components/grid.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { SideBarRateComponent } from "ui_components/sidebar-rate.component"
import { TextEllipsisComponent } from "ui_components/text-ellipsis.component"
import { ToastContext } from "ui_components/toast.provider"
import { ClientsStyles } from ".."

export enum PaymentField {
    billable = 'showSubsAlert',
    billableLocation = 'billableLocation',
    nonBillableLocation = 'nonBillableLocation',
    rate = 'idRate',
    period = 'payPeriod',
    type = 'payType',
    method = 'payMethod'
}

export enum FieldSet {
    fieldOne = 'fieldOne',
    fieldTwo = 'fieldTwo'
}

const toastId = ToastActionId.paymentSettings

export const usePaymentClientHook = (props: Record<string, any>) => {

    const {
        client
    } = { ...props }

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
        billableLocationLabel,
        billableLocationPlaceholder,
        billableLocationHint,
        nonBillableLocationLabel,
        nonBillableLocationPlaceholder,
        nonBillableLocationHint,
        rateLabel,
        ratePlaceholder,
        billablePlaceholder,
        billableHint,
        rateHint,
        periodLabel,
        periodPlaceholder,
        periodHint,
        typeLabel,
        typePlaceholder,
        typeHint,
        methodLabel,
        methodPlaceholder,
        methodHint
    } = getLabelLanguage('administration.clients.payment')

    const dataItems = {
        [PaymentField.billable]: [
            { name: billablePlaceholder, code: PaymentField.billable }
        ]
    }

    const loadingData = useLoadingData()
    const paymentPeriodData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const paymentTypeData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const paymentMethodData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const rateData = useLoadingData<RateResponse, RateData>({ dataKey: 'data' })
    const settingData = useLoadingData<SettingPaymentDetailResponse, SettingPaymentDetailData>({ dataKey: 'data' })
    const locationData = useLoadingData<LocationPaymentDetailResponse, LocationPaymentDetailData>({ dataKey: 'data' })
    const createUpdateData = useLoadingData()

    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: PaymentField.billableLocation,
            label: billableLocationLabel,
            placeholder: billableLocationPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: billableLocationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
            group: { code: FieldSet.fieldOne },
            size: 6
        },
        {
            field: PaymentField.nonBillableLocation,
            label: nonBillableLocationLabel,
            placeholder: nonBillableLocationPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: nonBillableLocationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
            group: { code: FieldSet.fieldOne },
            size: 6
        },
        {
            field: PaymentField.rate,
            label: rateLabel,
            placeholder: ratePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: rateHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                data: []
            },
            group: { code: FieldSet.fieldOne },
            config: {
                dropdown: {
                    enableFilter: true
                }
            }
        },
        {
            field: PaymentField.billable,
            type: TypeFormField.checkBox,
            value: [],
            hint: billableHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            group: { code: FieldSet.fieldOne },
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle
                },
            },
            extraData: {
                data: dataItems[PaymentField.billable]
            }
        },
        {
            field: PaymentField.period,
            label: periodLabel,
            placeholder: periodPlaceholder,
            type: TypeFormField.checkBox,
            value: null,
            hint: periodHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.button,
                    containerStyle: {
                        display: 'flex',
                        flexDirection: 'row',
                        flexWrap: 'wrap'
                    }
                }
            },
            extraData: {
                data: []
            },
            group: { code: FieldSet.fieldTwo }
        },
        {
            field: PaymentField.type,
            label: typeLabel,
            placeholder: typePlaceholder,
            type: TypeFormField.checkBox,
            value: null,
            hint: typeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.button,
                    containerStyle: {
                        display: 'flex',
                        flexDirection: 'row',
                        flexWrap: 'wrap'
                    }
                }
            },
            extraData: {
                data: []
            },
            group: { code: FieldSet.fieldTwo }
        },
        {
            field: PaymentField.method,
            label: methodLabel,
            placeholder: methodPlaceholder,
            type: TypeFormField.checkBox,
            value: null,
            hint: methodHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.button,
                    containerStyle: {
                        display: 'flex',
                        flexDirection: 'row',
                        flexWrap: 'wrap'
                    }
                }
            },
            extraData: {
                data: []
            },
            group: { code: FieldSet.fieldTwo }
        }
    ])
    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    const clientData: ClientDetailData = useMemo(() => client?.dataRef?.current?.data, [client?.dataRef?.current?.data])

    const onResetForm = () => {
        paymentPeriodData.setData(null)
        paymentTypeData.setData(null)
        paymentMethodData.setData(null)
        rateData.setData(null)
        settingData.setData(null)
        const auxFields = formRef?.current?.onResetForm?.()
        setFields(auxFields)
    }

    const sidebarPaymentClient = useSidebarContentHook({
        onClose: onResetForm
    })

    useEffect(() => {
        onGetData()
        return () => {
            onCancelGetCatalogPaymentPeriod()
            onCancelGetCatalogPaymentType()
            onCancelGetCatalogPaymentMethod()
            onCancelGetRatesForPayment()
            onCancelGetPaymentSettingCustomerById()
            onCancelGetPaymentLocationsById()
        }
    }, [
        clientData?.idExternalEnterprise,
        sidebarPaymentClient?.displayRef?.current
    ])

    const getValueFromName = (name: string = '') => {
        let data = {
            name: '',
            icon: {
                family: '',
                name: ''
            }
        }
        if (name?.trim?.()?.length > 0) {
            const value = name.split('/')
            const valueIcon = value[0].split('-')
            data = {
                name: value[1],
                icon: {
                    family: valueIcon[0],
                    name: valueIcon[1]
                }
            }
        }
        return data
    }

    const paymentPeriodItems: ElementIteration[] = useMemo(() => {
        return paymentPeriodData.existDataList() ? paymentPeriodData.getDataList().map(item => {
            const { name, icon } = getValueFromName(item?.code)
            return {
                code: item.idDetail,
                name,
                extraData: {
                    icon
                }
            }
        }) : []
    }, [
        paymentPeriodData?.dataRef?.current?.data
    ])

    const paymentTypeItems: ElementIteration[] = useMemo(() => {
        return paymentTypeData.existDataList() ? paymentTypeData.getDataList().map(item => {
            const { name, icon } = getValueFromName(item?.code)
            return {
                code: item.idDetail,
                name,
                extraData: {
                    icon
                }
            }
        }) : []
    }, [
        paymentTypeData?.dataRef?.current?.data
    ])

    const paymentMethodItems: ElementIteration[] = useMemo(() => {
        return paymentMethodData.existDataList() ? paymentMethodData.getDataList().map(item => {
            const { name, icon } = getValueFromName(item?.code)
            return {
                code: item.idDetail,
                name,
                extraData: {
                    icon
                }
            }
        }) : []
    }, [
        paymentMethodData?.dataRef?.current?.data
    ])

    const rateItems: ElementIteration[] = useMemo(() => {
        return rateData.existDataList() ? rateData.getDataList().map(item => {
            return {
                code: item.idRate,
                name: item.name
            }
        }) : []
    }, [
        rateData?.dataRef?.current?.data
    ])

    useEffect(() => {
        onFillFields()
    }, [
        paymentPeriodItems,
        paymentTypeItems,
        paymentMethodItems,
        rateItems,
        settingData?.dataRef?.current?.data,
        clientData?.idExternalEnterprise,
        sidebarPaymentClient?.displayRef?.current
    ])

    const existDetail = useMemo(() => !!settingData?.dataRef?.current?.data?.idSettingCustomer, [settingData?.dataRef?.current?.data])

    const onFillFields = () => {
        if (!clientData?.idExternalEnterprise) return null
        if (!sidebarPaymentClient?.displayRef?.current) return null
        const auxFields = [...fieldsRef.current]
        const items = {
            [PaymentField.rate]: rateItems,
            [PaymentField.period]: paymentPeriodItems,
            [PaymentField.type]: paymentTypeItems,
            [PaymentField.method]: paymentMethodItems,
            [PaymentField.billable]: dataItems[PaymentField.billable],
        }
        auxFields.forEach((field) => {
            if (field.active) {
                field.dirty = existDetail
                field.extraData.data = items[field.field]
                switch (field.type) {
                    case TypeFormField.dropdown:
                        field.value = field?.extraData?.data?.find?.(item => item?.code === settingData?.dataRef?.current?.data?.[field.field])
                        field.valid = !!field.value?.code
                        break;
                    case TypeFormField.checkBox:
                        if (field.field === PaymentField.billable) {
                            field.value = settingData?.dataRef?.current?.data?.[field.field] ? field.extraData.data : []
                        } else {
                            field.value = field?.extraData?.data?.filter?.(item => item?.code === settingData?.dataRef?.current?.data?.[field.field])
                        }
                        field.valid = field.value?.length > 0
                        break;
                    default:
                        field.value = settingData?.dataRef?.current?.data[field.field]
                        break;
                }
            }
        })
        setFields(auxFields)
    }

    const alertPaymentClient = useAlertConfirmHook({
        onClose: () => { }
    })

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const onGetData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!clientData?.idExternalEnterprise) return null
        if (!sidebarPaymentClient?.displayRef?.current) return null
        loadingData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        await Promise.all([
            onGetCatalogPaymentPeriod(),
            onGetCatalogPaymentType(),
            onGetCatalogPaymentMethod(),
            onGetRatesForPayment(),
            onGetCatalogPaymentType(),
            onGetPaymentSettingCustomerById(),
            onGetPaymentLocationsById()
        ])
        loadingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogPaymentPeriod = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        paymentPeriodData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogPaymentPeriod()
        consoleLog('onGetCatalogPaymentPeriod', result)
        paymentPeriodData.setData(result)
        paymentPeriodData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogPaymentType = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        paymentTypeData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogPaymentType()
        consoleLog('onGetCatalogPaymentType', result)
        paymentTypeData.setData(result)
        paymentTypeData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogPaymentMethod = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        paymentMethodData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogPaymentMethod()
        consoleLog('onGetCatalogPaymentMethod', result)
        paymentMethodData.setData(result)
        paymentMethodData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetRatesForPayment = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        rateData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PaymentController.getRatesForPayment({
            idExternalEnterprise: clientData?.idExternalEnterprise
        })
        consoleLog('onGetRatesForPayment', result)
        rateData.setData(result)
        rateData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetPaymentSettingCustomerById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        settingData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: SettingPaymentRequest = {
            idExternalEnterprise: clientData?.idExternalEnterprise
        }
        const result = await PaymentController.getPaymentSettingCustomerById(body)
        consoleLog('onGetPaymentSettingCustomerById', result, body)
        settingData.setData(result)
        settingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetPaymentLocationsById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        locationData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PaymentController.getPaymentLocationsById({
            idExternalEnterprise: clientData?.idExternalEnterprise
        })
        consoleLog('onGetPaymentLocationsById', result)
        locationData.setData(result)
        locationData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            setFields([...data.raw])
            const body: CreateUpdateSettingPaymentRequest = {
                ...data.data,
                idSettingCustomer: settingData?.dataRef?.current?.data?.idSettingCustomer,
                idExternalEnterprise: clientData?.idExternalEnterprise,
                [PaymentField.rate]: data.data[PaymentField.rate]?.code,
                [PaymentField.period]: data.data[PaymentField.period]?.[0]?.code,
                [PaymentField.type]: data.data[PaymentField.type]?.[0]?.code,
                [PaymentField.method]: data.data[PaymentField.method]?.[0]?.code,
                [PaymentField.billable]: data.data?.[PaymentField.billable]?.length > 0
            }
            createUpdateData.onChangeLoading(
                true
            )
            let result = null
            if (existDetail) {
                result = await PaymentController.updatePaymentSettingCustomer(body)
            } else {
                result = await PaymentController.insertPaymentSettingCustomer(body)
            }
            consoleLog('handlerSubmit', result, body)
            createUpdateData.setData(result)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebarPaymentClient.onChangeDisplay(false)
            }
            createUpdateData.onChangeLoading(
                false
            )
            showToast({
                id: toastId,
                title: existDetail ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    const onDisplayOtherForm = () => {
        const tint = colors.warning as PaletteColors
        alertPaymentClient.onChangeDisplay(true, {
            message: <SideBarRateComponent callback={onGetRatesForPayment} />,
            color: tint,
            extraData: {
                colorClassName: 'secondary',
                enableClose: true,
                maximizable: true,
                className: 'custom-dialog-maximized',
                headerStyle: {
                    textAlign: 'left'
                },

                renderAction: () => null
            }
        })
    }

    const renderRightFieldComponent = useCallback((formField: IFormField) => {
        if (formField.field !== PaymentField.rate) return null
        return (
            <ButtonComponent
                rounded={false}
                onPressButton={onDisplayOtherForm}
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
                    loadingData?.loadingsRef?.current?.find ||
                    createUpdateData?.loadingsRef?.current?.find
                }
            />
        )
    }, [
        loadingData?.loadingsRef?.current?.find,
        createUpdateData?.loadingsRef?.current?.find,
    ])

    const renderHeaderForm = (formField: IFormField) => {
        if (formField.field !== PaymentField.rate) return null
        const data: ElementIteration[] = [
            {
                code: PaymentField.billableLocation,
                name: billableLocationLabel,
                extraData: {
                    value: `${locationData?.dataRef?.current?.data?.billableLocation ?? 0}`
                }
            },
            {
                code: PaymentField.nonBillableLocation,
                name: nonBillableLocationLabel,
                extraData: {
                    value: `${locationData?.dataRef?.current?.data?.nonBillableLocation ?? 0}`
                }
            }
        ]
        return (
            <GridComponent
                items={data}
                renderItem={(item) => (
                    <div style={{
                        flex: 1,
                        margin: 5,
                        textAlign: 'center'
                    }}>
                        <TextEllipsisComponent
                            text={item.name}
                            numberLines={1}
                        />
                        <span className={ClientsStyles.locationCount}>{item.extraData.value}</span>
                    </div>
                )}
                container={{
                    flexWrap: 'nowrap',
                }}
                content={{
                    padding: 0
                }}
            />
        )
    }

    const renderPaymentForm = useMemo(() => {
        return (
            <FormComponent
                ref={formRef}
                fields={fieldsRef.current}
                containerStyle={{
                    padding: '2%'
                }}
                handlerSubmitText={existDetail ? submitButtonUpdate : submitButtonCreate}
                handlerSubmitContainer={{
                    paddingBottom: 15,
                    paddingTop: 10,
                    paddingLeft: 30,
                    paddingRight: 30
                }}
                onChangeField={onChangeField}
                handlerSubmit={handlerSubmit}
                fieldsetStyles={{
                    margin: 0,
                    marginBottom: 15,
                    borderRadius: 7.5,
                    paddingTop: 0,
                    paddingBottom: 0
                }}
                classNameFieldSet='shadowContent'
                loadingView={loadingData?.loadingsRef?.current?.find}
                renderRightFieldComponent={renderRightFieldComponent}
                loading={createUpdateData?.loadingsRef?.current?.find}
                renderTopFieldComponent={renderHeaderForm}
                disabled={
                    loadingData?.loadingsRef?.current?.find ||
                    createUpdateData?.loadingsRef?.current?.find
                }
            />
        )
    }, [
        fieldsRef?.current,
        loadingData?.loadingsRef?.current?.find,
        createUpdateData?.loadingsRef?.current?.find,
        existDetail
    ])

    return {
        renderPaymentForm,
        sidebarPaymentClient,
        alertPaymentClient
    }
}