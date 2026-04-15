import React from 'react';
import { HintComponentProps } from 'shared-types';
import { HintStyles, useHintHook } from '.';

export const HintComponent = (props: HintComponentProps) => {
    

    const {
        hint,
        tintColor,
        hintTextStyle,
        valid,
        dirty,
        required
    } = useHintHook(props)

    if (hint?.trim?.()?.length > 0 && !valid && dirty && required) {
        return <span style={{...hintTextStyle, color: tintColor, fontSize: 10}} className={HintStyles.hint}>{hint}</span>
    }
    return null
}