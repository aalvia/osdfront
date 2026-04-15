import React from 'react'
import { LabelComponentProps } from 'shared-types';
import { LabelStyles, useLabelHook } from '.';
import { TextEllipsisComponent } from '../text';

export const LabelComponent = (props: LabelComponentProps) => {

    const {
        label,
        container,
        containerClassname,
        labelStyles,
        renderRequired
    } = useLabelHook(props)

    if (label?.trim?.()?.length > 0) {
        return ( 
            <div
                className={`${LabelStyles.container} ${containerClassname}`}
                style={{
                    ...container,
                    display: 'flex',
                    flexDirection: 'row'
                }}
            >
                { renderRequired }
                <TextEllipsisComponent
                    text={label}
                    textStyle={{...labelStyles}}
                />
            </div>
        );
    }

    return null
    
}