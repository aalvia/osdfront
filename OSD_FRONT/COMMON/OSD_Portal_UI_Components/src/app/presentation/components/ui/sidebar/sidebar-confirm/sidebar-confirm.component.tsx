import { Sidebar } from 'primereact/sidebar';
import React, { forwardRef, useImperativeHandle } from 'react';
import { SidebarConfirmComponentProps, SidebarConfirmComponentPropsRef } from 'shared-types';
import { useSidebarConfirmHook } from './sidebar-confirm.hook';

export const SidebarConfirmComponent = forwardRef(
    (props: SidebarConfirmComponentProps, ref: React.MutableRefObject<SidebarConfirmComponentPropsRef>) => {
        const { header, content, containerStyle, sidebarConfirmRef, className, onChangeDisplay } =
            useSidebarConfirmHook(props);

        useImperativeHandle(ref, () => ({
            onChangeDisplay: onChangeDisplay,
            alertData: sidebarConfirmRef?.current?.data,
        }));

        return (
            <Sidebar
                draggable={false}
                visible={sidebarConfirmRef?.current?.display}
                position="right"
                onHide={onChangeDisplay}
                header={header}
                style={{ padding: 0, ...containerStyle }}
                className={className}
            >
                {content}
            </Sidebar>
        );
    }
);
