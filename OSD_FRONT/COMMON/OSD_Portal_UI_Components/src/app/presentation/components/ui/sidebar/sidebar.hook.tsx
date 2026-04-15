import React, { useCallback, useContext, useMemo, useRef, useState } from 'react';
import { NavigationPage, SidebarComponentProps } from 'shared-types';
import { PortalContext } from '../../../providers';
import { ButtonComponent } from '../buttons';
import { SidebarMenuComponent } from './sidebar-menu';
import { useLocation } from 'react-router-dom';

const EXCLUDE_PADDING_PAGE = [NavigationPage.shardSettings];

export const useSidebarHook = (props: SidebarComponentProps) => {
    const { modulesRef, selectedModuleRef } = useContext(PortalContext);

    const { pathname } = useLocation();

    const [collapsed, setCollapsed] = useState(false);
    const collapsedRef = useRef(false);
    collapsedRef.current = collapsed;

    const [toggled, setToggled] = useState(false);
    const toggledRef = useRef(false);
    toggledRef.current = toggled;

    const [breaking, setBreaking] = useState(false);
    const breakingRef = useRef(false);
    breakingRef.current = breaking;

    const onChangeCollapse = useCallback((value?: boolean) => {
        setCollapsed(value);
    }, []);

    const onChangeToggle = useCallback((value?: boolean) => {
        setToggled(value);
    }, []);

    const onChangeBreaking = useCallback((value?: boolean) => {
        setBreaking(value);
    }, []);

    const renderToggle = useMemo(() => {
        if (breakingRef?.current) {
            return (
                <div className="fadeIn">
                    <ButtonComponent
                        rounded={false}
                        isText
                        icon="pi pi-bars"
                        onPressButton={() => onChangeToggle(!toggledRef?.current)}
                    />
                </div>
            );
        }
        return null;
    }, [breakingRef?.current, toggledRef?.current]);

    const renderMenuItems = useMemo(() => {
        if (selectedModuleRef?.current?.code) {
            const auxSelectedModules = modulesRef?.current?.find?.((m) => m?.code === selectedModuleRef?.current?.code);
            return <SidebarMenuComponent items={auxSelectedModules?.extraData?.children} collapsed={collapsed} />;
        }
    }, [modulesRef?.current, selectedModuleRef?.current, collapsed]);

    const renderMenuAccountItems = useMemo(() => {
        const items = [
            {
                code: '/portal/account',
                name: 'My Account',
                active: true,
                extraData: {
                    icon: 'IoPeopleOutline',
                    children: [
                        {
                            code: NavigationPage.changePassword,
                            name: 'Change Password',
                            active: true,
                            extraData: {
                                icon: 'IoLockClosedOutline',
                                children: [],
                            },
                        },
                        {
                            code: 'logout',
                            name: 'Logout',
                            active: true,
                            extraData: {
                                icon: 'IoLogOutOutline',
                                children: [],
                            },
                        },
                    ],
                },
            },
        ];
        return <SidebarMenuComponent items={items} />;
    }, [modulesRef?.current, selectedModuleRef?.current]);

    const isDashboard = useMemo(() => {
        return selectedModuleRef?.current?.extraData?.url === NavigationPage.dashboard;
    }, [selectedModuleRef?.current]);

    const paddingPages = useMemo(() => {
        let padding = '1% 2%';
        switch (true) {
            case isDashboard:
                padding = '1% 0px';
                break;
            case EXCLUDE_PADDING_PAGE.includes(pathname):
                padding = '0';
                break;
            default:
                break;
        }
        return padding;
    }, [isDashboard, pathname]);

    const transitionDuration = useMemo(() => {
        return isDashboard ? 0 : 300;
    }, [isDashboard]);

    return {
        EXCLUDE_PADDING_PAGE,
        pathname,
        collapsedRef,
        toggledRef,
        breakingRef,
        paddingPages,
        transitionDuration,
        onChangeToggle,
        onChangeCollapse,
        onChangeBreaking,
        renderToggle,
        renderMenuItems,
    };
};
