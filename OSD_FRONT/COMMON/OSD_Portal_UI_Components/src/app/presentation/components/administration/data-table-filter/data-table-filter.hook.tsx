import { consoleLog, JournalController, SecurityController } from "library-generic"
import { useContext, useEffect, useRef, useState } from "react"
import {
    ClientPrefix,
    ClientPrefixData,
    ClientPrefixResponse,
    DataTableFilterComponentProps,
    ElementIteration,
    FieldValidationType,
    IFormField,
    TypeFormField,
    TypeLoading
} from "shared-types"
import { useLoadingData } from "../../../hooks"
import { DictionaryContext } from "../../../providers"

enum Filter {
    filter = 'filter'
}

export const useDataTableFilterHook = (props: DataTableFilterComponentProps) => {

    const {
        prefix,
        filter = {},
        onChangeValue
    } = { ...props }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        filterLabel,
        filterPlaceholder,
        filterHint
    } = getLabelLanguage('uiComponents.dataTable')

    const findData = useLoadingData<ClientPrefixResponse, ClientPrefixData>({ dataKey: 'data' })

    const [field, setField] = useState<IFormField>(
        {
            field: Filter.filter,
            label: filterLabel,
            placeholder: filterPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: filterHint,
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
    )
    const fieldRef = useRef<IFormField>(null)
    fieldRef.current = field

    useEffect(() => {
        setField({
            ...fieldRef.current,
            ...filter
        })
    }, [])

    useEffect(() => {
        onGetClientsByPrefix()
    }, [])

    useEffect(() => {
        onFillData()
    }, [
        findData?.dataRef?.current?.data
    ])

    const onFillData = () => {
        let auxField = { ...fieldRef.current }
        const items: ElementIteration[] = findData?.existDataList() ? findData.getDataList().map(item => ({
            code: item.idExternalEnterprise,
            name: item.name
        })) : []
        auxField.extraData.data = items
        setField(auxField)
    }

    const onGetClientsByPrefix = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        let result = null;
        if (prefix === ClientPrefix.journal) {
            result = await JournalController.getClientsWithJournal()
            consoleLog('onGetClientsWithJournal', result)
        } else {
            result = await SecurityController.getClientsByPrefix({ prefix })
            consoleLog('onGetClientsByPrefix', result)
        }
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeFieldValue = (field: IFormField) => {
        const auxField = { ...field }
        onChangeValue?.(auxField.value)
        setField(auxField)
    }

    return {
        fieldRef,
        onChangeFieldValue
    }
}