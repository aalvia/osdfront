import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { AnalyticsController } from "services/analytics.controller"
import {
    onCancelCreateGoal,
    onCancelGetGoalById,
    onCancelUpdateGoal
} from "services/analytics.use-cases"
import { ConnectionController } from "services/connection.controller"
import { onCancelGetAllLocationsByClient } from "services/connection.use-cases"
import { consoleLog } from "services/console-log.helper"
import { ProviderController } from "services/provider.controller"
import { onCancelGetGroupsByClient } from "services/provider.use-cases"
import { SecurityController } from "services/security.controller"
import { onCancelGetAllActiveClients } from "services/security.use-cases"
import {
    CatalogData,
    CatalogDataRequest,
    CatalogDataResponse,
    CatalogKey,
    ClientData,
    ClientResponse,
    CreateUpdateGoalRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    GoalData,
    GoalDetailData,
    GoalDetailRequest,
    GoalDetailResponse,
    GroupsClientManagementData,
    GroupsClientManagementRequest,
    GroupsClientManagementResponse,
    IFormField,
    InputNumberMode,
    LocationByClientData,
    LocationByClientRequest,
    LocationByClientResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    UserProfileType
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { stringToDate } from "ui_components/date-format.helper"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { useLoadingData } from "ui_components/loading-data.hook"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { GoalField } from '.'
import { CatalogController } from "services/catalog.controller"
import { onCancelGetCatalogData, onCancelGetCatalogGoalFrequency } from "services/catalog.use-cases"

const toastId = ToastActionId.goals

export const useGoalManagementFormHook = (props: Record<string, any>) => {

    const {
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack
    } = {...props}

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        titleUpdate,
        titleCreate,
        submitButtonCreate,
        submitButtonUpdate,
        clientLabel,
        clientPlaceholder,
        clientHint,
        providerGroupLabel,
        providerGroupPlaceholder,
        providerGroupHint,
        locationLabel,
        locationPlaceholder,
        locationHint,
        typeLabel,
        typePlaceholder,
        typeHint,
        monthLabel,
        monthPlaceholder,
        monthHint,
        frequencyLabel,
        frequencyPlaceholder,
        frequencyHint,
        amountLabel,
        amountPlaceholder,
        amountHint
    } = getLabelLanguage('analytics.goal.form')

    const findData = useLoadingData<GoalDetailResponse, GoalDetailData>({ dataKey: 'data' })
    const catalogData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const frequencyData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const locationData = useLoadingData<LocationByClientResponse, LocationByClientData>({ dataKey: 'data' })
    const groupsData = useLoadingData<GroupsClientManagementResponse, GroupsClientManagementData>({ dataKey: 'data' })
    const clientsData = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()
    const loadingDataClient = useLoadingData()

    const itemSelected: GoalData = useMemo(() => {
        return itemSelectedRef?.current?.idGoal ? {...itemSelectedRef.current} : null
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
            field: GoalField.client,
            label: clientLabel,
            placeholder: clientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: clientHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]),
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
            field: GoalField.providerGroup,
            label: providerGroupLabel,
            placeholder: providerGroupPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: providerGroupHint,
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
            field: GoalField.location,
            label: locationLabel,
            placeholder: locationPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: locationHint,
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
            field: GoalField.type,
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
            field: GoalField.month,
            label: monthLabel,
            placeholder: monthPlaceholder,
            type: TypeFormField.calendar,
            value: null,
            hint: monthHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true
        },
        {
            field: GoalField.frequency,
            label: frequencyLabel,
            placeholder: frequencyPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: frequencyHint,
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
            field: GoalField.amount,
            label: amountLabel,
            placeholder: amountPlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: amountHint,
            validationType: FieldValidationType.decimal,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: false,
            config: {
                input: {
                    isNumber: true,
                    currency: 'USD',
                    mode: InputNumberMode.currency,
                    maxFractionDigits: 2,
                    minFractionDigits: 2,
                    locale: 'en-US'
                }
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
            onCancelGetGoalById()
            onCancelGetCatalogData()
            onCancelGetAllActiveClients()
            onCancelGetGroupsByClient()
            onCancelGetAllLocationsByClient()
            onCancelGetCatalogGoalFrequency()
        }
    }, [
        itemSelected,
        sidebarAction
    ])

    const goalData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    const locationItems = useMemo(() => {
        let items: ElementIteration[] = [];
        if (locationData?.dataRef?.current) {
            items = locationData.existDataList() ? locationData.getDataList().map(item => ({
                code: item.idLocation,
                name: item.name
            })) : []
        }
        return items
    }, [
        locationData?.dataRef?.current
    ])

    const goalTypeItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (catalogData?.dataRef?.current) {
            items = catalogData.existDataList() ? catalogData.getDataList().map(item => ({
                code: item.idDetail,
                name: item.value
            })) : []
        }
        return items
    }, [
        catalogData?.dataRef?.current
    ])

    const providersGroupItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = [];
        if (groupsData?.dataRef?.current) {
            items = groupsData.existDataList() ? groupsData.getDataList().map(item => ({
                code: item.idProviderGroup,
                name: item.groupName
            })) : []
        }
        return items
    }, [
        groupsData?.dataRef?.current
    ])

    const clientItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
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

    const frequencyItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (frequencyData?.dataRef?.current) {
            items = frequencyData.existDataList() ? frequencyData.getDataList().map(item => ({
                code: item.idDetail,
                name: item.value
            })) : []
        }
        return items
    }, [
        frequencyData?.dataRef?.current
    ])

    useEffect(() => {
        onFillFields()
    }, [
        goalData,
        goalTypeItems,
        locationItems,
        clientItems,
        providersGroupItems,
        frequencyItems
    ])

    useEffect(() => {
        onResetDataClient()
        onGetDataClient()
        return () => {
            onCancelGetGroupsByClient()
            onCancelGetAllLocationsByClient()
        }
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, GoalField.client)]?.value?.code
    ])

    const onCloseSidebar = () => {
        findData.setData(null)
        submitData.setData(null)
        onCancelGetGoalById()
        onCancelCreateGoal?.()
        onCancelUpdateGoal?.()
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
            onGetGoalById(),
            onGetCatalogData(),
            onGetCatalogGoalFrequency(),
            onGetAllActiveClients()
        ]
        if (!hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) {
            callbacks.push(
                onGetGroupsByClient(),
                onGetAllLocationsByClient()
            )
        }
        await Promise.all(callbacks)
        loadingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetDataClient = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) return null
        loadingDataClient.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        await Promise.all([
            onGetGroupsByClient(),
            onGetAllLocationsByClient()
        ])
        loadingDataClient.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
        
    }

    const onGetGoalById = async (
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
            const body: GoalDetailRequest = {
                idGoal: itemSelected?.idGoal
            }
            const result = await AnalyticsController.getGoalById(body)
            consoleLog('onGetClientById', result, body)
            findData.setData(result)
            findData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }
    }

    const onGetCatalogData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        catalogData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: CatalogDataRequest = {
            name: CatalogKey.goalTypes
        }
        const result = await CatalogController.getCatalogData(body)
        consoleLog('onGetCatalogData', result, body)
        catalogData.setData(result)
        catalogData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogGoalFrequency = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        frequencyData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogGoalFrequency()
        consoleLog('onGetCatalogGoalFrequency', result)
        frequencyData.setData(result)
        frequencyData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllLocationsByClient = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        locationData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const [
            indexClient
        ] = getIndexField(fieldsRef.current, [
            GoalField.client
        ])
        const body: LocationByClientRequest = {
            [GoalField.client]: fieldsRef.current[indexClient].value?.code
        }
        const result = await ConnectionController.getAllLocationsByClient(body)
        consoleLog('onGetAllLocationsByClient', result, body)
        locationData.setData(result)
        locationData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetGroupsByClient = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        groupsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const [
            indexClient
        ] = getIndexField(fieldsRef.current, [
            GoalField.client
        ])
        const body: GroupsClientManagementRequest = {
            [GoalField.client]: fieldsRef.current[indexClient].value?.code
        }
        const result = await ProviderController.getGroupsByClient(body)
        consoleLog('onGetGroupsByClient', result, body)
        groupsData.setData(result)
        groupsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllActiveClients = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    )  => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        if (!hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) return null
        clientsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getAllActiveClients()
        consoleLog('onGetAllActiveClients', result)
        clientsData.setData(result)
        clientsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onResetDataClient = () => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        const auxFields = [...fieldsRef.current]
        const [
            indexProviderGroup,
            indexLocation
        ] = getIndexField(auxFields, [
            GoalField.providerGroup,
            GoalField.location
        ])
        auxFields[indexProviderGroup].value = null
        auxFields[indexProviderGroup].valid = false
        auxFields[indexProviderGroup].dirty = true
        auxFields[indexProviderGroup].extraData.data = []
        auxFields[indexLocation].value = null
        auxFields[indexLocation].valid = false
        auxFields[indexLocation].dirty = true
        auxFields[indexLocation].extraData.data = []
        setFields(auxFields)
    }

    const onFillFields = () => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        const fillForms = [
            DataTableActions.view,
            DataTableActions.update,
        ]
        const auxFields = [...fieldsRef.current]
        const [
            indexProviderGroup,
            indexLocation,
            indexType,
            indexClient,
            indexFrequency
        ] = getIndexField(auxFields, [
            GoalField.providerGroup,
            GoalField.location,
            GoalField.type,
            GoalField.client,
            GoalField.frequency
        ])
        auxFields[indexProviderGroup].extraData.data = providersGroupItems
        auxFields[indexLocation].extraData.data = locationItems
        auxFields[indexType].extraData.data = goalTypeItems
        auxFields[indexClient].extraData.data = clientItems
        auxFields[indexFrequency].extraData.data = frequencyItems
        auxFields[indexClient].disabled = sidebarAction === DataTableActions.update
        if (
            fillForms.some(i => i === sidebarAction) &&
            goalData?.idGoal
        ) {
            auxFields.forEach(field => {
                if (field?.active) {
                    switch (field.type) {
                        case TypeFormField.dropdown:
                            field.value = field?.extraData?.data?.find?.(item => item?.code === goalData?.[field.field])
                            break;
                        case TypeFormField.calendar:
                            field.value = goalData?.[field.field] ? stringToDate(goalData?.[field.field], 'YYYY-MM-DD') : ''
                            break;
                        default:
                            field.value = goalData?.[field.field]
                            break;
                    }
                    field.valid = !!field?.value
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
        hideToast(toastId)
        if (data?.valid) {
            submitData.onChangeLoading(
                true
            )
            setFields([...data.raw])
            const body: CreateUpdateGoalRequest = {
                ...data.data,
                [GoalField.providerGroup]: data.data[GoalField.providerGroup]?.code,
                [GoalField.location]: data.data[GoalField.location]?.code,
                [GoalField.type]: data.data[GoalField.type]?.code,
                [GoalField.client]: data.data[GoalField.client]?.code,
                [GoalField.frequency]: data.data[GoalField.frequency]?.code,
            }
            let result: GenericResponse = undefined
            switch (sidebarAction) {
                case DataTableActions.create:
                    result = await AnalyticsController.createGoal(body)
                    break;
                case DataTableActions.update:
                    body.idGoal = itemSelected?.idGoal
                    result = await AnalyticsController.updateGoal(body)
                    break;
                default:
                    break;
            }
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
    };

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