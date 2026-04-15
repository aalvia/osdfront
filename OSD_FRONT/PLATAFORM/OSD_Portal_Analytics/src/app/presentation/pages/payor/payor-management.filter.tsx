import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { AnalyticsController } from "services/analytics.controller"
import { onCancelGetAllOsdPayorsTypes, onCancelGetPayorClients } from "services/analytics.use-cases"
import { consoleLog } from "services/console-log.helper"
import {
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    IconFamily,
    IFormField,
    InputIconPosition,
    PayorClientsData,
    PayorClientsResponse,
    PayorTypeData,
    PayorTypesResponse,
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
import { PayorFilter } from "./payor-management.enum"

export const usePayorFiltersHook = () => {
    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        filterSearchPlaceholder,
        filterClientPlaceholder,
        filterPayorsPlaceholder
    } = getLabelLanguage('analytics.payor.filter')



    const clientsData = useLoadingData<PayorClientsResponse, PayorClientsData>({ dataKey: 'data' })
    const payorsTypesData = useLoadingData<PayorTypesResponse, PayorTypeData>({ dataKey: 'data' })

    const formFilterRef = useRef<FormComponentPropsRef>(null)

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: PayorFilter.search,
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

            },

        },
        {
            field: PayorFilter.client,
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
        },
        {
            field: PayorFilter.payorsType,
            placeholder: filterPayorsPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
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
                data: []
            }
        }
    ])

    const filtersRef = useRef<IFormField[]>([])
    filtersRef.current = filters

    const clientItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = [];
        if (clientsData?.dataRef?.current) {
            items = clientsData.existDataList() ? clientsData.getDataList().map(item => ({
                code: item.idExternalEnterprise,
                name: item.name
            })) : null
        }
        return items
    }, [
        clientsData?.dataRef?.current
    ])

    const payorsItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = [];
        if (payorsTypesData?.dataRef?.current) {
            items = payorsTypesData.existDataList() ? payorsTypesData.getDataList().map(item => ({
                code: item.osdPayor,
                name: item.osdPayor
            })) : []
        }
        items.unshift({
            code: '-',
            name: 'Without Group'
        })
        return items
    }, [
        payorsTypesData?.dataRef?.current
    ])

    

    useEffect(() => {
        onGetPayorClients()
        onGetPayorsTypes()
        return () => {
            onCancelGetPayorClients()
            onCancelGetAllOsdPayorsTypes()
        }
    }, [])

    useEffect(() => {
        onFillFiltersData()
    }, [
        clientItems,
        payorsItems
    ])

    const onGetPayorClients = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        clientsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await AnalyticsController.getPayorClients()
        consoleLog('onGetPayorClients', result)
        clientsData.setData(result)
        clientsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetPayorsTypes = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        payorsTypesData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await AnalyticsController.getAllOsdPayorsTypes()
        consoleLog('onGetPayorsTypes', result)
        payorsTypesData.setData(result)
        payorsTypesData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeFilter = (data: IFormField[]) => {
        const indexSearch = getIndexField(data, PayorFilter.search)
        if (typeof data[indexSearch]?.config?.input?.loading === 'boolean' && data[indexSearch]?.config?.input?.loading) {
            data[indexSearch].config.input.loading = false
        }
        setFilters([...data])
    }

    const onFillFiltersData = () => {
        const auxFilters = [...filtersRef.current]
        const indexType = getIndexField(auxFilters, PayorFilter.client)
        const indexPayorsTypes = getIndexField(auxFilters, PayorFilter.payorsType)
        auxFilters[indexType].extraData.data = clientItems
        auxFilters[indexPayorsTypes].extraData.data = payorsItems

        const otherItem = payorsItems.find(item => item.name.toLowerCase() === 'other')
        if (otherItem && !auxFilters[indexPayorsTypes]?.value) {
            auxFilters[indexPayorsTypes].value = otherItem
        }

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
        onGetPayorsTypes
    }

}