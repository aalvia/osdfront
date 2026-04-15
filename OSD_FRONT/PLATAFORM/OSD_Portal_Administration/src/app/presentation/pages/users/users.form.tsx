import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { ConnectionController } from "services/connection.controller"
import { consoleLog } from "services/console-log.helper"
import {
    CatalogDataRequest,
    CatalogKey,
    ClientRelatedReportData,
    ClientRelatedReportResponse,
    CreateUpdateGoalRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    GoalDetailRequest,
    IFormField,
    ProfileData,
    ProfileResponse,
    ReportClientData,
    ReportClientRequest,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton,
    UserDetailData,
    UserDetailResponse,
    UserResponseData
} from "shared-types"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { useLoadingData } from "ui_components/loading-data.hook"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { UserField } from '.'

const toastId = ToastActionId.goals

export const useUsersFormHook = (props: Record<string, any>) => {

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
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        title,
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        avatarLabel,
        avatarPlaceholder,
        avatarHint,
        emailLabel,
        emailPlaceholder,
        emailHint,
        firstNameLabel,
        firstNamePlaceholder,
        firstNameHint,
        lastNameLabel,
        lastNamePlaceholder,
        lastNameHint,
        zipCodeLabel,
        zipCodePlaceholder,
        zipCodeHint,
        cityNameLabel,
        cityNamePlaceholder,
        cityNameHint,
        phoneLabel,
        phonePlaceholder,
        phoneHint,
        clientLabel,
        clientPlaceholder,
        clientHint,
        reportLabel,
        reportPlaceholder,
        reportHint,
        profileLabel,
        profilePlaceholder,
        profileHint,
        statusUserPlaceholder,
        statusUserHint,
        textGoBack,
        textNew
    } = getLabelLanguage('administration.users.form')

    const clients = useLoadingData<ClientRelatedReportResponse, ClientRelatedReportData>({ dataKey: 'data' })
    const profiles = useLoadingData<ProfileResponse, ProfileData>({ dataKey: 'data' })
    const reports = useLoadingData<ReportClientRequest, ReportClientData>({ dataKey: 'data' })
    const findData = useLoadingData<UserDetailResponse, UserDetailData>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const itemSelected: UserResponseData = useMemo(() => {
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
                field: UserField.avatar,
                label: avatarLabel,
                placeholder: avatarPlaceholder,
                type: TypeFormField.file,
                value: [],
                hint: avatarHint,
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
            {
                field: UserField.email,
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
                field: UserField.firstName,
                label: firstNameLabel,
                placeholder: firstNamePlaceholder,
                type: TypeFormField.input,
                value: '',
                hint: firstNameHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: true,
                size: 6,
                config: {
    
                    input: {
                        maxLength: 64,
                        minLength: 2
                    }
                }
            },
            {
                field: UserField.lastName,
                label: lastNameLabel,
                placeholder: lastNamePlaceholder,
                type: TypeFormField.input,
                value: '',
                hint: lastNameHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: true,
                size: 6,
                config: {
    
                    input: {
                        maxLength: 64,
                        minLength: 2
                    }
                }
            },
            {
                field: UserField.city,
                label: cityNameLabel,
                placeholder: cityNamePlaceholder,
                type: TypeFormField.input,
                value: '',
                hint: cityNameHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: true,
                size: 6,
                config: {
    
                    input: {
                        maxLength: 32,
                        minLength: 4
                    }
                }
            },
            {
                field: UserField.zipCity,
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
                size: 6,
                config: {
    
                    input: {
                        maxLength: 8,
                        minLength: 4
                    }
                }
            },
            {
                field: UserField.phone,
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
                field: UserField.profile,
                label: profileLabel,
                placeholder: profilePlaceholder,
                type: TypeFormField.dropdown,
                value: null,
                hint: profileHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: true,
                config: {
                    dropdown: {
                        enableFilter: true,
                        dataKey: 'code'
                    }
                }
            },
            {
                field: UserField.client,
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
                }
            },
            {
                field: UserField.clients,
                label: clientLabel,
                placeholder: clientPlaceholder,
                type: TypeFormField.multiselect,
                value: [],
                hint: clientHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: false,
                config: {
                    multiselect: {
                        enableFilter: true,
                    }
                }
            },
            {
                field: UserField.report,
                label: reportLabel,
                placeholder: reportPlaceholder,
                type: TypeFormField.dropdown,
                value: null,
                hint: reportHint,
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
                }
            },
            {
                field: UserField.status,
                type: TypeFormField.checkBox,
                value: [],
                hint: statusUserHint,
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
                        { name: statusUserPlaceholder, code: UserField.status }
                    ]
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

    useEffect(() => {
        onGetData()
        return () => {
            /** CANCEL REQUESTS */
        }
    }, [
        itemSelected,
        sidebarAction
    ])

    const userData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    const locationItems = useMemo(() => {
        return locationData.existDataList() ? locationData.getDataList().map(item => ({
            code: item.idLocation,
            name: item.name
        })) : null
    }, [
        locationData?.dataRef?.current?.data
    ])

    const goalTypeItems: ElementIteration[] = useMemo(() => {
        return catalogData.existDataList() ? catalogData.getDataList().map(item => ({
            code: item.idDetail,
            name: item.value
        })) : null
    }, [
        catalogData?.dataRef?.current?.data
    ])

    const providersGroupItems: ElementIteration[] = useMemo(() => {
        return groupsData.existDataList() ? groupsData.getDataList().map(item => ({
            code: item.idProviderGroup,
            name: item.groupName
        })) : null
    }, [
        groupsData?.dataRef?.current?.data
    ])

    useEffect(() => {
        onFillFields()
    }, [
        goalData,
        goalTypeItems,
        locationItems,
        providersGroupItems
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
        await Promise.all([
            onGetGoalById(),
            onGetAllProfilesByUser()
            onGetAllClientsByUser()
        ])
        loadingData.onChangeLoading(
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
        const result = await AnalyticsController.getCatalogData(body)
        consoleLog('onGetCatalogData', result, body)
        catalogData.setData(result)
        catalogData.onChangeLoading(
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
        const result = await ConnectionController.getAllLocationsByClient()
        consoleLog('onGetAllLocationsByClient', result)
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
        const result = await ProviderController.getGroupsByClient()
        consoleLog('onGetGroupsByClient', result)
        groupsData.setData(result)
        groupsData.onChangeLoading(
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
            indexProviderGroup,
            indexLocation,
            indexType
        ] = getIndexField(auxFields, [
            GoalField.providerGroup,
            GoalField.location,
            GoalField.type
        ])
        auxFields[indexProviderGroup].extraData.data = providersGroupItems
        auxFields[indexLocation].extraData.data = locationItems
        auxFields[indexType].extraData.data = goalTypeItems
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
                [GoalField.type]: data.data[GoalField.type]?.code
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