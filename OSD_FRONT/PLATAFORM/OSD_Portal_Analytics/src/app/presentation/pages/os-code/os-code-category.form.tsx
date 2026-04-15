import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { AnalyticsController } from "services/analytics.controller"
import {
    onCancelCreateOsCodeCategory
} from "services/analytics.use-cases"
import { consoleLog } from "services/console-log.helper"
import {
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    IFormField,
    OsCodeCategoryRequest,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeRadioButton,
    UserProfileType
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { useLoadingData } from "ui_components/loading-data.hook"
import { useSidebarContentHook } from "ui_components/sidebar-content.hook"
import { ToastContext } from "ui_components/toast.provider"
import { OsCodeCategoryField, OsCodeContext } from '.'

const toastId = ToastActionId.osCode

export const useOsCodeManagementFormHook = (props: Record<string, any>) => {

    const {
        sidebarActionRef,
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
        nameLabel,
        namePlaceholder,
        nameHint,
        kpisLabel,
        kpisPlaceholder,
        kpisHint,
        typeLabel,
        typePlaceholder,
        typeHint,
        codeLabel,
        codePlaceholder,
        codeHint,
    } = getLabelLanguage('analytics.osCode.category')

    const { catalogs, catalogItems, kpiStandardsCatalog, clientsData, apiCodesCatalog } = useContext(OsCodeContext)
    const submitData = useLoadingData()

    const sidebarAction: DataTableActions = useMemo(() => {
        return sidebarActionRef?.current
    }, [
        sidebarActionRef?.current
    ])
    
    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: OsCodeCategoryField.client,
            label: clientLabel,
            placeholder: clientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: clientHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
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
            field: OsCodeCategoryField.name,
            label: nameLabel,
            placeholder: namePlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: nameHint,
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
            field: OsCodeCategoryField.type,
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
                    enableFilter: true
                }
            },
            extraData: {
                data: []
            }
        },
        {
            field: OsCodeCategoryField.allCodes,
            type: TypeFormField.checkBox,
            value: [],
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.checkbox
                },
            },
            extraData: {
                data: [
                    { code: 'ALL_CODES', name: 'All Codes' }
                ]
            }
        },
        {
            field: OsCodeCategoryField.kpis,
            label: kpisLabel,
            placeholder: kpisPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: kpisHint,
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
            field: OsCodeCategoryField.codes,
            label: codeLabel,
            placeholder: codePlaceholder,
            type: TypeFormField.multiselect,
            value: [],
            hint: codeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
            config: {
                multiselect: {
                    enableFilter: true
                }
            },
            extraData: {
                data: []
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

    const kpiItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (kpiStandardsCatalog?.dataRef?.current) {
            items = kpiStandardsCatalog.existDataList() ? kpiStandardsCatalog.getDataList().map(item => ({
                code: item.idKpiStandard,
                name: item.category
            })) : []
        }
        return items
    }, [
        kpiStandardsCatalog?.dataRef?.current
    ])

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
        onFillDropdowns()
    }, [clientItems, catalogItems, kpiItems, apiCodeItems])

    useEffect(() => {
        const allCodes = fields[getIndexField(fields, OsCodeCategoryField.allCodes)]
        const auxFields = [...fields]
        const [
            indexKpi,
            indexCodes
        ] = getIndexField(auxFields, [
            OsCodeCategoryField.kpis,
            OsCodeCategoryField.codes
        ])
        if (allCodes?.value?.length > 0) {
            auxFields[indexKpi].active = false
            auxFields[indexKpi].required = false
            auxFields[indexCodes].active = true
            auxFields[indexCodes].required = true
            auxFields[indexCodes].valid = false
        } else {
            auxFields[indexKpi].active = true
            auxFields[indexKpi].required = true
            auxFields[indexKpi].valid = false
            auxFields[indexCodes].active = false
            auxFields[indexCodes].required = false
        }
        auxFields[indexCodes].value = []
        auxFields[indexKpi].value = null
        setFields(auxFields)
    }, [fields[getIndexField(fields, OsCodeCategoryField.allCodes)]?.value])

    const onCloseSidebar = () => {
        submitData.setData(null)
        onCancelCreateOsCodeCategory?.()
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

    const onFillDropdowns = () => {
        const auxFields = [...fieldsRef.current]
        const [
            indexClient,
            indexType,
            indexKpi,
            indexCodes
        ] = getIndexField(auxFields, [
            OsCodeCategoryField.client,
            OsCodeCategoryField.type,
            OsCodeCategoryField.kpis,
            OsCodeCategoryField.codes
        ])
        auxFields[indexClient].extraData.data = clientItems
        auxFields[indexType].extraData.data = catalogItems?.osCodesTypes
        auxFields[indexKpi].extraData.data = kpiItems
        auxFields[indexCodes].extraData.data = apiCodeItems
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
            const codes = data?.data?.[OsCodeCategoryField.codes]
            const body: OsCodeCategoryRequest = {
                [OsCodeCategoryField.kpis]: data?.data?.[OsCodeCategoryField.kpis]?.code,
                [OsCodeCategoryField.type]: data?.data?.[OsCodeCategoryField.type]?.code,
                [OsCodeCategoryField.name]: data?.data?.[OsCodeCategoryField.name],
                [OsCodeCategoryField.client]: data?.data?.[OsCodeCategoryField.client]?.code,
                [OsCodeCategoryField.codes]: codes.map(item => item.code),
            }
            const result = await AnalyticsController.createOsCodeCategory(body);
            submitData.setData(result)
            consoleLog('handlerSubmit', result, body)
            const success = result.status === ResponseCodeDB.success
            if (success) {
                sidebar.onChangeDisplay(false)
                callBack?.(true)
            }
            submitData.onChangeLoading(false)
            showToast({
                id: toastId,
                title: sidebarActionRef?.current === DataTableActions.update ? titleUpdate : titleCreate,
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
                loadingView={clientsData?.loadingsRef?.current?.find || catalogs?.loadingsRef?.current?.find || kpiStandardsCatalog?.loadingsRef?.current?.find}
                disabled={sidebarAction === DataTableActions.view}
            />
        )
    }, [
        fieldsRef?.current,
        sidebarAction,
        submitData?.loadingsRef?.current?.find
    ])

    return {
        sidebar,
        renderForm
    }
}