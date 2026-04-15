import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { onCancelToken } from "services/call-api.helper"
import { consoleLog } from "services/console-log.helper"
import { SecurityController } from "services/security.controller"
import {
    ClientPrefix,
    ClientPrefixData,
    ClientPrefixResponse,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    IconFamily,
    IFormField,
    InputIconPosition,
    QueryContext,
    TypeFormField,
    TypeLoading,
    UserProfileType
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { AccountingMapFilter, AccountingMapStatus } from '.'

export const useAccountingMapFiltersHook = () => {

    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        mappedLabel,
        unMappedLabel,
        filterSearchPlaceholder,
        filterStatusPlaceholder,
        filterClientPlaceholder
    } = getLabelLanguage('journal.accountingMap.filter')

    const DEFAULT_STATUS = {
        name: unMappedLabel,
        code: AccountingMapStatus.unMapped
    }

    const formFilterRef = useRef<FormComponentPropsRef>(null)

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: AccountingMapFilter.search,
            placeholder: filterSearchPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: '',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },
                input: {
                    loading: false,
                    timeOutSearch: 1,
                    isSearch: true,
                    enableIconInput: true,
                    iconPosition: InputIconPosition.right,
                    icon: <IconComponent family={IconFamily.ion5} name='IoSearchOutline' size={18} container={{ padding: 0 }} />
                }
            }
        },
        {
            field: AccountingMapFilter.status,
            placeholder: filterStatusPlaceholder,
            type: TypeFormField.dropdown,
            value: DEFAULT_STATUS,
            hint: '',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                data: [
                    {
                        name: mappedLabel,
                        code: AccountingMapStatus.mapped
                    },
                    DEFAULT_STATUS
                ]
            }
        },
        {
            field: AccountingMapFilter.client,
            placeholder: filterClientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: '',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]),
            config: {
                sizes: {
                    xs: 6,
                    sm: 4,
                    md: 3,
                    lg: 3,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3
                },
                dropdown: {
                    enableFilter: true,
                }
            },
            extraData: {
                data: []
            }
        }
    ])
    const filtersRef = useRef<IFormField[]>([])
    filtersRef.current = filters
    const clientsData = useLoadingData<ClientPrefixResponse, ClientPrefixData>({ dataKey: 'data' })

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

    useEffect(() => {
        onGetClientsByPrefix()
        return () => {
            onCancelToken(QueryContext.getClientsByPrefix)
        }
    }, [])

    useEffect(() => {
        onFillFiltersData()
    }, [
        clientItems
    ])

    const onGetClientsByPrefix = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) return null
        clientsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getClientsByPrefix({
            prefix: ClientPrefix.acma
        })
        consoleLog('onGetClientsByPrefix', result)
        clientsData.setData(result)
        clientsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeFilter = (data: IFormField[]) => {
        const indexSearch = getIndexField(data, AccountingMapFilter.search)
        const indexStatus = getIndexField(data, AccountingMapFilter.status)
        const statusFilter = data[indexStatus]
        if (typeof data[indexSearch]?.config?.input?.loading === 'boolean' && data[indexSearch]?.config?.input?.loading) {
            data[indexSearch].config.input.loading = false
        }
        if (!statusFilter?.value) {
            data[indexStatus].value = statusFilter.extraData?.data?.find(item => item.code === AccountingMapStatus.mapped)
        }
        setFilters([...data])
    }

    const onFillFiltersData = () => {
        const auxFilters = [...filtersRef.current]
        const indexType = getIndexField(auxFilters, AccountingMapFilter.client)
        auxFilters[indexType].extraData.data = clientItems
        setFilters(auxFilters)
    }

    const renderFilters = useMemo(() => {
        return (
            <FormComponent
                ref={formFilterRef}
                fields={filtersRef.current}
                containerStyle={{
                    padding: 0,
                    width: '100%'
                }}
                renderBottomSubmitForm={() => <></>}
                onChangeField={onChangeFilter}
            />
        )
    }, [
        filtersRef?.current
    ])

    return {
        filtersRef,
        formFilterRef,
        renderFilters,
        onGetClientsByPrefix
    }
}