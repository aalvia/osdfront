import { useCallback, useContext } from "react"
import { AccountingMapAccountItemComponentProps } from "shared-types"
import { DictionaryContext } from "../../../../providers"

export const useAccountingMapAccountItemHook = (props: AccountingMapAccountItemComponentProps) => {

    const {
        item
    } = {...props}

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        sourceAccountLabel,
        parentAccountLabel,
        childAccountLabel,
        gchildAccountLabel
    } = getLabelLanguage('journal.accountingMap.items')

    const getAccountLabel = useCallback((key) => {
        return item?.extraData?.[key] ?? '-'
    }, [
        item
    ])

    return {
        sourceAccountLabel,
        parentAccountLabel,
        childAccountLabel,
        gchildAccountLabel,
        getAccountLabel
    }
}