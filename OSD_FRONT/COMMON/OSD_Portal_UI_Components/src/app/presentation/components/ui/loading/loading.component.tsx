import { ProgressSpinner } from "primereact/progressspinner";
import React from 'react';
import { LoadingComponentProps } from 'shared-types';
import { useLoadingHook, LandingStyles } from '.';

export const LoadingComponent = (props: LoadingComponentProps) => {

    const {
        display,
        container,
        backgroundColor,
    } = useLoadingHook(props)

    if (!display) return null 

    return (
        <div
            className={`${LandingStyles.container} fadeIn`}
            style={{
                backgroundColor,
                ...container
            }}
        >
            <ProgressSpinner
                style={{ width: '50px', height: '50px' }}
                strokeWidth="5"
                animationDuration=".5s"
                className='custom-progress-spinner'
            />
        </div>
    );
}