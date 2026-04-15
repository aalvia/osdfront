import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { AnalyticsController } from "services/analytics.controller"
import { onCancelGetOrthodonticTreatmentClients } from "services/analytics.use-cases"
import {
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    OrthodonticTreatmentClientsData,
    OrthodonticTreatmentClientsResponse,
    IconFamily,
    IFormField,
    InputIconPosition,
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
import { OrthodonticTreatmentFilter } from "./orthodontic-treatment-management.enum"
import { consoleLog } from "services/console-log.helper"

export const useOrthodonticTreatmentFilterHook = () => {

    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        filterSearchPlaceholder,
        filterClientPlaceholder
    } = getLabelLanguage('analytics.orthodonticTreatment.filter')

    const clientsData = useLoadingData<OrthodonticTreatmentClientsResponse, OrthodonticTreatmentClientsData>({ dataKey: 'data' })

    const formFilterRef = useRef<FormComponentPropsRef>(null)

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: OrthodonticTreatmentFilter.search,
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
            field: OrthodonticTreatmentFilter.client,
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

    const clientItems: ElementIteration[] = useMemo(() => {
        return clientsData.existDataList() ? clientsData.getDataList().map(item => ({
            code: item.idExternalEnterprise,
            name: item.name
        })) : null
    }, [
        clientsData?.dataRef?.current?.data
    ])

    useEffect(() => {
        onGetOrthodonticTreatmentClients()
        return () => {
            onCancelGetOrthodonticTreatmentClients()
        }
    }, [])

    useEffect(() => {
        onFillFiltersData()
    }, [
        clientItems
    ])

    const onGetOrthodonticTreatmentClients = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        clientsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await AnalyticsController.getOrthodonticTreatmentClients()
        consoleLog('onGetOrthodonticTreatmentClients', result)
        clientsData.setData(result)
        clientsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }
    const onChangeFilter = (data: IFormField[]) => {
        console.log(data)
        const indexSearch = getIndexField(data, OrthodonticTreatmentFilter.search)
        console.log(indexSearch)
        if (typeof data[indexSearch]?.config?.input?.loading === 'boolean' && data[indexSearch]?.config?.input?.loading) {
            data[indexSearch].config.input.loading = false
        }
        setFilters([...data])
    }

    const onFillFiltersData = () => {
        const auxFilters = [...filtersRef.current]
        const indexType = getIndexField(auxFilters, OrthodonticTreatmentFilter.client)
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
        renderFilters
    }

}