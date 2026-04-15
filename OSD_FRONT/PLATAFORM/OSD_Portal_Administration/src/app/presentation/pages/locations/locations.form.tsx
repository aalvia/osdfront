import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { consoleLog } from "services/console-log.helper"
import { SecurityController } from "services/security.controller"
import {
    onCancelCreateLocation,
    onCancelGetAllClientsByUser,
    onCancelGetLocationById,
    onCancelUpdateLocation
} from "services/security.use-cases"
import {
    ClientData,
    ClientResponse,
    CreateUpdateLocationRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IFormField,
    LocationData,
    LocationDetailData,
    LocationDetailResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton
} from "shared-types"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { useLoadingData } from "ui_components/loading-data.hook"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { LocationField } from '.'
import { ClinicalAttributesButton } from "./clinical-attributes"

const toastId = ToastActionId.clients

export const useLocationsFormHook = (props: Record<string, any>) => {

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
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        clientLabel,
        clientPlaceholder,
        clientHint,
        practiceLabel,
        practicePlaceholder,
        practiceHint,
        locationLabel,
        locationPlaceholder,
        locationHint,
        preferredLabel,
        preferredPlaceholder,
        preferredHint,
        typeLabel,
        typePlaceholder,
        typeHint,
        groupLabel,
        groupPlaceholder,
        groupHint,
        statusPlaceholder,
        statusHint,
        corporatePlaceholder,
        corporateHint,
        cityLabel,
        cityPlaceholder,
        cityHint,
        addressLabel,
        addressPlaceholder,
        addressHint,
        stateLabel,
        statePlaceholder,
        stateHint,
        zipCodeLabel,
        zipCodePlaceholder,
        zipCodeHint
    } = getLabelLanguage('administration.locations.form')

    const findData = useLoadingData<LocationDetailResponse, LocationDetailData>({ dataKey: 'data' })
    const clientsData = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const itemSelected: LocationData = useMemo(() => {
        return itemSelectedRef?.current?.idLocation ? { ...itemSelectedRef.current } : null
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
            field: LocationField.client,
            label: clientLabel,
            placeholder: clientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: clientHint,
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
            field: LocationField.practice,
            label: practiceLabel,
            placeholder: practicePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: practiceHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: LocationField.location,
            label: locationLabel,
            placeholder: locationPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: locationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: LocationField.address,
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
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: LocationField.city,
            label: cityLabel,
            placeholder: cityPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: cityHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: LocationField.state,
            label: stateLabel,
            placeholder: statePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: stateHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: LocationField.zipCode,
            label: zipCodeLabel,
            placeholder: zipCodePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: zipCodeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: LocationField.preferred,
            label: preferredLabel,
            placeholder: preferredPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: preferredHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: LocationField.type,
            label: typeLabel,
            placeholder: typePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: typeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: LocationField.group,
            label: groupLabel,
            placeholder: groupPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: groupHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2
                }
            }
        },
        {
            field: LocationField.corporate,
            type: TypeFormField.checkBox,
            value: [],
            hint: corporateHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle
                },
            },
            extraData: {
                data: [
                    { name: corporatePlaceholder, code: LocationField.corporate }
                ]
            }
        },
        {
            field: LocationField.status,
            type: TypeFormField.checkBox,
            value: [],
            hint: statusHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle
                },
            },
            extraData: {
                data: [
                    { name: statusPlaceholder, code: LocationField.status }
                ]
            }
        },
    ])
    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    useEffect(() => {
        onChangeActionSidebar()
    }, [
        sidebarAction
    ])

    useEffect(() => {
        onGetData()
        return () => {
            onCancelGetLocationById()
            onCancelGetAllClientsByUser()
        }
    }, [
        itemSelected,
        sidebarAction
    ])

    const locationData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    const clientItems: ElementIteration[] = useMemo(() => {
        let items = null
        if (clientsData?.dataRef?.current) {
            items = clientsData.existDataList() ? clientsData.getDataList().map(item => ({
                code: item.idExternalEnterprise,
                name: item.name
            })) : []
        }
        return items
    }, [
        clientsData?.dataRef?.current
    ])

    useEffect(() => {
        onFillFields()
    }, [
        locationData,
        clientItems
    ])

    const onCloseSidebar = () => {
        findData.setData(null)
        submitData.setData(null)
        onCancelGetLocationById()
        onCancelUpdateLocation()
        onCancelCreateLocation()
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
            case DataTableActions.view:
                sidebar.onChangeDisplay(true)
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
        const callbacks = [
            onGetLocationById(),
            onGetAllClientsByUser()
        ]
        await Promise.all(callbacks)
        loadingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllClientsByUser = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        consoleLog('onGetAllClientsByUser', sidebarAction)
        const includeActions = [
            DataTableActions.update,
            DataTableActions.view,
            DataTableActions.create
        ]
        if (includeActions.some(i => i === sidebarAction)) {
            clientsData.onChangeLoading(
                true,
                typeLoading,
                enableLoading
            )
            const result = await SecurityController.getAllClientsByUser()
            consoleLog('onGetAllClientsByUser', result)
            clientsData.setData(result)
            clientsData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }
    }

    const onGetLocationById = async (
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
            const result = await SecurityController.getLocationById({
                idLocation: itemSelectedRef?.current?.idLocation
            })
            consoleLog('onGetLocationById', result)
            findData.setData(result)
            findData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }
    }

    const onFillFields = () => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        const fillForms = [
            DataTableActions.view,
            DataTableActions.update,
            DataTableActions.create,
        ]
        const auxFields = [...fieldsRef.current]
        const [
            indexClient,
            indexStatus
        ] = getIndexField(auxFields, [
            LocationField.client,
            LocationField.status
        ])
        auxFields[indexClient].disabled = sidebarAction === DataTableActions.update
        auxFields[indexClient].extraData.data = clientItems
        auxFields[indexStatus].active = sidebarAction === DataTableActions.update
        if (
            fillForms.some(i => i === sidebarAction) &&
            locationData?.idLocation
        ) {
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true
                    switch (field.type) {
                        case TypeFormField.dropdown:
                            field.value = field?.extraData?.data?.find?.(item => item?.code === locationData?.[field.field])
                            field.valid = !!field?.value
                            break;
                        case TypeFormField.checkBox:
                            field.value = locationData[field.field] ? field.extraData.data : []
                            field.valid = field.value?.length > 0
                            break;
                        default:
                            field.value = locationData[field.field]
                            field.valid = !!field?.value
                            break;
                    }
                }
            })
        }
        setFields(auxFields)
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId)
        if (data?.valid) {
            setFields([...data.raw])
            const body: CreateUpdateLocationRequest = {
                ...data.data,
                [LocationField.client]: data?.data?.[LocationField.client]?.code,
                [LocationField.status]: data?.data?.[LocationField.status]?.length > 0,
                [LocationField.corporate]: data?.data?.[LocationField.corporate]?.length > 0,
                idLocation: locationData?.idLocation
            }
            submitData.onChangeLoading(
                true
            )
            let result: GenericResponse = undefined
            switch (sidebarActionRef?.current) {
                case DataTableActions.create:
                    result = await SecurityController.createLocation(body)
                    break;
                case DataTableActions.update:
                    result = await SecurityController.updateLocation(body)
                    break;
                default:
                    break;
            }
            consoleLog('handlerSubmit', result, body)
            submitData.setData(result)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebar.onChangeDisplay(false)
                callBack?.()
            }
            submitData.onChangeLoading(
                false
            )
            showToast({
                id: toastId,
                title: sidebarActionRef?.current === DataTableActions.update ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status
            })
        }
    };

    const renderFooterForm = () => {
        return (
            <ClinicalAttributesButton
                itemSelected={itemSelected}
            />
        )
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
        const accessPaymentSetting = !!locationData?.idLocation && sidebarActionRef?.current === DataTableActions.update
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
                renderFooterForm={accessPaymentSetting ? renderFooterForm : null}
                disabled={sidebarAction === DataTableActions.view}
            />
        )
    }, [
        fieldsRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find,
        locationData
    ])

    return {
        sidebar,
        renderForm
    }
}