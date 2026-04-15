import React, { useCallback, useContext, useMemo, useRef, useState } from 'react'
import { Alert, AlertAction, AlertAcceptComponentProps, AlertData, ElementIteration } from "shared-types"
import { DialogAcceptStyles } from '.'
import { DictionaryContext } from "../../../../providers"
import { ButtonComponent } from '../../buttons'

export const useDialogAcceptHook = (props: AlertAcceptComponentProps) => {

    const {
        containerStyle = {},
        onClose,
        displayCloseButton = true
    } = {...props}

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        title,
        acceptTextButton
    } = getLabelLanguage('uiComponents.dialogs.dialogAccept')

    const [alertAccept, setAlertAccept] = useState<Alert>(null)
    const alertAcceptRef = useRef<Alert>(null)
    alertAcceptRef.current = alertAccept

    const onChangeDisplay = useCallback((visible = false, data: AlertData = null, action?: AlertAction) => {
        if (alertAcceptRef?.current?.display !== visible) {
            let auxAlertAccept = { ...alertAcceptRef.current };
            auxAlertAccept.display = visible;
            auxAlertAccept.data = data;
            setAlertAccept(auxAlertAccept);
            if (!visible && action && action !== AlertAction.cancel) onClose?.(action, auxAlertAccept.data)
        }
    }, [
        alertAcceptRef?.current?.display
    ])

    const onPressButton = (action: AlertAction) => {
        onChangeDisplay(false, alertAcceptRef?.current?.data, action)
    }

    const colorClassName = useMemo(() => {
        return alertAcceptRef?.current?.data?.extraData?.colorClassName ?? 'primary'
    }, [
        alertAcceptRef?.current?.data?.extraData?.colorClassName
    ])

    const icon = useMemo(() => {
        if (!alertAcceptRef?.current?.data?.icon) return null 
        return <div className={DialogAcceptStyles.container}>{alertAcceptRef.current.data.icon}</div>
    }, [
        alertAcceptRef?.current?.data?.icon
    ])

    const header = useMemo(() => {
        let auxTitle: React.ReactNode | string = alertAcceptRef?.current?.data?.title ?? title
        if (typeof alertAcceptRef?.current?.data?.message === 'string') {
            auxTitle = <div className={DialogAcceptStyles.container}><strong className={DialogAcceptStyles.title}>{auxTitle}</strong></div>
        }
        return auxTitle
    }, [
        alertAcceptRef?.current?.data?.title
    ])

    const body = useMemo(() => {
        let auxBody: React.ReactNode | string = alertAcceptRef?.current?.data?.message
        if (typeof alertAcceptRef?.current?.data?.message === 'string') {
            auxBody = <div className={DialogAcceptStyles.container}><p className={DialogAcceptStyles.message}>{alertAcceptRef.current.data.message}</p></div>
        }
        return auxBody
    }, [
        alertAcceptRef?.current?.data?.message
    ])

    const textConfirm = useMemo(() => {
        return alertAcceptRef?.current?.data?.textCancel ?? acceptTextButton
    }, [
        alertAcceptRef?.current?.data?.textConfirm
    ])

    const renderActionButtons = useMemo(() => {
        let items: ElementIteration[] = [
            {
                code: AlertAction.confirm,
                name: textConfirm,
                active: true,
                extraData: {
                    className: `btn-${colorClassName}`
                }
            }
        ]
        items = items.filter(b => b?.active)
        return (
            <div style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginTop: 15,
                display: 'flex'
            }}>
                {
                    items.map((item, index) => (
                        <ButtonComponent
                            key={`renderButtons_${item.code}_${index + 1}`}
                            textButton={item.name}
                            rounded={false}
                            outlined={item?.extraData?.outline}
                            className={item.extraData.className}
                            container={{
                                marginLeft: 10,
                                marginRight: 10,
                                borderRadius: 4
                            }}
                            onPressButton={() => onPressButton(item.code as AlertAction)}
                        />
                    ))
                }
            </div>
        )
    },[
        textConfirm,
        colorClassName
    ])

    const renderCloseButton = useMemo(() => {
        if (!displayCloseButton) return null 
        return (
            <ButtonComponent
                icon='pi pi-times'
                className='btn-white btn-icon'
                container={{
                    padding: 8,
                    paddingLeft: 12,
                    paddingRight: 12,
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    position: 'absolute',
                    top: 5,
                    right: 5
                }}
                onPressButton={() => onPressButton(AlertAction.close)}
            />
        )
    }, [
        alertAcceptRef?.current,
        onClose,
        displayCloseButton
    ])

    return {
        icon,
        header,
        body,
        containerStyle,
        alertAcceptRef,
        renderActionButtons,
        renderCloseButton,
        onChangeDisplay
    }
}