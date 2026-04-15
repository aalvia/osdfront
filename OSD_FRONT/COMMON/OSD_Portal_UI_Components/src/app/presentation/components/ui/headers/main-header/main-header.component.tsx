import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { MainHeaderComponentProps } from 'shared-types';
import { colors } from '../../../../../domain';
import { useMainHeaderHook } from './main-header.hook';

export const MainHeaderComponent = (props: MainHeaderComponentProps) => {

    const {
        renderStartContent,
        renderEndContent,
        renderAlert,
        alertFactor,
        alertMarketing
    } = useMainHeaderHook(props)

    return (
        <>
            <Toolbar
                start={renderStartContent}
                end={renderEndContent}
                style={{
                    backgroundColor: colors.whiteBack
                }}
            />
            { renderAlert }
            { alertFactor.renderAlert }
            { alertMarketing.renderAlert }
        </>
    );
}