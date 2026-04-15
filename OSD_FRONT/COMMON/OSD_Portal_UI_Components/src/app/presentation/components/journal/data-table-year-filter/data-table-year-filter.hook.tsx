import { useContext, useEffect, useState } from "react"
import { CalendarViewType, DataTableYearFilterComponentProps, FieldValidationType, IFormField, TypeFormField } from "shared-types"
import { DictionaryContext } from "../../../providers"
import { getMinAndMaxDate } from "../../../../application"

enum Filter {
    filter = 'filter'
}

export const useDataTableYearFilterHook = (props: DataTableYearFilterComponentProps) => {
    const {
        filter = {} as IFormField,
        onChangeValue
    } = { ...props }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        filterYearLabel,
        filterYearPlaceholder,
        filterYearHint
    } = getLabelLanguage('uiComponents.dataTable')

    const { minDate, maxDate } = getMinAndMaxDate();

    const [field, setField] = useState<IFormField>(filter.field ? {...filter} :
        {
            field: Filter.filter,
            label: filterYearLabel,
            placeholder: filterYearPlaceholder,
            type: TypeFormField.calendar,
            value: null,
            hint: filterYearHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                calendar: {
                    view: CalendarViewType.year,
                    minDate,
                    maxDate,
                    showIcon: false,
                    showButtonBar: true
                }
            }
        }
    )

    useEffect(() => {
        setField({
            ...field,
            ...filter
        })
    }, [])

    const onChangeFieldValue = (fieldData: IFormField) => {
        let auxField = { ...fieldData }
        onChangeValue?.(auxField.value)
        setField(auxField)
    }

    return {
        field,
        onChangeFieldValue
    }
}