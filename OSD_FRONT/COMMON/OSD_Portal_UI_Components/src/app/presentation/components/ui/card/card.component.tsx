import React from 'react'
import { CardStyles, useCardHook } from '.';
import { CardComponentProps } from 'shared-types';

export const CardComponent = (props: CardComponentProps) => {

    const {
        children,
        className,
        container,
        shadowContentClass
    } = useCardHook(props)

    return ( 
        <div className={`${shadowContentClass} ${className} ${CardStyles.container}`} style={{...container}} >
            { children }
        </div>
    );
}