import React from 'react';
import { LoadingMessageComponentProps } from 'shared-types';
import { useLoadingMessageHook } from '.';

export const LoadingMessageComponent = (props: LoadingMessageComponentProps) => {

    const {
        renderLoading,
        renderEmpty
    } = useLoadingMessageHook(props)

    return (
        <>
            {renderLoading}
            {renderEmpty}
        </>
    )
}