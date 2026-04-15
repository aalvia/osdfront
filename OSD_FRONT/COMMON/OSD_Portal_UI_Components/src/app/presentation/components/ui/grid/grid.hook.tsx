import React, { useCallback } from "react"
import { ElementIteration, GridComponentProps } from "shared-types"

export const useGridHook = (props: GridComponentProps) => {

    const {
        items = [],
        containerClassname = '',
        contentClassname = '',
        container = {},
        content = {},
        renderItem
    } = { ...props }

    const renderElement = useCallback((item: ElementIteration, index?: number) => {
        if (renderItem) return renderItem?.(item, index)
        return (
            <div>{item.code}</div>
        )
    }, [
        items,
        renderItem
    ])

    return {
        items,
        containerClassname,
        contentClassname,
        container,
        content,
        renderElement
    }
}