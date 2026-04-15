import React, { useCallback, useRef, useState } from 'react';
import { AlertAction, AlertData, SidebarConfirmComponentPropsRef, SidebarConfirmHook } from 'shared-types';
import { SidebarConfirmComponent } from '../components/ui';

export const useSidebarContentHook = (props?: SidebarConfirmHook) => {
    const { onClose } = { ...props };

    const sidebarRef = useRef<SidebarConfirmComponentPropsRef>(null);

    const [display, setDisplay] = useState(false);
    const displayRef = useRef(false);
    displayRef.current = display;

    const onChangeDisplay = (visible = false, data: AlertData = null) => {
        setDisplay(visible);
        sidebarRef?.current?.onChangeDisplay?.(visible, data);
    };

    const onChangeClose = (action?: AlertAction, data?: Record<string, any>) => {
        setDisplay(false);
        onClose(action, data);
    };

    const renderSidebarConfirm = useCallback(
        (content?: React.ReactNode, className?: string) => {
            return (
                <SidebarConfirmComponent ref={sidebarRef} onClose={onChangeClose} content={content} className={className} />
            );
        },
        [sidebarRef?.current]
    );

    return {
        renderSidebarConfirm,
        onChangeDisplay,
        displayRef,
    };
};
