import { useMemo } from "react"
import { AdsItemComponentProps, FileType } from "shared-types"

export const useAdsItemHook = (props: AdsItemComponentProps) => {

    const {
        item,
        onRemoveItem
    } = {...props}

    const {
        base64,
        ext,
        adsName,
        startDate,
        endDate
    } = {...item}

    const source = useMemo(() => {
        return `data:${FileType.image}/${ext};base64,${base64}`
    }, [
        item
    ])

    const onPressRemove = () => {
        onRemoveItem?.(item)
    }

    return {
        source,
        adsName,
        startDate,
        endDate,
        onPressRemove
    }
}