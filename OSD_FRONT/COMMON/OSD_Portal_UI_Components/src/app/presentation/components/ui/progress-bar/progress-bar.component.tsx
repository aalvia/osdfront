import { ProgressBar } from 'primereact/progressbar';
import React from 'react';
import { ProgressBarComponentProps } from 'shared-types';
import { useProgressBarHook } from '.';
export const ProgressBarComponent = (props: ProgressBarComponentProps) => {
    const { progressBarProps } = useProgressBarHook(props);

    return <ProgressBar {...progressBarProps}>{props?.children}</ProgressBar>;
};
