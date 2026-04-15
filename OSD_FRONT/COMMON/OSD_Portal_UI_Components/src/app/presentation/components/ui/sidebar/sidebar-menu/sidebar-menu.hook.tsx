import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { MenuItem, MenuItemStyles, SubMenu } from 'react-pro-sidebar';
import { useLocation } from 'react-router-dom';
import { useNavigation } from 'library-generic';
import { ElementIteration, NavigationPage, SubscriptionStatusType, UserProfileType } from 'shared-types';
import { colors } from '../../../../../domain';
import { SubscriptionContext, UserContext } from '../../../../providers';
import { IconComponent } from '../../icon';
import { useActivePermission } from '../../../../hooks';
import { TextEllipsisComponent } from '../../text';

const textInactiveColor = colors.white;
const backgroundColorActive = colors.secondary90;

export const useSidebarMenuHook = (props: any) => {
    const { items, collapsed } = { ...props };

    const { subscription } = useContext(SubscriptionContext);

    const { navigateTo } = useNavigation();

    const { pathname } = useLocation();

    const { userData } = useContext(UserContext);

    const { hasPermissionProfile } = useActivePermission();

    const isLimitedProfile = hasPermissionProfile(UserProfileType.LTD);

    const [openSubmenu] = useState({});
    const openSubmenuRef = useRef({});
    openSubmenuRef.current = openSubmenu;

    const [timeoutId, setTimeoutId] = useState(null);

    useEffect(() => {
        return () => {
            if (timeoutId) {
                clearTimeout(timeoutId);
                setTimeoutId(null);
            }
        };
    }, [pathname]);

    useEffect(() => {
        const isPractice = pathname.includes('practice-dashboard');
        const isHygiene = pathname.includes('hygiene-dashboard');
        const isProvider = pathname.includes('provider-dashboard');
        if ((isPractice || isHygiene || isProvider) && isLimitedProfile) {
            const timeoutId = setTimeout(() => {
                navigateAnnouncement();
            }, 30000);
            setTimeoutId(timeoutId);
        }
    }, [pathname]);

    const getModuleFromPathname = useCallback(
        (module: ElementIteration) => {
            let active = false;
            const match = RegExp(/^\/[^/]+\/[^/]+\/[^/]+/).exec(pathname);
            if (match) {
                const routePrefix = match[0];
                if (routePrefix === module?.extraData?.url) {
                    active = true;
                }
            }
            return active;
        },
        [pathname]
    );

    const menuItemStyles: MenuItemStyles = {
        button: ({ active, disabled }) => {
            const baseStyle = {
                color: textInactiveColor,
                backgroundColor: active ? backgroundColorActive : colors.transparent,
                transition: 'all 0s ease-in-out',
                cursor: disabled ? 'not-allowed' : 'pointer',
            };

            const hoverStyle = {
                '&:hover': {
                    backgroundColor: backgroundColorActive,
                },
            };

            return {
                ...baseStyle,
                ...(disabled ? {} : hoverStyle),
            };
        },
        subMenuContent: {
            backgroundColor: colors.secondaryDark,
        },
    };

    const navigateAnnouncement = () => {
        navigateTo(NavigationPage.dashboardAnnouncement, {
            state: {
                fromDashboard: true,
            },
        });
    };

    const onNavigatePage = (page: ElementIteration, module: string) => {
        const name = page?.name;

        const maxReportsNumber: number = Number.parseInt(process.env.REACT_APP_MAX_REPORTS_NUMBER);
        const maxSubReportsNumber: number = Number.parseInt(process.env.REACT_APP_MAX_SUBREPORTS_NUMBER);

        const reports = userData?.reports;
        const parents = reports?.filter?.((r) => r?.prefix === '-')?.map?.((r, i) => ({ index: i, ...r }));
        //const hasLimitedPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminClients, AccessType.limited)
        let hasLimitedParent: boolean,
            hasLimitedChild: boolean,
            showAlert: boolean = false;
        if (reports?.length > 0) {
            const subReports = reports?.filter?.((r) => r?.prefix === prefixSelected)?.map((r, i) => ({ index: i, ...r }));
            const prefixSelected = reports?.find?.((ud) => ud?.idReport === page?.code)?.prefix;
            hasLimitedParent = parents?.find?.((p) => p?.moduleName === prefixSelected)?.index >= maxReportsNumber;

            if (!hasLimitedParent)
                hasLimitedChild = subReports?.find?.((s) => s?.idReport === page?.code)?.index >= maxSubReportsNumber;

            showAlert = hasLimitedParent || (!hasLimitedParent && hasLimitedChild);
        }

        if (subscription && subscription?.data?.status === SubscriptionStatusType.EXPD) {
            return;
        }

        if (isLimitedProfile && module === 'OSDENTAL') {
            if (
                name.toUpperCase() === 'PRACTICE DASHBOARD' ||
                name.toUpperCase() === 'HYGIENE DASHBOARD' ||
                name.toUpperCase() === 'PROVIDER DASHBOARD'
            ) {
                const reportName = page?.extraData?.reportName ?? '';
                navigateTo(page.extraData.url, {
                    state: {
                        reportName,
                    },
                });

                const timeoutId = setTimeout(() => {
                    setTimeoutId(null);
                    navigateAnnouncement();
                }, 30000);
                setTimeoutId(timeoutId);
            } else {
                navigateAnnouncement();
            }
        } else {
            timeoutId && clearTimeout(timeoutId);
            setTimeoutId(null);
            const reportName = page?.extraData?.reportName ?? '';
            navigateTo(page.extraData.url, {
                state: {
                    reportName,
                },
            });
        }
    };

    const renderMenuItems = (modules: ElementIteration[] = items) => {
        const carestackItems = modules?.find?.((item) => item.name.toUpperCase() === 'CARESTACK')?.extraData?.children;

        const otherItems = modules?.filter?.((item) => item.name.toUpperCase() !== 'CARESTACK');

        if (isLimitedProfile && carestackItems?.length > 0 && userData.reports.length > 0) {
            return (
                <>
                    {carestackItems?.length > 0 && (
                        <div style={styles.divTitleStyles}>
                            {!collapsed && (
                                <span style={styles.titleTextStyles} className="text-bluegray-200">
                                    CareStack
                                </span>
                            )}
                        </div>
                    )}

                    {carestackItems?.map((item: ElementIteration<Record<string, any>>, index: any) => (
                        <MenuItem
                            key={`${item?.extraData?.url}_${index}`}
                            active={item?.extraData?.url === pathname}
                            rootStyles={{ color: textInactiveColor }}
                            style={styles.menuStyles}
                            icon={
                                item?.extraData?.icon && item?.extraData?.icon !== '-' ? (
                                    <IconComponent
                                        family={item?.extraData?.icon?.family}
                                        name={item?.extraData?.icon?.name}
                                        color={textInactiveColor}
                                        size={20}
                                    />
                                ) : null
                            }
                            onClick={() => onNavigatePage(item, 'CARESTACK')}
                        >
                            <TextEllipsisComponent textStyle={{ color: colors.white }} text={item.name} numberLines={1} />
                        </MenuItem>
                    ))}

                    {otherItems?.length > 0 && (
                        <div style={styles.divTitleStyles}>
                            {!collapsed && (
                                <span style={styles.titleTextStyles} className="text-bluegray-200">
                                    OSDental
                                </span>
                            )}
                        </div>
                    )}

                    {otherItems?.map((module, index) => {
                        const active = getModuleFromPathname(module);
                        if (module?.extraData?.children?.length > 0) {
                            return (
                                <SubMenu
                                    key={`${module.code}_${index + 1}`}
                                    label={<TextEllipsisComponent textStyle={{ color: colors.white }} text={module.name} numberLines={1} />}
                                    defaultOpen={isLimitedProfile}
                                    rootStyles={{ backgroundColor: colors.transparent }}
                                    icon={
                                        module?.extraData?.icon ? (
                                            <IconComponent
                                                family={module?.extraData?.icon?.family}
                                                name={module?.extraData?.icon?.name}
                                                color={textInactiveColor}
                                            />
                                        ) : null
                                    }
                                >
                                    {renderMenuItems(module.extraData.children)}
                                </SubMenu>
                            );
                        } else {
                            return (
                                <MenuItem
                                    key={`${module.extraData.url}_${index + 1}`}
                                    active={module.extraData.url === pathname || active}
                                    rootStyles={{ color: textInactiveColor }}
                                    icon={
                                        module?.extraData?.icon ? (
                                            <IconComponent
                                                family={module?.extraData?.icon?.family}
                                                name={module?.extraData?.icon?.name}
                                                color={textInactiveColor}
                                            />
                                        ) : null
                                    }
                                    onClick={() => onNavigatePage(module, isLimitedProfile ? 'OSDENTAL' : '')}
                                >
                                    <TextEllipsisComponent textStyle={{ color: colors.white }} text={module.name} numberLines={1} />
                                </MenuItem>
                            );
                        }
                    })}
                </>
            );
        }

        return modules?.map((module, index) => {
            const active = getModuleFromPathname(module);
            if (module?.extraData?.children?.length > 0) {
                return (
                    <SubMenu
                        key={`${module.code}_${index + 1}`}
                        label={<TextEllipsisComponent textStyle={{ color: colors.white }} text={module.name} numberLines={1} />}
                        rootStyles={{ backgroundColor: colors.transparent }}
                        icon={
                            module?.extraData?.icon ? (
                                <IconComponent
                                    family={module?.extraData?.icon?.family}
                                    name={module?.extraData?.icon?.name}
                                    color={textInactiveColor}
                                />
                            ) : null
                        }
                    >
                        {renderMenuItems(module.extraData.children)}
                    </SubMenu>
                );
            } else {
                return (
                    <MenuItem
                        key={`${module.extraData.url}_${index + 1}`}
                        active={module.extraData.url === pathname || active}
                        rootStyles={{ color: textInactiveColor }}
                        icon={
                            module?.extraData?.icon ? (
                                <IconComponent
                                    family={module?.extraData?.icon?.family}
                                    name={module?.extraData?.icon?.name}
                                    color={textInactiveColor}
                                />
                            ) : null
                        }
                        onClick={() => onNavigatePage(module, isLimitedProfile ? 'OSDENTAL' : '')}
                    >
                        <TextEllipsisComponent textStyle={{ color: colors.white }} text={module.name} numberLines={1} />
                    </MenuItem>
                );
            }
        });
    };

    return {
        menuItemStyles,
        renderMenuItems,
    };
};

const styles = {
    divTitleStyles: {
        backgroundColor: 'rgba(242, 242, 242, 0.03)',
        padding: '10px 15px',
        marginTop: '10px',
        borderBottom: `rgba(226, 226, 226, 1)`,
    },

    titleTextStyles: {
        marginLeft: '5px',
        fontSize: '10px',
    },

    menuStyles: {
        padding: '4px 15px',
        margin: '0',
        height: 'auto',
        minHeight: '32px',
        fontWeight: 'semi-bold',
    },
};
