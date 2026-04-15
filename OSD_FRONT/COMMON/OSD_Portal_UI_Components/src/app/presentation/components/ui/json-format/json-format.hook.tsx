import React, { useMemo } from "react";
import { JsonFormatComponentProps } from "shared-types";
import { parseJson, truncateLongValues } from "../../../../application";
import { JsonFormatStyles } from ".";

export const useJsonFormatHook = (props: JsonFormatComponentProps) => {

    const {
        data,
        title
    } = { ...props }

    const jsonObject = useMemo(() => {
        const parsedData = parseJson(data)
        const truncatedData = truncateLongValues(parsedData, 256);
        return truncatedData
    }, [
        data
    ])

    const renderTitle = useMemo(() => {
        if (title?.trim?.()?.length > 0) {
            return (
                <div className={JsonFormatStyles.title}>
                    <strong>{title}</strong>
                </div>
            )
        }
        return null
    }, [
        title
    ])

    return {
        jsonObject,
        renderTitle
    }

}