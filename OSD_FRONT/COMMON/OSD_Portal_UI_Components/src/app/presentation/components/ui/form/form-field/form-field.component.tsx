import React from 'react'
import { TooltipComponent } from "../../tooltip"
import { useFormFieldHook } from '.'
import { FormFieldComponentProps } from 'shared-types'

export const FormFieldComponent = (props: FormFieldComponentProps) => {

    const {
        field,
        renderComponent
    } = useFormFieldHook(props)

    if (field?.tooltip?.trim?.().length > 0) {
        return (
            <TooltipComponent content={field.tooltip}>
                { renderComponent() }
            </TooltipComponent>
        )
    }

    return renderComponent()

}