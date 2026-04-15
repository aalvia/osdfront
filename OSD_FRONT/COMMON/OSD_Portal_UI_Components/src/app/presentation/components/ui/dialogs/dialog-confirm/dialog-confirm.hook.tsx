import React, { useCallback, useContext, useMemo, useRef, useState } from 'react'
import { Alert, AlertAction, AlertConfirmComponentProps, AlertData, ElementIteration } from "shared-types"
import { DialogConfirmStyles } from '.'
import { DictionaryContext } from "../../../../providers"
import { ButtonComponent } from '../../buttons'

export const useDialogConfirmHook = (props: AlertConfirmComponentProps) => {

    const {
        onClose
    } = {...props}

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        title,
        cancelTextButton,
        confirmTextButton
    } = getLabelLanguage('uiComponents.dialogs.dialogConfirm')

    const [alertConfirm, setAlertConfirm] = useState<Alert>(null)
    const alertConfirmRef = useRef<Alert>(null)
    alertConfirmRef.current = alertConfirm

    const onChangeDisplay = useCallback((visible = false, data: AlertData = null, action?: AlertAction) => {
        if (alertConfirmRef?.current?.display !== visible) {
            let auxAlertConfirm = { ...alertConfirmRef.current };
            auxAlertConfirm.display = visible;
            auxAlertConfirm.data = data;
            setAlertConfirm(auxAlertConfirm);
            if (!visible && action && action !== AlertAction.close) {
                setTimeout(() => {
                    onClose?.(action, auxAlertConfirm.data)
                }, 300);
            }
        }
    }, [
        alertConfirmRef?.current?.display
    ])

    const onPressButton = (action: AlertAction) => {
        onChangeDisplay(false, alertConfirmRef?.current?.data, action)
    }

    const colorClassName = useMemo(() => {
        return alertConfirmRef?.current?.data?.extraData?.colorClassName ?? 'primary'
    }, [
        alertConfirmRef?.current?.data?.extraData?.colorClassName
    ])

    const icon = useMemo(() => {
        if (!alertConfirmRef?.current?.data?.icon) return null 
        return <div className={DialogConfirmStyles.content} style={{ marginBottom: '1rem' }}>{alertConfirmRef.current.data.icon}</div>
    }, [
        alertConfirmRef?.current?.data?.icon
    ])

    const header = useMemo(() => {
        let auxTitle: React.ReactNode | string = alertConfirmRef?.current?.data?.title ?? title
        if (typeof alertConfirmRef?.current?.data?.title === 'string') {
            auxTitle = <div className={DialogConfirmStyles.content} style={alertConfirmRef?.current?.data?.extraData?.headerStyle}><strong className={DialogConfirmStyles.title}>{auxTitle}</strong></div>
        }
        return auxTitle
    }, [
        alertConfirmRef?.current?.data?.title
    ])

    const body = useMemo(() => { 
        let auxBody: React.ReactNode | string = alertConfirmRef?.current?.data?.message
        if (typeof alertConfirmRef?.current?.data?.message === 'string') {
            auxBody = <div className={DialogConfirmStyles.content}><p className={DialogConfirmStyles.message} dangerouslySetInnerHTML={{ __html: alertConfirmRef.current.data.message }}/></div>
        }
        return auxBody
    }, [
        alertConfirmRef?.current?.data?.message
    ])

    const subMessage = useMemo(() => {
        let auxSubMessage: React.ReactNode | string = alertConfirmRef?.current?.data?.subMessage
        if (typeof alertConfirmRef?.current?.data?.subMessage === 'string') {
            auxSubMessage = <div className={DialogConfirmStyles.content}><p className={DialogConfirmStyles.message} dangerouslySetInnerHTML={{ __html: alertConfirmRef.current.data.subMessage }}/></div>
        }
        return auxSubMessage
    }, [
        alertConfirmRef?.current?.data?.subMessage
    ])

    const textCancel = useMemo(() => {
        return alertConfirmRef?.current?.data?.textCancel ?? cancelTextButton
    }, [
        alertConfirmRef?.current?.data?.textCancel
    ])

    const textConfirm = useMemo(() => {
        return alertConfirmRef?.current?.data?.textConfirm ?? confirmTextButton
    }, [
        alertConfirmRef?.current?.data?.textConfirm
    ])

    const renderActionButtons = useMemo(() => {
        if (alertConfirmRef?.current?.data?.extraData?.renderAction) {
            return alertConfirmRef.current.data.extraData.renderAction?.()
        }
        if (!alertConfirmRef?.current?.display) return null;
        const enableCancel = typeof alertConfirmRef?.current?.data?.extraData?.enableCancel === 'boolean' ? alertConfirmRef.current.data.extraData.enableCancel : true
        const enableConfirm = typeof alertConfirmRef?.current?.data?.extraData?.enableConfirm === 'boolean' ? alertConfirmRef.current.data.extraData.enableConfirm : true

        let items: ElementIteration[] = [
            {
                code: AlertAction.cancel,
                name: textCancel,
                active: enableCancel,
                extraData: {
                    className: `btn-${colorClassName}-fill`,
                    outline: true
                }
            },
            {
                code: AlertAction.confirm,
                name: textConfirm,
                active: enableConfirm,
                extraData: {
                    className: `btn-${colorClassName}`
                }
            }
        ]
        items = items.filter(b => b?.active)
        if (items.length <= 0) return null
        return (
            <div style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                marginTop: 'auto',
                display: 'flex',
                padding: 15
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
        textCancel,
        textConfirm,
        colorClassName,
        alertConfirmRef?.current
    ])

    const renderCloseButton = useMemo(() => {
        if (!alertConfirmRef?.current?.data?.extraData?.enableClose) return null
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
                    right: 5,
                    zIndex: 1
                }}
                onPressButton={() => onPressButton(AlertAction.close)}
            />
        )
    }, [
        alertConfirmRef?.current,
        onClose
    ])

    const paddingBottom = useMemo(() => {
        return !!renderActionButtons ? 0 : '1rem'
    }, [
        !!renderActionButtons
    ])

    const containerStyles = useMemo(() => {
        return alertConfirmRef?.current?.data?.containerStyles ?? {}
    }, [
        alertConfirmRef?.current?.data?.containerStyles
    ])

    return {
        icon,
        header,
        body,
        subMessage,
        containerStyles,
        alertConfirmRef,
        renderActionButtons,
        renderCloseButton,
        paddingBottom,
        onChangeDisplay
    }
}