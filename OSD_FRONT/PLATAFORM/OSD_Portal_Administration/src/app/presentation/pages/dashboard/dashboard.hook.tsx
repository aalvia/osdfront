import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import { consoleLog } from "services/console-log.helper"
import { SecurityController } from "services/security.controller"
import { onCancelGetAuditLog, onCancelGetDashboardCardData } from "services/security.use-cases"
import { AuditLog, AuditLogResponse, CatalogData, CatalogDataResponse, CatalogKey, DashboardCard, DashboardCardResponse, DataTableActions, ElementIteration, FieldValidationType, FormComponentPropsRef, IconFamily, IFormField, InputIconPosition, ResponseCodeDB, TypeFormField, TypeLoading } from "shared-types"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { JsonFormatComponent } from "ui_components/json-format.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { DashboardStyles } from "."
import { CatalogController } from "services/catalog.controller"
import { onCancelGetCatalogData } from "services/catalog.use-cases"

enum DashboardKeyItems {
    users = 'users',
    reports = 'reports',
    locations = 'locations',
    externalEnterprises = 'clients'
}

enum DashboardKeyStatus {
    active = 'Active',
    inactive = 'Inactive'
}

enum Filter {
    search = 'search',
    type = 'type'
}

const regex = new RegExp(
    `(${Object.values(DashboardKeyItems).join('|')})(${Object.values(DashboardKeyStatus).join('|')})`
);

export const useDashboardHook = () => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        searchLabel,
        searchPlaceholder,
        searchHint,
        typeLabel,
        typePlaceholder,
        typeHint
    } = getLabelLanguage('administration.dashboard')

    const dashboardData = useLoadingData<DashboardCardResponse, DashboardCard>({ dataKey: 'data' })
    const catalogData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })
    const auditLogData = useLoadingData<AuditLogResponse, AuditLog>({ dataKey: 'data' })

    const formRef = useRef<FormComponentPropsRef>(null)

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: Filter.search,
            placeholder: searchPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: searchHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },
                input: {
                    timeOutSearch: 1,
                    isSearch: true,
                    enableIconInput: true,
                    iconPosition: InputIconPosition.right,
                    icon: <IconComponent family={IconFamily.ion5} name='IoSearchOutline' size={18} container={{ padding: 0 }} />
                }
            }
        },
        {
            field: Filter.type,
            placeholder: typePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: typeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },
            }
        },
    ])
    const filtersRef = useRef<IFormField[]>([])
    filtersRef.current = filters

    useEffect(() => {
        onGetDashboardCardData()
        onGetCatalogData()
        return () => {
            onCancelGetDashboardCardData()
            onCancelGetCatalogData()
        }
    }, [])

    useEffect(() => {
        onGetAuditLog()
        return () => {
            onCancelGetAuditLog()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, Filter.search)].value,
        filtersRef?.current?.[getIndexField(filtersRef.current, Filter.type)].value?.code
    ])

    useEffect(() => {
        onFillFilterType()
    }, [
        catalogData?.dataRef?.current?.data
    ])

    const alert = useAlertConfirmHook({
        // onClose: 
    })

    const onFillFilterType = () => {
        const auxFilters = [...filtersRef.current]
        const index = getIndexField(auxFilters, Filter.type)
        const items: ElementIteration[] = catalogData.existDataList() ? catalogData.getDataList().map(item => ({
            code: item.code,
            name: item.value,
        })) : []
        auxFilters[index]['extraData'] = {
            data: items
        }
        setFilters(auxFilters)
    }

    const onChangeField = (data: IFormField[]) => {
        const indexSearch = getIndexField(data, Filter.search)
        if (typeof data[indexSearch]?.config?.input?.loading === 'boolean' && data[indexSearch]?.config?.input?.loading) {
            data[indexSearch].config.input.loading = false
        }
        setFilters([...data])
    }

    const onGetDashboardCardData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        dashboardData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getDashboardCardData()
        dashboardData.setData(result)
        dashboardData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetCatalogData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        catalogData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await CatalogController.getCatalogData({
            name: CatalogKey.auditLog
        })
        consoleLog('onGetCatalogData', result)
        catalogData.setData(result)
        catalogData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAuditLog = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const data = formRef?.current?.onPressSubmit?.()
        let auxFilters = {
            [Filter.search]: '',
            [Filter.type]: ''
        }
        if (data) {
            auxFilters = {
                [Filter.search]: data?.data?.[Filter.search] ?? '',
                [Filter.type]: data?.data?.[Filter.type]?.code ?? ''
            }
        }
        typeLoading = auxFilters[Filter.search]?.trim?.()?.length > 0 ? TypeLoading.search : typeLoading
        auditLogData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getAuditLog(auxFilters)
        consoleLog('onGetAuditLog', result, auxFilters)
        if (result?.status === ResponseCodeDB.success) auditLogData.onChangePage(true)
        auditLogData.setData(result)
        auditLogData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAuditLog = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.page
    ) => {
        if (!auditLogData?.canPaginate) return null
        auditLogData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formRef?.current?.onPressSubmit?.()
        let auxFilters = {
            [Filter.search]: '',
            [Filter.type]: ''
        }
        if (data) {
            auxFilters = {
                [Filter.search]: data?.data?.[Filter.search] ?? '',
                [Filter.type]: data?.data?.[Filter.type]?.code ?? ''
            }
        }
        auxFilters['numberPage'] = auditLogData.pageRef.current + 1
        const result = await SecurityController.getAuditLog(auxFilters)
        if (result?.status === ResponseCodeDB.success) {
            auditLogData.onUpdateDataList(result.data, 'idMessageLog')
        }
        auditLogData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        ) 
    }

    const dashboardCardItems = useMemo(() => {
        let items: ElementIteration[] = []
        if (dashboardData?.dataRef?.current?.data) {
            items = Object.entries(dashboardData.dataRef.current.data).reduce((acc, [key, value]) => {
                const match = regex.exec(key);

                if (match) {
                    const [, code, status] = match as unknown as [string, DashboardKeyItems, DashboardKeyStatus];

                    let item = acc.find(obj => obj.code === code);
                    if (!item) {
                        item = {
                            code,
                            name: code.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).trim(),
                            extraData: {} as Record<string, number>
                        };
                        acc.push(item);
                    }

                    item.extraData[status.toLowerCase()] = value;
                }
                return acc;
            }, [] as { code: DashboardKeyItems; name: string; extraData: Record<string, number> }[]);
        }
        consoleLog('dashboardCardItems', items)
        return items
    }, [
        dashboardData?.dataRef?.current?.data
    ])

    const onPressAction = useCallback((action: DataTableActions | string, data: AuditLog) => {
        const items = [
            {
                name: 'Message In',
                value: data?.messageIn
            },
            {
                name: 'Message Out',
                value: data?.messageOut
            }
        ]
        alert.onChangeDisplay(true, {
            message: (
                <div className={DashboardStyles.messageContainer}>
                    {
                        items.map((item, index) => (
                            <div key={`message_${index + 1}`} className={DashboardStyles.messageContent}>
                                <JsonFormatComponent title={item.name} data={item.value} />
                            </div>
                        ))
                    }
                </div>
            ),
            extraData: {
                colorClassName: 'secondary',
                enableCancel: false,
                enableConfirm: false,
                enableClose: true
            }
        })
    }, [])

    return {
        alert,
        formRef,
        filtersRef,
        dashboardCardItems,
        auditLogData,
        onPaginateGetAuditLog,
        onChangeField,
        onPressAction
    }
}