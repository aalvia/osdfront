import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { onCancelToken } from "services/call-api.helper"
import { consoleLog } from "services/console-log.helper"
import { JournalController } from "services/journal.controller"
import {
    ClientsJournalBookData,
    ClientsJournalBookResponse,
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
import { BookFilter } from '..'

export const useJournalBookFiltersHook = () => {

    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        filterSearchPlaceholder,
        filterClientPlaceholder
    } = getLabelLanguage('journal.book')

    const clientsData = useLoadingData<ClientsJournalBookResponse, ClientsJournalBookData>({ dataKey: 'data' })

    const isAdmin = hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])

    const sizes = {
        xs: isAdmin ? 6 : 12,
        sm: isAdmin ? 6 : 12,
        md: isAdmin ? 6 : 12,
        lg: isAdmin ? 6 : 12,
        xl: isAdmin ? 6 : 12,
        xxl: isAdmin ? 6 : 12,
        xxxl: isAdmin ? 4 : 12
    }

    const formFilterRef = useRef<FormComponentPropsRef>(null)

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: BookFilter.search,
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
                sizes,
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
            field: BookFilter.client,
            placeholder: filterClientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: '',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: isAdmin,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 4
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
        let items = []
        items = clientsData.existDataList() ? clientsData.getDataList().map(item => ({
            code: item.idExternalEnterprise,
            name: item.nameClient
        })) : []
        return items
    }, [
        clientsData?.dataRef?.current?.data
    ])

    useEffect(() => {
        onGetClientsJournalBook()
        return () => {
            onCancelToken(QueryContext.getClientsJournalBook)
        }
    }, [])

    useEffect(() => {
        onFillFiltersData()
    }, [
        clientItems
    ])

    const onGetClientsJournalBook = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        clientsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await JournalController.getClientsJournalBook()
        consoleLog('onGetClientsJournalBook', result)
        clientsData.setData(result)
        clientsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeFilter = (data: IFormField[]) => {
        const indexSearch = getIndexField(data, BookFilter.search)
        if (typeof data[indexSearch]?.config?.input?.loading === 'boolean' && data[indexSearch]?.config?.input?.loading) {
            data[indexSearch].config.input.loading = false
        }
        setFilters([...data])
    }

    const onFillFiltersData = () => {
        const auxFilters = [...filtersRef.current]
        const indexType = getIndexField(auxFilters, BookFilter.client)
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
        onGetClientsJournalBook
    }
}