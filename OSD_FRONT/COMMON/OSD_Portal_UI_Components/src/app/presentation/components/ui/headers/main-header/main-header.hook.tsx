import { consoleLog, useNavigation } from 'library-generic';
import { Dropdown } from 'primereact/dropdown';
import { MenuItem } from 'primereact/menuitem';
import { TieredMenu } from 'primereact/tieredmenu';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
    AlertAction,
    ButtonIconPosition,
    ElementIteration,
    GenericResponse,
    IconFamily,
    MainHeaderComponentProps,
    NavigationPage,
    PaletteColors,
    ResponseCodeDB,
    UserProfileType,
} from 'shared-types';
import { MainHeaderStyles } from '.';
import { appImages, colors } from '../../../../../domain';
import { useActivePermission, useAlertConfirmHook } from '../../../../hooks';
import { ClientContext, DictionaryContext, PortalContext, ReportContext, UserContext } from '../../../../providers';
import { AuthenticationFactorComponent } from '../../../auth';
import { ButtonComponent } from '../../buttons';
import { IconComponent } from '../../icon';
import { ImageComponent } from '../../image';
import { NotificationsComponent } from '../../notifications';

const clientsLogoSidebar = process.env.REACT_APP_CLIENTS_LOGO_SIDEBAR
    ? process.env.REACT_APP_CLIENTS_LOGO_SIDEBAR.split(',')
    : [];

export const useMainHeaderHook = (props: MainHeaderComponentProps) => {
    const { leftContent } = { ...props };

    const [displayAlert, setDisplayAlert] = useState(false);
    const displayAlertRef = useRef(false);
    displayAlertRef.current = displayAlert;

    const { userData, onCloseSession } = useContext(UserContext);

    const { selectedModuleRef, modulesRef, onChangeSelectedModule } = useContext(PortalContext);

    const {
        clientItems,
        selectedClient,
        showReportSelector,
        clientSectionShown,
        onChangeSelectedClient,
        setShowReportSelector,
    } = useContext(ClientContext);

    const { reportItems, selectedReport, onChangeSelectedReport } = useContext(ReportContext);

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { title, message } = getLabelLanguage('others.closeSession');

    const { moduleLabel, moduleClient, moduleReport } = getLabelLanguage('uiComponents.mainHeader');

    const { pathname } = useLocation();

    const { navigateTo } = useNavigation();

    const { hasPermissionProfile } = useActivePermission();

    const onCloseAlertFactor = () => {
        setDisplayAlert(false);
    };

    const alertFactor = useAlertConfirmHook({
        onClose: onCloseAlertFactor,
    });

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alertFactor.onGetAlertData();
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            consoleLog('onHandlerSubmit', data);
            data?.extraData?.action?.();
            alertFactor.onChangeDisplay(false);
            onCloseAlertFactor();
        }
    };

    const alertMarketing = useAlertConfirmHook();

    const menuReports = useRef(null);
    const menuPortal = useRef(null);
    const menuModules = useRef(null);

    const onCloseAlert = (action: AlertAction) => {
        if (action === AlertAction.confirm) {
            onCloseSession?.();
        }
    };

    const { renderAlert, onChangeDisplay } = useAlertConfirmHook({
        onClose: onCloseAlert,
    });

    useEffect(() => {
        getModuleFromPathname(pathname);
    }, [pathname, modulesRef?.current]);

    const getModuleFromPathname = (id: string) => {
        const match = RegExp(/^\/[^/]+\/[^/]+/).exec(id);
        if (match) {
            const routePrefix = match[0];
            const item = modulesRef.current.find((item) => item?.extraData?.url === routePrefix);
            if (item) {
                onChangeSelectedModule(item);
            }
        }
    };

    const isDashboard = useMemo(() => {
        return selectedModuleRef?.current?.extraData?.url === NavigationPage.dashboard;
    }, [selectedModuleRef?.current]);

    const validateNavigate = (item: MenuItem) => {
        if (item.id !== NavigationPage.dashboard && hasPermissionProfile([UserProfileType.OSDMK]) && !selectedClient) {
            alertMarketing.onChangeDisplay(true, {
                title: 'Not client selected',
                message: 'Please, to navigate to other modules you must select a client',
                extraData: {
                    colorClassName: 'secondary',
                    contentClassName: 'flex flex-column justify-content-center',
                    enableClose: false,
                    enableCancel: false,
                    enableConfirm: true,
                },
                textConfirm: 'Accept',
            });
        } else {
            navigateTo(item.id);
        }
    };

    const moduleItems: MenuItem[] = useMemo(() => {
        return modulesRef.current.map((item) => {
            return {
                id: item.extraData.url,
                label: item.name,
                icon: (
                    <IconComponent
                        family={item?.extraData?.icon?.family}
                        name={item?.extraData?.icon?.name}
                        color={colors.darkLight}
                    />
                ),
                command: ({ item }) => validateNavigate(item),
            };
        });
    }, [modulesRef?.current, selectedClient]);

    const selectedModule: MenuItem = useMemo(() => {
        if (!selectedModuleRef?.current?.extraData?.url) return null;
        return {
            id: selectedModuleRef.current.extraData.url,
            label: selectedModuleRef.current.name,
            icon: selectedModuleRef.current.extraData.icon,
            command: ({ item }) => navigateTo(item.id),
        };
    }, [selectedModuleRef.current]);

    const onCloseConfirm = () => {
        const tint = colors.warning as PaletteColors;
        onChangeDisplay(true, {
            title,
            message,
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
            extraData: {
                colorClassName: 'warning',
            },
        });
    };

    const items: MenuItem[] = [
        {
            id: NavigationPage.changePassword,
            label: 'Change Password',
            icon: 'pi pi-lock',
            command: ({ item }) => navigateTo(item.id),
        },
        {
            label: 'Logout',
            icon: 'pi pi-sign-out',
            command: onCloseConfirm,
        },
    ];

    const activeReportSelector = (item: ElementIteration) => {
        onChangeSelectedClient(item);
        setShowReportSelector(true);
        if (!isDashboard && hasPermissionProfile([UserProfileType.OSDMK])) {
            globalThis.location.reload();
        }
    };

    const onConfirmSelectClient = (item: ElementIteration) => {
        if (showReportSelector) setShowReportSelector(false);
        if (!item) {
            onChangeSelectedClient(item);
            if (!isDashboard && hasPermissionProfile([UserProfileType.OSDMK])) {
                globalThis.location.href = NavigationPage.dashboard;
            }
            return;
        }
        const tint = colors.warning as PaletteColors;
        alertFactor.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlert} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => activeReportSelector(item),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true,
            },
        });
        setDisplayAlert(true);
    };

    const renderClients = useMemo(() => {
        let permission = hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK]);
        if (!permission) return null;
        if (clientItems.length <= 0) return null;
        let items = [];
        if (clientItems.length > 0) {
            items = clientItems.map((item) => ({
                code: item.code,
                label: item.name,
                command: () => onConfirmSelectClient(item),
            }));
        }
        return (
            <Dropdown
                dataKey="code"
                value={selectedClient}
                optionLabel="label"
                options={items}
                onChange={(event) => onConfirmSelectClient(event.value)}
                placeholder={moduleClient}
                filter
                showClear={true}
                className="client-selector-dropdown shadowContent"
            />
        );
    }, [userData, selectedClient, clientItems, selectedModuleRef?.current?.code, selectedReport?.code]);

    const getRlsItemsMenu = (item: ElementIteration<Record<string, any>>): any[] => {
        let rlsItems = [];
        if (item.extraData?.rls && item.extraData?.rls?.length > 0) {
            rlsItems = item.extraData?.rls?.split(',');
            rlsItems = rlsItems.map((rls) => ({
                label: rls,
                command: () => onChangeSelectedReport(item, rls),
            }));
        }
        return rlsItems;
    };

    const renderReports = useMemo(() => {
        if (!isDashboard || !showReportSelector) return null;
        let permission = hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK]);
        if (!permission) return null;
        if (clientItems.length <= 0) return null;
        if (reportItems.length <= 0) return null;
        if (!selectedClient?.code) return null;
        let items = [];
        if (clientItems.length > 0) {
            items = reportItems.map((item) => {
                const rlsItems = getRlsItemsMenu(item);
                if (rlsItems?.length > 1) {
                    return {
                        label: item.name,
                        items: rlsItems,
                    };
                } else if (rlsItems?.length === 1) {
                    return {
                        label: item.name,
                        command: () => onChangeSelectedReport(item, rlsItems[0]?.label),
                    };
                }
                return {
                    label: item.name,
                    command: () => onChangeSelectedReport(item),
                };
            });
        }
        let rlsString = selectedReport?.extraData?.rls?.length > 0 ? ` - ${selectedReport?.extraData?.rls} RLS` : '';
        return (
            <>
                <TieredMenu
                    model={items}
                    popup
                    ref={menuReports}
                    id="popup_menu_left"
                    className="btn-icon-menu"
                    scrollHeight={items?.length > 8 ? '300px' : undefined}
                    breakpoint={items?.length > 8 ? '10000px' : undefined}
                />
                <ButtonComponent
                    textButton={selectedReport?.name ? `${selectedReport?.name}${rlsString}` : moduleReport}
                    rounded={false}
                    onPressButton={(e) => menuReports.current.toggle(e)}
                    icon="pi pi-chevron-down"
                    iconPos={ButtonIconPosition.right}
                    className="shadowContent btn-white btn-icon"
                    tooltipOptions={{
                        position: 'bottom',
                    }}
                    container={{
                        marginLeft: 10,
                        borderRadius: 5,
                    }}
                />
            </>
        );
    }, [
        userData,
        selectedClient,
        selectedReport,
        reportItems,
        clientItems,
        selectedModuleRef?.current?.code,
        showReportSelector,
    ]);

    const renderEndContent = useMemo(() => {
        return (
            <div className={MainHeaderStyles.endContent}>
                {!clientSectionShown && (
                    <>
                        {renderClients}
                        {renderReports}
                    </>
                )}
                <TieredMenu model={moduleItems} popup ref={menuModules} id="popup_menu_left" className="btn-icon-menu" />
                <ButtonComponent
                    textButton={selectedModule?.label || moduleLabel}
                    rounded={false}
                    onPressButton={(e) => menuModules.current.toggle(e)}
                    icon="pi pi-chevron-down"
                    iconPos={ButtonIconPosition.right}
                    className="shadowContent btn-white btn-icon"
                    container={{
                        marginLeft: 10,
                        borderRadius: 5,
                    }}
                />
                <NotificationsComponent />
                <TieredMenu model={items} popup ref={menuPortal} id="popup_menu_left" />
                <ButtonComponent
                    textButton={`Hi, ${userData?.userInfo?.firstName}`}
                    rounded={false}
                    onPressButton={(e) => menuPortal.current.toggle(e)}
                    icon="pi pi-chevron-down"
                    iconPos={ButtonIconPosition.right}
                    className="shadowContent btn-white btn-icon"
                    container={{
                        borderRadius: 5,
                    }}
                />
            </div>
        );
    }, [
        selectedModule?.id,
        modulesRef?.current,
        userData,
        selectedClient,
        clientItems,
        selectedReport,
        reportItems,
        showReportSelector,
        clientSectionShown,
    ]);

    const getLogo = (image: string) => {
        const size = {
            height: 25,
            width: 100,
        };
        const osdSize = {
            height: 30,
            width: 30,
        };
        if (clientsLogoSidebar.includes(userData?.userInfo?.idExternalEnterprise)) {
            return (
                <div className={MainHeaderStyles.osd_image_container} style={{ position: 'relative', marginLeft: 15 }}>
                    <div className={MainHeaderStyles.iconContainer}>
                        <ImageComponent
                            width={`${osdSize.width}`}
                            height={`${osdSize.height}`}
                            source={appImages.icon}
                            style={{
                                objectFit: 'contain',
                                objectPosition: 'left center',
                            }}
                            container={{
                                height: osdSize.height,
                                width: osdSize.width,
                                marginRight: 5,
                            }}
                            alt="OSDental Logo"
                        />
                    </div>
                    <div className={`${MainHeaderStyles.txtContainer} fadeIn`}>
                        <p className={`${MainHeaderStyles.title}`}>OSDental</p>
                    </div>
                </div>
            );
        } else {
            return (
                <div className={MainHeaderStyles.imageContainer} style={{ position: 'relative', marginLeft: 15 }}>
                    <ImageComponent
                        width={`${size.width}`}
                        height={`${size.height}`}
                        source={`${image}`}
                        style={{
                            objectFit: 'contain',
                            objectPosition: 'left center',
                        }}
                        container={{
                            height: size.height,
                            width: size.width,
                            marginRight: 5,
                        }}
                    />
                </div>
            );
        }
    };

    const renderStartContent = useMemo(() => {
        let image = userData?.userInfo?.logo?.url;
        const validProfile = hasPermissionProfile([UserProfileType.OSDBI, UserProfileType.OSDMK]);
        if (selectedClient && validProfile) {
            image = selectedClient?.extraData?.logo;
        } else if (!selectedClient && validProfile) {
            image = null;
        }
        if (hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) {
            image = null;
        }

        const logo = getLogo(image);

        return (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                }}
            >
                {leftContent}
                {image ? <>{logo}</> : null}
            </div>
        );
    }, [leftContent, selectedClient?.code, pathname]);

    return {
        renderStartContent,
        renderEndContent,
        renderAlert,
        alertFactor,
        alertMarketing,
    };
};
