import React from 'react';
import { GridComponentProps } from 'shared-types';
import { GridStyles, useGridHook } from '.';

export const GridComponent = (props: GridComponentProps) => {

    const {
        items,
        containerClassname,
        contentClassname,
        container,
        content,
        renderElement
    } = useGridHook(props)

    if (items.length <= 0) return null 

    return ( 
        <div className={`${GridStyles.container} ${containerClassname}`} style={{...container}}>
            {
                items.map((item, index) => (
                    <div
                        key={`GridComponent_${item.code}_${index +1}`}
                        className={`${GridStyles.content} ${contentClassname}`}
                        style={{...content}}
                    >
                        { renderElement(item, index) }
                    </div>
                ))
            }
        </div>
    );
}