import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from "services/navigation.helper"
import { PowerBIController } from "services/power-bi.controller"
import { onCancelGetAllReportsBi } from "services/power-bi.use-cases"
import { SecurityController } from "services/security.controller"
import {
    onCancelCreateReport,
    onCancelGetAllClients,
    onCancelGetAllReportResourcesByReport,
    onCancelGetReportById,
    onCancelUpdateReport
} from "services/security.use-cases"
import {
    AlertAction,
    ButtonIconPosition,
    ClientData,
    ClientResponse,
    CreateUpdateReportRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    GenericResponse,
    IconFamily,
    IFormField,
    NavigationPage,
    PaletteColors,
    ReportData,
    ReportDetailData,
    ReportResourceData,
    ReportResourceResponse,
    ReportsBIData,
    ReportsBIResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton
} from "shared-types"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { ToastContext } from "ui_components/toast.provider"
import { ReportField } from '..'

const toastId = ToastActionId.createUpdateReports

export const useReportCreateUpdateHook = () => {

    const {
        state = {},
        pathname
    } = useLocation()
        
    const {
        idItemReport
    } = { ...state as ReportData }
        
    const {
        goBack,
        navigateTo
    } = useNavigation()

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
        nameLabel,
        namePlaceholder,
        nameHint,
        abbreviationLabel,
        abbreviationPlaceholder,
        abbreviationHint,
        clientLabel,
        clientPlaceholder,
        clientHint,
        reportLabel,
        reportPlaceholder,
        reportHint,
        rlsLabel,
        rlsPlaceholder,
        rlsHint,
        statusPlaceholder,
        statusHint,
        descriptionLabel,
        descriptionPlaceholder,
        descriptionHint,
    } = getLabelLanguage('administration.reports.form')

    const { textGoBack } = getLabelLanguage('others')

    const createUpdateData = useLoadingData<GenericResponse>()
    const report = useLoadingData<ReportDetailData>({ dataKey: 'data' })
    const reports = useLoadingData<ReportsBIResponse, ReportsBIData>({ dataKey: 'data' })
    const clients = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' })
    const resources = useLoadingData<ReportResourceResponse, ReportResourceData>({ dataKey: 'data' })

    const formRef = useRef<FormComponentPropsRef>(null)

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: ReportField.name,
            label: nameLabel,
            placeholder: namePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: nameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: false,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 3,
                    lg: 2,
                    xl: 2,
                    xxl: 2,
                    xxxl: 2
                },
                input: {
                    maxLength: 256,
                    minLength: 8
                }
            }
        },
        {
            field: ReportField.report,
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
            config: {
                dropdown: {
                    enableFilter: true,
                },
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 4,
                    lg: 2.5,
                    xl: 2.5,
                    xxl: 2.5,
                    xxxl: 2.5
                }
            }
        },
        {
            field: ReportField.abbreviation,
            label: abbreviationLabel,
            placeholder: abbreviationPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: abbreviationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 3,
                    lg: 2,
                    xl: 2,
                    xxl: 2,
                    xxxl: 2
                },
                input: {
                    maxLength: 8,
                    minLength: 4
                }
            }
        },
        {
            field: ReportField.description,
            label: descriptionLabel,
            placeholder: descriptionPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: descriptionHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 3,
                    lg: 2,
                    xl: 2,
                    xxl: 2,
                    xxxl: 2
                },
                input: {
                    maxLength: 64,
                    minLength: 4
                }
            }
        },
        {
            field: ReportField.rls,
            label: rlsLabel,
            placeholder: rlsPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: rlsHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 4,
                    md: 4,
                    lg: 1.5,
                    xl: 1.5,
                    xxl: 1.5,
                    xxxl: 1.5
                },
                input: {
                    maxLength: 256
                }
            }
        },
        {
            field: ReportField.client,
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
                },
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 4,
                    lg: 2.5,
                    xl: 2.5,
                    xxl: 2.5,
                    xxxl: 2.5
                }
            }
        },
        {
            field: ReportField.status,
            type: TypeFormField.checkBox,
            value: [
                { name: statusPlaceholder, code: ReportField.status }
            ],
            hint: statusHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            extraData: {
                data: [
                    { name: statusPlaceholder, code: ReportField.status }
                ]
            },
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle
                },
                sizes: {
                    xs: 2,
                    sm: 2,
                    md: 2,
                    lg: 1.5,
                    xl: 1.5,
                    xxl: 1.5,
                    xxxl: 1.5
                }
            }
        },
        {
            field: ReportField.resources,
            type: TypeFormField.table,
            value: [],
            hint: statusHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
            config: {
                table: {
                    headerRowFields: ['menu', 'subMenu', 'consult'],
                    headerRowLabels: ['Menu', 'Submenu', 'Consult'],
                    enableActions: false,
                    idRow: 'idModuleBi',
                    className: 'unstyle-data-table table-without-actions',
                    classNameContainer: 'mainContainer',
                    container: {
                        padding: 0,
                        flex: 1
                    }
                }
            }
        }
    ])
    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    useEffect(() => {
        const fetchData = async () => {

            await Promise.all([onGetReportById(),  onGetAllClientsByUser(),onGetReportsBI()]);
                 
        };
    
        fetchData();
        return () => {
            onCancelGetAllClients?.()
            onCancelGetReportById?.()
            onCancelCreateReport?.()
            onCancelUpdateReport?.()
            onCancelGetAllReportsBi?.()
        }
    }, [])

    useEffect(() => {
        onFillFields()
    }, [
        report?.dataRef?.current?.data,
        clients?.dataRef?.current?.data,
        reports?.dataRef?.current?.data,
        resources?.dataRef?.current?.data
    ])

    useEffect(() => {
        onGetResources()
        return () => {
            onCancelGetAllReportResourcesByReport?.()
        }
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, ReportField.report)]?.value?.code
    ])

    const table = useMemo(() => {
        const indexTable = getIndexField(fieldsRef.current, ReportField.resources)
        return fieldsRef.current[indexTable]
    }, [
        fieldsRef?.current
    ])

    const isUpdate = useMemo(() => !!idItemReport, [])
    const disabled = useMemo(() => {
        return pathname?.substring?.(pathname?.lastIndexOf?.('/') + 1) === DataTableActions.view
    }, [
        pathname
    ])

    const title = useMemo(() => {
        return isUpdate ? titleUpdate : titleCreate
    }, [isUpdate])

    const textSubmit = useMemo(() => {
        return isUpdate ? submitButtonUpdate : submitButtonCreate
    }, [isUpdate])

    const loading = useMemo(() => {
        return (
            report?.loadingsRef?.current?.find || 
            createUpdateData?.loadingsRef?.current?.find || 
            clients?.loadingsRef?.current?.find ||
            reports?.loadingsRef?.current?.find
        )
    }, [
        report?.loadingsRef?.current?.find,
        createUpdateData?.loadingsRef?.current?.find,
        clients?.loadingsRef?.current?.find,
        reports?.loadingsRef?.current?.find
    ])

    const onClose = (action?: AlertAction) => {
        if (action === AlertAction.confirm) handlerSubmit()
    }

    const { onChangeDisplay, renderAlert } = useAlertConfirmHook({ onClose })
    

    const onFillFields = () => {
        const auxFields = [...fieldsRef.current]
        const indexClient = getIndexField(auxFields, ReportField.client)
        const indexReport = getIndexField(auxFields, ReportField.report)
        const indexResources = getIndexField(auxFields, ReportField.resources)
        const indexName = getIndexField(auxFields, ReportField.name)
        const indexAbbreviation = getIndexField(auxFields, ReportField.abbreviation)
        const resourceItems = resources?.existDataList?.() ?
            resources.getDataList().map(item => {
                const itemResource = report?.dataRef?.current?.data?.resources?.find(
                    i => i?.idModuleBi === item?.idModuleBi
                );
                return {
                    ...item,
                    create: itemResource?.create || false,
                    edit: itemResource?.edit || false,
                    consult: itemResource?.consult || false,
                    delete: itemResource?.delete || false,
                };
            })
            : [];

        const clientItems: ElementIteration[] = clients.existDataList() ? clients.getDataList().map(item => ({
            code: item.idExternalEnterprise,
            name: item.name,
        })) : []

        const reportItems: ElementIteration[] = reports.existDataList() ? reports.getDataList().map(item => ({
            code: item.idReport,
            name: item.name,
        })) : []
        if (isUpdate) {
            const clientItem: ElementIteration = clientItems.find(item => item?.code?.toLowerCase?.() === report?.dataRef?.current?.data?.report?.idExternalEnterprise?.toLowerCase?.()) ?? null
            const reportItem: ElementIteration = reportItems.find(item => item?.code?.toLowerCase?.() === report?.dataRef?.current?.data?.report?.idReport?.toLowerCase?.()) ?? null
            auxFields.forEach(field => {
                if (field.active) {
                    field.dirty = isUpdate
                    switch (field.type) {
                        case TypeFormField.input:
                            field.value = report?.dataRef?.current?.data?.report?.[field.field]
                            field.valid = !!field.value
                            break;
                        case TypeFormField.checkBox:
                            const existCheck = !!report?.dataRef?.current?.data?.report?.[field.field]
                            field.value = existCheck ? field.extraData.data : []
                            field.valid = existCheck
                            break;
                        default:
                            break;
                    }
                }
            })
            auxFields[indexName].disabled = true
            auxFields[indexAbbreviation].disabled = true
            auxFields[indexClient].value = clientItem
            auxFields[indexClient].valid = !!clientItem
            auxFields[indexClient].disabled = !!reportItem
            auxFields[indexReport].value = reportItem
            auxFields[indexReport].valid = !!reportItem
            auxFields[indexReport].disabled = !!reportItem
        }
        auxFields[indexResources].value = resourceItems
        auxFields[indexClient].extraData = { data: clientItems }
        auxFields[indexReport].extraData = { data: reportItems }
        auxFields[indexResources].extraData = { data: resourceItems }
        setFields(auxFields)
    }

    const onGetReportsBI = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        reports.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PowerBIController.getAllReportsBi()
        consoleLog('onGetReportsBI', result)
        reports.setData(result)
        reports.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllClientsByUser = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        clients.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getAllClientsByUser()
        consoleLog('onGetAllClientsByUser', result)
        clients.setData(result)
        clients.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetResources = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const index = getIndexField(fieldsRef?.current, ReportField.report)
        const idReport = fieldsRef?.current?.[index]?.value?.code
        resources.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getAllReportResourcesByReport({
            idReport
        })
        resources.setData(result)
        consoleLog('onGetResources', result, idReport)
        resources.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetReportById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!isUpdate) return null
        report.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getReportById({ idItemReport })
        consoleLog('onGetReportById', result)
        report.setData(result)
        report.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async () => {
        const data = formRef?.current?.onPressSubmit?.()
        hideToast(toastId)
        if (data?.valid) {
            setFields([...data.raw])
            const body: CreateUpdateReportRequest = {
                report: {
                    [ReportField.name]: data.data[ReportField.report]?.name,
                    [ReportField.abbreviation]: data.data[ReportField.abbreviation],
                    [ReportField.client]: data.data[ReportField.client]?.code,
                    [ReportField.report]: data.data[ReportField.report]?.code,
                    idItemReport,
                    [ReportField.rls]: data.data[ReportField.rls],
                    [ReportField.description]: data.data[ReportField.description],
                    [ReportField.status]: isUpdate ? data.data[ReportField.status]?.length > 0 : null,
                },
                [ReportField.resources]: data.data[ReportField.resources],
            }
            if (body[ReportField.resources].some(item => item.consult || item.create || item.edit || item.delete)) {
                createUpdateData.onChangeLoading(
                    true
                )
                let result: GenericResponse = undefined
                if (isUpdate) result = await SecurityController.updateReport(body)
                else result = await SecurityController.createReport(body)
                consoleLog('handlerSubmit', body)
                createUpdateData.setData(result)
                if (result.status === ResponseCodeDB.success) {
                    navigateTo(NavigationPage.adminReports)
                }
                createUpdateData.onChangeLoading(
                    false
                )
                showToast({
                    id: toastId,
                    title: title,
                    subtitle: result?.message,
                    resultCode: result?.status
                })
            } else {
                showToast({
                    id: toastId,
                    title: title,
                    subtitle: 'Select at least one element from the table',
                    resultCode: ResponseCodeDB.warning
                })
            }
        }
    };

    const renderStartContent = useMemo(() => {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center'
            }}>
                <ButtonComponent
                    textButton={textGoBack}
                    rounded={false}
                    onPressButton={goBack}
                    icon='pi pi-arrow-left'
                    iconPos={ButtonIconPosition.left}
                    className='btn-white btn-icon'
                    container={{
                        borderRadius: 5
                    }}
                />
            </div>
        )
    }, [])

    const onCreateUpdate = () => {
        const tint = colors.alert as PaletteColors
        onChangeDisplay(true, {
            title: title,
            message: 'Are you sure you want to perform this action?',
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
            extraData: {
                colorClassName: 'alert'
            }
        })
    }

    const renderEndContent = useMemo(() => {
        if (disabled) return null
        return (
            <div>
                <ButtonComponent
                    textButton={textSubmit}
                    rounded={false}
                    onPressButton={onCreateUpdate}
                    icon='pi pi-check'
                    iconPos={ButtonIconPosition.right}
                    className='btn-secondary btn-icon'
                    container={{
                        borderRadius: 5
                    }}
                />
            </div>
        )
    }, [
        textSubmit,
        disabled
    ])

    const onPressCheckboxTable = (data: any, column: string) => {
        const auxFields = [...fieldsRef.current]
        const indexField = getIndexField(auxFields, ReportField.resources)
        const id = auxFields[indexField].config.table.idRow
        auxFields[indexField].extraData = {
            data: auxFields[indexField].extraData.data.map(item => ({
                ...item,
                [column]: data[id] === item[id] ? !item[column] : item[column]
            })),
        };
        auxFields[indexField].value = auxFields[indexField]?.extraData?.data ?? []
        auxFields[indexField] = { ...auxFields[indexField] }
        setFields(auxFields)
    }

    const onPressAllColumnCheckboxTable = (column: string, value: boolean) => {
        const auxFields = [...fieldsRef.current]
        const indexField = getIndexField(auxFields, ReportField.resources)
        auxFields[indexField].extraData = {
            data: auxFields[indexField].extraData.data.map(item => ({
                ...item,
                [column]: value
            })),
        };
        auxFields[indexField].value = auxFields[indexField]?.extraData?.data ?? []
        auxFields[indexField] = { ...auxFields[indexField] }
        setFields(auxFields)
    }

    return {
        formRef,
        loading,
        fieldsRef,
        textSubmit,
        table,
        disabled,
        handlerSubmit,
        onChangeField,
        onPressCheckboxTable,
        onPressAllColumnCheckboxTable,
        renderStartContent,
        renderEndContent,
        renderAlert
    }
}