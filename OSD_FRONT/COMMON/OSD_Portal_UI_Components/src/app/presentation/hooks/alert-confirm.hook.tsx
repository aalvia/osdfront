import React, { useMemo, useRef } from 'react'
import { AlertAction, AlertConfirmComponentPropsRef, AlertConfirmHook, AlertData, AlertDataActions } from 'shared-types'
import { DialogConfirmComponent } from '../components/ui'

export const useAlertConfirmHook = (props?: AlertConfirmHook): AlertDataActions => {

    const {
        onClose
    } = { ...props }

    const alertRef = useRef<AlertConfirmComponentPropsRef>(null)

    const onChangeDisplay = (visible = false, data: AlertData = null, action?: AlertAction) => {
        alertRef?.current?.onChangeDisplay?.(visible, data, action)
    }

    const onGetAlertData = () => {
        return alertRef?.current?.alertData
    }

    const renderAlert = useMemo(() => {
        return (
            <DialogConfirmComponent
                ref={alertRef}
                onClose={onClose}
            />
        )
    }, [
        alertRef?.current
    ])



    return {
        renderAlert,
        onChangeDisplay,
        onGetAlertData
    }
}