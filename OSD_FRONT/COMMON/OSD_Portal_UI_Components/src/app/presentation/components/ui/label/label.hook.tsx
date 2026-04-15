import React, { useMemo } from "react"
import { LabelComponentProps } from "shared-types"
import { LabelStyles } from "."

export const useLabelHook = (props: LabelComponentProps) => {

    const {
        label,
        required,
        container = {},
        containerClassname = '',
        labelClassname = '',
        labelStyles = {}
    } = { ...props }

    const renderRequired = useMemo(() => {
        if (!required) return null
        return (
            <p
                className={`${LabelStyles.required}`}
                style={{ ...labelStyles }}
            >*</p>
        )
    }, [
        required
    ])

    return {
        label,
        container,
        containerClassname,
        labelClassname,
        labelStyles,
        renderRequired
    }
}