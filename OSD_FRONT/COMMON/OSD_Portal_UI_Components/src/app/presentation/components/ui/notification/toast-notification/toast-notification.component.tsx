import React from 'react';
import { ToastNotificationComponentProps } from 'shared-types';
import { ToastNotificationStyles, useToastNotificationHook } from '.';

export const ToastNotificationComponent = (props: ToastNotificationComponentProps) => {

    const {
        colorStatus,
        data
    } = useToastNotificationHook(props)

    return (
        <div className={ToastNotificationStyles.container}>
            <p
                className={ToastNotificationStyles.title}
                style={{
                    color: colorStatus
                }}
            >{data.title}</p>
            <p
                className={ToastNotificationStyles.subtitle}
                style={{
                    color: colorStatus
                }}
            >{data.subtitle}</p>
        </div>
    );
}