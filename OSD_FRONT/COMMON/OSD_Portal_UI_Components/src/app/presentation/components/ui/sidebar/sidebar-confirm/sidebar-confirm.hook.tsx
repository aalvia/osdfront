import React, { useCallback, useContext, useMemo, useRef, useState } from 'react'
import { Alert, AlertAction, AlertData, ElementIteration, SidebarConfirmComponentProps } from "shared-types"
import { SidebarConfirmStyles } from '.'
import { DictionaryContext } from "../../../../providers"
import { ButtonComponent } from '../../buttons'

export const useSidebarConfirmHook = (props: SidebarConfirmComponentProps) => {

    const {
        containerStyle = {},
        onClose,
        content,
        className
    } = { ...props }

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        title,
        cancelTextButton,
        confirmTextButton
    } = getLabelLanguage('uiComponents.sidebars.sidebarConfirm')

    const [sidebarConfirm, setSidebarConfirm] = useState<Alert>(null)
    const sidebarConfirmRef = useRef<Alert>(null)
    sidebarConfirmRef.current = sidebarConfirm

    const onChangeDisplay = useCallback((visible = false, data: AlertData = null, action?: AlertAction) => {
        let auxSidebarConfirm = { ...sidebarConfirmRef.current };
        auxSidebarConfirm.data = data;
        if (sidebarConfirmRef?.current?.display !== visible) {
            auxSidebarConfirm.display = visible;
            if (!visible && !action) {
                setTimeout(() => {
                    onClose?.(action, auxSidebarConfirm.data)
                }, 300);
            }
        }
        setSidebarConfirm(auxSidebarConfirm);
    }, [
        sidebarConfirmRef?.current?.display
    ])

    const onPressButton = (action: AlertAction) => {
        onChangeDisplay(false, sidebarConfirmRef?.current?.data, action)
    }

    const colorClassName = useMemo(() => {
        return sidebarConfirmRef?.current?.data?.extraData?.colorClassName ?? 'primary'
    }, [
        sidebarConfirmRef?.current?.data?.extraData?.colorClassName
    ])

    const icon = useMemo(() => {
        if (!sidebarConfirmRef?.current?.data?.icon) return null
        return <div className={SidebarConfirmStyles.container}>{sidebarConfirmRef.current.data.icon}</div>
    }, [
        sidebarConfirmRef?.current?.data?.icon
    ])

    const header = useMemo(() => {
        let auxTitle: React.ReactNode | string = sidebarConfirmRef?.current?.data?.title ?? title
        if (typeof sidebarConfirmRef?.current?.data?.title === 'string') {
            auxTitle = <div className={SidebarConfirmStyles.container}><strong className={SidebarConfirmStyles.title}>{auxTitle}</strong></div>
        }
        return auxTitle
    }, [
        sidebarConfirmRef?.current?.data?.title
    ])

    const textCancel = useMemo(() => {
        return sidebarConfirmRef?.current?.data?.textCancel ?? cancelTextButton
    }, [
        sidebarConfirmRef?.current?.data?.textCancel
    ])

    const textConfirm = useMemo(() => {
        return sidebarConfirmRef?.current?.data?.textCancel ?? confirmTextButton
    }, [
        sidebarConfirmRef?.current?.data?.textConfirm
    ])

    const renderActionButtons = useMemo(() => {
        let items: ElementIteration[] = [
            {
                code: AlertAction.cancel,
                name: textCancel,
                active: true,
                extraData: {
                    className: `btn-${colorClassName}-outline`,
                    outline: true
                }
            },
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
                                borderRadius: 5
                            }}
                            onPressButton={() => onPressButton(item.code as AlertAction)}
                        />
                    ))
                }
            </div>
        )
    }, [
        textCancel,
        textConfirm,
        colorClassName
    ])

    const renderCloseButton = useMemo(() => {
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
                onPressButton={() => onChangeDisplay()}
            />
        )
    }, [])

    return {
        icon,
        header,
        containerStyle,
        sidebarConfirmRef,
        renderActionButtons,
        renderCloseButton,
        content,
        className,
        onChangeDisplay
    }
}