import React from 'react'
import { useImageHook } from '.';
import { ImageComponentProps } from 'shared-types';

export const ImageComponent = (props: ImageComponentProps) => {

    const {
        container,
        renderImage
    } = useImageHook(props)

    return ( 
        <div
            style={{...container}}
        >
            { renderImage }
        </div>
    );
}