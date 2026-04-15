import React, { useCallback, useContext, useMemo, useState, useRef, useEffect } from 'react';
import { Alert, AlertAction, AlertData, ElementIteration, SidebarContainerComponentProps } from 'shared-types';
import { DictionaryContext } from '../../../../providers';
import { SidebarContainerStyles } from '.';
import { ButtonComponent } from '../../buttons';
import { consoleLog } from 'library-generic';

export const useSidebarContainerHook = (props: SidebarContainerComponentProps) => {
    const {
        containerStyle = {},
        onClose,
        children,
        className = '',
        displayCloseButton = true,
        onChangeDisplaySidebar,
    } = { ...props };

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { title, cancelTextButton, confirmTextButton } = getLabelLanguage('uiComponents.sidebars.sidebarContainer');

    const [sidebar, setSidebar] = useState<Alert>(null);
    const sidebarRef = useRef<Alert>(null);
    sidebarRef.current = sidebar;

    useEffect(() => {
        onChangeDisplaySidebar?.(sidebarRef?.current?.display);
    }, [sidebarRef?.current?.display]);

    const onChangeDisplay = useCallback(
        (visible = false, data: AlertData = null, action?: AlertAction) => {
            let auxSidebar = { ...sidebarRef.current };
            auxSidebar.data = data;
            if (sidebarRef?.current?.display !== visible) {
                auxSidebar.display = visible;
                if (!visible && !action) {
                    setTimeout(() => {
                        onClose?.(action, auxSidebar.data);
                    }, 300);
                }
            }
            setSidebar(auxSidebar);
        },
        [sidebarRef?.current]
    );

    const onPressButton = (action: AlertAction) => {
        onChangeDisplay(false, sidebarRef?.current?.data, action);
    };

    const colorClassName = useMemo(() => {
        return sidebarRef?.current?.data?.extraData?.colorClassName ?? 'primary';
    }, [sidebarRef?.current?.data?.extraData?.colorClassName]);

    const icon = useMemo(() => {
        if (!sidebarRef?.current?.data?.icon) return null;
        return <div className={SidebarContainerStyles.container}>{sidebarRef.current.data.icon}</div>;
    }, [sidebarRef?.current?.data?.icon]);

    const header = useMemo(() => {
        let auxTitle: React.ReactNode | string = sidebarRef?.current?.data?.title ?? title;
        if (typeof sidebarRef?.current?.data?.title === 'string') {
            auxTitle = (
                <div className={SidebarContainerStyles.container}>
                    <strong className={SidebarContainerStyles.title}>{auxTitle}</strong>
                </div>
            );
        }
        return auxTitle;
    }, [sidebarRef?.current?.data?.title]);

    const textCancel = useMemo(() => {
        return sidebarRef?.current?.data?.textCancel ?? cancelTextButton;
    }, [sidebarRef?.current?.data?.textCancel]);

    const textConfirm = useMemo(() => {
        return sidebarRef?.current?.data?.textCancel ?? confirmTextButton;
    }, [sidebarRef?.current?.data?.textConfirm]);

    const renderActionButtons = useMemo(() => {
        let items: ElementIteration[] = [
            {
                code: AlertAction.cancel,
                name: textCancel,
                active: true,
                extraData: {
                    className: `btn-${colorClassName}-outline`,
                    outline: true,
                },
            },
            {
                code: AlertAction.confirm,
                name: textConfirm,
                active: true,
                extraData: {
                    className: `btn-${colorClassName}`,
                },
            },
        ];
        items = items.filter((b) => b?.active);
        return (
            <div
                style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    marginTop: 15,
                    display: 'flex',
                }}
            >
                {items.map((item, index) => (
                    <ButtonComponent
                        key={`renderButtons_${item.code}_${index + 1}`}
                        textButton={item.name}
                        rounded={false}
                        outlined={item?.extraData?.outline}
                        className={item.extraData.className}
                        container={{
                            marginLeft: 10,
                            marginRight: 10,
                            borderRadius: 5,
                        }}
                        onPressButton={() => onPressButton(item.code as AlertAction)}
                    />
                ))}
            </div>
        );
    }, [textCancel, textConfirm, colorClassName]);

    const renderCloseButton = useMemo(() => {
        return (
            <ButtonComponent
                icon="pi pi-times"
                className="btn-white btn-icon"
                container={{
                    padding: 8,
                    paddingLeft: 12,
                    paddingRight: 12,
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    position: 'absolute',
                    top: 5,
                    right: 5,
                }}
                onPressButton={() => onChangeDisplay()}
            />
        );
    }, []);

    return {
        icon,
        header,
        containerStyle,
        sidebarRef,
        renderActionButtons,
        renderCloseButton,
        children,
        className,
        displayCloseButton,
        onChangeDisplay,
    };
};
