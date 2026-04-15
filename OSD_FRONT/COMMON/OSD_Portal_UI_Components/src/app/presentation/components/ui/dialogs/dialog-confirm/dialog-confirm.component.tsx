import { Dialog } from 'primereact/dialog';
import React, { forwardRef, useImperativeHandle } from 'react';
import { AlertAction, AlertConfirmComponentProps, AlertConfirmComponentPropsRef } from 'shared-types';
import { DialogConfirmStyles } from '.';
import { useDialogConfirmHook } from './dialog-confirm.hook';

export const DialogConfirmComponent = forwardRef((props: AlertConfirmComponentProps, ref: React.MutableRefObject<AlertConfirmComponentPropsRef>) => {

    const {
        icon,
        header,
        body,
        subMessage,
        containerStyles,
        alertConfirmRef,
        renderActionButtons,
        paddingBottom,
        onChangeDisplay
    } = useDialogConfirmHook(props)

    useImperativeHandle(ref, () => ({
        onChangeDisplay: onChangeDisplay,
        alertData: alertConfirmRef.current?.data
    }))

    return (
        <Dialog
            visible={alertConfirmRef?.current?.display}
            style={alertConfirmRef?.current?.data?.extraData?.style}
            className={`custom-dialog ${alertConfirmRef?.current?.data?.extraData?.className ?? 'custom-dialog-width'}`}
            onHide={() => onChangeDisplay(false, null, AlertAction.cancel)}
            draggable={false}
            contentClassName={alertConfirmRef?.current?.data?.extraData?.contentClassName}
            closeOnEscape={!!alertConfirmRef?.current?.data?.extraData?.closeable}
            dismissableMask={!!alertConfirmRef?.current?.data?.extraData?.closeable}
            modal
            maximizable={!!alertConfirmRef?.current?.data?.extraData?.maximizable}
            closable={!!alertConfirmRef?.current?.data?.extraData?.enableClose}
            header={<></>}
        >
            <div className={DialogConfirmStyles.container} style={{ paddingBottom, ...containerStyles }}>
                { icon }
                { header }
                { body }
                { subMessage }
            </div>
            { renderActionButtons }
        </Dialog>
    )
})