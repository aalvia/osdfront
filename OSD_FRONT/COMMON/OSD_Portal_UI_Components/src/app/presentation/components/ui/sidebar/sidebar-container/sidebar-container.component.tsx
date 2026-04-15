import { Sidebar } from 'primereact/sidebar';
import React, { forwardRef, useImperativeHandle } from 'react';
import { SidebarContainerComponentProps, SidebarContainerComponentPropsRef } from 'shared-types';
import { useSidebarContainerHook } from '.';

export const SidebarContainerComponent = forwardRef(
    (props: SidebarContainerComponentProps, ref: React.MutableRefObject<SidebarContainerComponentPropsRef>) => {
        const { header, children, containerStyle, sidebarRef, className, displayCloseButton, onChangeDisplay } =
            useSidebarContainerHook(props);

        useImperativeHandle(ref, () => ({
            onChangeDisplay: onChangeDisplay,
            alertData: sidebarRef?.current?.data,
            display: sidebarRef?.current?.display,
        }));

        return (
            <Sidebar
                draggable={false}
                visible={sidebarRef?.current?.display}
                position="right"
                onHide={onChangeDisplay}
                header={header}
                style={{ padding: 0, ...containerStyle }}
                className={className}
                showCloseIcon={displayCloseButton}
            >
                {children}
            </Sidebar>
        );
    }
);
