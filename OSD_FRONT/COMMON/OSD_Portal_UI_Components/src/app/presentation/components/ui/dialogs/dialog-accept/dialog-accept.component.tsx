import { Dialog } from 'primereact/dialog';
import React, { forwardRef, useImperativeHandle } from 'react';
import { AlertAcceptComponentProps, AlertAcceptComponentPropsRef } from 'shared-types';
import { useDialogAcceptHook } from './dialog-accept.hook';

export const DialogAcceptComponent = forwardRef((props: AlertAcceptComponentProps, ref: React.MutableRefObject<AlertAcceptComponentPropsRef>) => {

    const {
        icon,
        header,
        body,
        alertAcceptRef,
        renderActionButtons,
        renderCloseButton,
        onChangeDisplay
    } = useDialogAcceptHook(props)

    useImperativeHandle(ref, () => ({
        onChangeDisplay: onChangeDisplay
    }))

    return (
        <Dialog
            visible={alertAcceptRef?.current?.display}
            style={{ width: '50vw' }}
            className='custom-dialog'
            onHide={onChangeDisplay}
            draggable={false}
            headerStyle={{ display: 'none' }}
            closeOnEscape={!!alertAcceptRef?.current?.data?.extraData?.closeable}
            dismissableMask={!!alertAcceptRef?.current?.data?.extraData?.closeable}
            modal
        >
            { renderCloseButton }
            { icon }
            { header }
            { body }
            { renderActionButtons }
        </Dialog>
    )
})