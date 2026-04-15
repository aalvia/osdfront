import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { onCancelToken } from "services/call-api.helper"
import { consoleLog } from "services/console-log.helper"
import { JournalController } from "services/journal.controller"
import { SecurityController } from "services/security.controller"
import {
    AccountClientData,
    AccountClientRequest,
    AccountClientResponse,
    AccountData,
    AccountMapDetailData,
    AccountMapDetailRequest,
    AccountMapDetailResponse,
    AccountNameTypeRequest,
    AccountNameTypeResponse,
    ClientData,
    ClientResponse,
    CreateUpdateAccountMapRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IFormField,
    MutationContext,
    QueryContext,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    UserProfileType
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { useLoadingData } from "ui_components/loading-data.hook"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { AccountingMapField } from '.'

const toastId = ToastActionId.accountingMap

export const useAccountingMapFormHook = (props: Record<string, any>) => {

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
        accountLabel,
        accountPlaceholder,
        accountHint,
        sourceAccountLabel,
        sourceAccountPlaceholder,
        sourceAccountHint,
        parentAccountLabel,
        parentAccountPlaceholder,
        parentAccountHint,
        childAccountLabel,
        childAccountPlaceholder,
        childAccountHint,
        gchildAccountLabel,
        gchildAccountPlaceholder,
        gchildAccountHint
    } = getLabelLanguage('journal.accountingMap.form')

    const findData = useLoadingData<AccountMapDetailResponse, AccountMapDetailData>({ dataKey: 'data' })
    const clientsData = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' })
    const accountsData = useLoadingData<AccountClientResponse, AccountClientData>({ dataKey: 'data' })
    const accountsNameData = useLoadingData<AccountNameTypeResponse>({ dataKey: 'data' })
    const submitData = useLoadingData()
    const loadingData = useLoadingData()

    const itemSelected: AccountMapDetailData = useMemo(() => {
        return itemSelectedRef?.current?.idAccountClient ? { ...itemSelectedRef.current } : null
    }, [
        itemSelectedRef?.current
    ])

    const sidebarAction: DataTableActions = useMemo(() => {
        return sidebarActionRef?.current
    }, [
        sidebarActionRef?.current
    ])

    const callbackData = async (field: IFormField) => {
        const items: string[] = await onGetAccountNameByType(field)
        return items
    }

    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: AccountingMapField.client,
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
                    enableFilter: true
                }
            },
            extraData: {
                data: null
            }
        },
        {
            field: AccountingMapField.account,
            label: accountLabel,
            placeholder: accountPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: accountHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: true,
            config: {
                dropdown: {
                    enableFilter: true
                }
            },
            extraData: {
                data: []
            }
        },
        {
            field: AccountingMapField.oName,
            label: sourceAccountLabel,
            placeholder: sourceAccountPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: sourceAccountHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: true,
            required: true,
            disabled: true,
            active: true,
            config: {
                input: {
                    maxLength: 255
                }
            }
        },
        {
            field: AccountingMapField.l0Name,
            label: parentAccountLabel,
            placeholder: parentAccountPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: parentAccountHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            disabled: false,
            config: {
                input: {
                    maxLength: 100,
                    minLength: 2,
                    timeOutSearch: 1,
                    autocomplete: true,
                    autocompleteItems: [],
                    callback: callbackData
                }
            }
        },
        {
            field: AccountingMapField.l1Name,
            label: childAccountLabel,
            placeholder: childAccountPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: childAccountHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 100,
                    minLength: 2,
                    timeOutSearch: 1,
                    autocomplete: true,
                    autocompleteItems: [],
                    callback: callbackData
                }
            }
        },
        {
            field: AccountingMapField.l2Name,
            label: gchildAccountLabel,
            placeholder: gchildAccountPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: gchildAccountHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 100,
                    minLength: 2,
                    timeOutSearch: 1,
                    autocomplete: true,
                    autocompleteItems: [],
                    callback: callbackData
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

    useEffect(() => {
        onGetData()
    }, [
        itemSelected,
        sidebarAction
    ])

    useEffect(() => {
        onResetDataClient()
        onGetAccountsByClient()
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, AccountingMapField.client)]?.value?.code
    ])

    const accountingMapData = useMemo(() => findData?.dataRef?.current?.data, [findData?.dataRef?.current?.data])

    const clientItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (clientsData?.dataRef?.current) {
            items = clientsData.existDataList() ? clientsData.getDataList().map(item => ({
                code: item.idExternalEnterprise,
                name: item.name,
            })) : []
        }
        return items
    }, [
        clientsData?.dataRef?.current
    ])

    const accountItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = [];
        if (accountsData?.dataRef?.current) {
            items = accountsData.existDataList() ? accountsData.getDataList().map(item => ({
                code: item.idAccount,
                name: item.oName,
                extraData: { ...item }
            })) : []
        }
        return items
    }, [
        accountsData?.dataRef?.current
    ])

    useEffect(() => {
        onFillFields()
    }, [
        accountingMapData,
        clientItems,
        accountItems
    ])

    useEffect(() => {
        onChangeAccount()
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, AccountingMapField.account)]?.value?.code
    ])

    const onCloseSidebar = () => {
        findData.setData(null)
        accountsData.setData(null)
        submitData.setData(null)
        onCancelToken([
            QueryContext.getAccountMapById,
            MutationContext.insertAccountMap,
            MutationContext.updateAccountMap,
            QueryContext.getAccountsByClient,
            QueryContext.getAllAccountsWithId,
            QueryContext.getAllActiveClients
        ])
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
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        loadingData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const callbacks = [
            onGetAccountMapById(),
            onGetAllActiveClients(),
            onGetAccountsByClient()
        ]
        await Promise.all(callbacks)
        loadingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAccountMapById = async (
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
            const body: AccountMapDetailRequest = {
                idAccountClient: itemSelected?.idAccountClient
            }
            const result = await JournalController.getAccountMapById(body)
            consoleLog('onGetAccountMapById', result, body)
            findData.setData(result)
            findData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }
    }

    const onGetAllActiveClients = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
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

    const onGetAccountsByClient = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        const [
            indexClient
        ] = getIndexField(fieldsRef.current, [
            AccountingMapField.client
        ])
        if (
            hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) &&
            !fieldsRef.current[indexClient].value?.code
        ) return null
        accountsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: AccountClientRequest = {
            [AccountingMapField.client]: fieldsRef.current[indexClient].value?.code
        }
        const result = await JournalController.getAccountsByClient(body)
        consoleLog('onGetAccountsByClient', result)
        accountsData.setData(result)
        accountsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAccountNameByType = async (
        field: IFormField,
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const [
            indexAccount
        ] = getIndexField(fieldsRef.current, [
            AccountingMapField.account
        ])
        let items = []
        const account = fieldsRef.current[indexAccount]?.value?.code ?? findData?.dataRef?.current?.data?.idAccount
        if (
            field?.value?.trim?.()?.length <= 2
        ) return items
        accountsNameData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: AccountNameTypeRequest = {
            type: field.field,
            search: field.value,
            [AccountingMapField.account]: account
        }
        const result = await JournalController.getAccountNameByType(body)
        consoleLog('onGetAccountNameByType', result, body)
        accountsNameData.setData(result)
        accountsNameData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
        return Array.isArray(result?.data) ? [...result.data] : []
    }

    const onResetDataClient = () => {
        if (!sidebarAction) return null
        if (sidebarAction === DataTableActions.delete) return null
        const auxFields = [...fieldsRef.current]
        const [
            indexAccount,
            indexClient
        ] = getIndexField(auxFields, [
            AccountingMapField.account,
            AccountingMapField.client
        ])
        auxFields[indexAccount].value = null
        auxFields[indexAccount].valid = false
        auxFields[indexAccount].dirty = true
        auxFields[indexAccount].disabled = !auxFields[indexClient].valid
        auxFields[indexAccount].extraData.data = null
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
            indexClient,
            indexAccount
        ] = getIndexField(auxFields, [
            AccountingMapField.client,
            AccountingMapField.account
        ])
        auxFields[indexClient].extraData.data = clientItems
        auxFields[indexClient].disabled = sidebarAction === DataTableActions.update || !Array.isArray(clientsData?.dataRef?.current?.data)
        auxFields[indexAccount].extraData.data = accountItems
        auxFields[indexAccount].disabled = !Array.isArray(accountsData?.dataRef?.current?.data)
        auxFields[indexAccount].active = sidebarAction === DataTableActions.create
        if (
            fillForms.some(i => i === sidebarAction) &&
            accountingMapData?.idAccountClient
        ) {
            auxFields.forEach(field => {
                if (field?.active) {
                    switch (field.type) {
                        case TypeFormField.dropdown:
                            field.value = field?.extraData?.data?.find?.(item => item?.code === accountingMapData?.[field.field])
                            break;
                        case TypeFormField.input:
                            field.value = accountingMapData?.[field.field]
                            break;
                        default:
                            field.value = accountingMapData?.[field.field]
                            break;
                    }
                    field.valid = !!field.value
                    field.dirty = !!field?.value
                }
            })
        }
        if (
            sidebarAction === DataTableActions.create &&
            itemSelected?.idAccount
        ) {
            auxFields[indexClient].value = auxFields[indexClient]?.extraData?.data?.find?.(item => item?.code === itemSelected?.[AccountingMapField.client])
            auxFields[indexClient].valid = !!auxFields[indexClient].value
            auxFields[indexClient].dirty = !!auxFields[indexClient].value
            auxFields[indexAccount].value = auxFields[indexAccount]?.extraData?.data?.find?.(item => item?.code === itemSelected?.[AccountingMapField.account])
            auxFields[indexAccount].valid = !!auxFields[indexAccount].value
            auxFields[indexAccount].dirty = !!auxFields[indexAccount].value
        }
        setFields(auxFields)
    }

    const onChangeAccount = () => {
        const auxFields = [...fieldsRef.current]
        const fieldItems = [
            AccountingMapField.oName
        ]
        const indexAccount = getIndexField(auxFields, AccountingMapField.account)
        const accountItem: AccountData = auxFields[indexAccount].value?.extraData
        auxFields.forEach(field => {
            if (fieldItems.some(i => i === field.field)) {
                field.value = accountItem?.[field.field]
                field.valid = !!field.value
                field.dirty = !!field.value
            }
        })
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
            const body: CreateUpdateAccountMapRequest = {
                ...data.data,
                [AccountingMapField.account]: data.data[AccountingMapField.account]?.code,
                [AccountingMapField.client]: data.data[AccountingMapField.client]?.code,
                idAccountClient: itemSelected?.idAccountClient
            }
            let result: GenericResponse = undefined
            switch (sidebarAction) {
                case DataTableActions.create:
                    result = await JournalController.insertAccountMap(body)
                    break;
                case DataTableActions.update:
                    result = await JournalController.updateAccountMap(body)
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
                    findData?.loadingsRef?.current?.find ||
                    loadingData?.loadingsRef?.current?.find ||
                    clientsData?.loadingsRef?.current?.find ||
                    accountsData?.loadingsRef?.current?.find
                }
                disabled={sidebarAction === DataTableActions.view}
            />
        )
    }, [
        fieldsRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find,
        loadingData?.loadingsRef?.current?.find,
        clientsData?.loadingsRef?.current?.find,
        accountsData?.loadingsRef?.current?.find,
    ])

    return {
        sidebar,
        renderForm
    }
}