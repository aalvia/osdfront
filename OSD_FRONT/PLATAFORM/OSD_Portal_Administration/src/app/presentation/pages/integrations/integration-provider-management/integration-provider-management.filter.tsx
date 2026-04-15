import React, { useContext, useMemo, useRef, useState } from "react"
import {
    FieldValidationType,
    FormComponentPropsRef,
    IconFamily,
    IFormField,
    InputIconPosition,
    TypeFormField
} from "shared-types"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { FormComponent } from "ui_components/form.component"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { IntegrationProviderFilter } from '.'

export const useIntegrationProviderManagementFiltersHook = () => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        filterSearchPlaceholder,
        filterStatusPlaceholder
    } = getLabelLanguage('administration.integrationProviderManagement.filter')

    const {
        statusItems
    } = getLabelLanguage('others')

    const formFilterRef = useRef<FormComponentPropsRef>(null)

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: IntegrationProviderFilter.search,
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
            field: IntegrationProviderFilter.status,
            placeholder: filterStatusPlaceholder,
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
            },
            extraData: {
                data: statusItems
            }
        },
    ])
    const filtersRef = useRef<IFormField[]>([])
    filtersRef.current = filters

    const onChangeFilter = (data: IFormField[]) => {
        const indexSearch = getIndexField(data, IntegrationProviderFilter.search)
        if (typeof data[indexSearch]?.config?.input?.loading === 'boolean' && data[indexSearch]?.config?.input?.loading) {
            data[indexSearch].config.input.loading = false
        }
        setFilters([...data])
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