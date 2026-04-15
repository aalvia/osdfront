import { Steps } from 'primereact/steps';
import React from 'react';
import { StepperComponentProps } from 'shared-types';
import { useStepperHook } from '.';


export const StepperComponent = (props: StepperComponentProps) => {

    const {
        disabled,
        items,
        activeIndexRef,
        container,
        setActiveIndex
    } = useStepperHook(props)

    return (
        <Steps
            model={items}
            activeIndex={activeIndexRef.current}
            readOnly={disabled}
            style={{ ...container }}
        />
    );
}