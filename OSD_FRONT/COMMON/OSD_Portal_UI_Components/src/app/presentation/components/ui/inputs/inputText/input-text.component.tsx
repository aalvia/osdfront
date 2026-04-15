import { IconField } from 'primereact/iconfield';
import React from 'react';
import { InputIconPosition, InputTextComponentProps } from 'shared-types';
import { useInputTextHook } from '.';

export const InputTextComponent = (props: InputTextComponentProps) => {

    const {
        inputFieldRef,
        iconPosition,
        renderIcon,
        renderComponent
    } = useInputTextHook(props)

    if (!inputFieldRef?.current?.field) {
        return null
    }

    if (inputFieldRef?.current?.config?.input?.enableIconInput) {
        return (
            <IconField iconPosition={iconPosition}>
                {renderIcon(InputIconPosition.left)}
                { renderComponent }
                {renderIcon(InputIconPosition.right)}
            </IconField>

        )
    }

    return renderComponent
}