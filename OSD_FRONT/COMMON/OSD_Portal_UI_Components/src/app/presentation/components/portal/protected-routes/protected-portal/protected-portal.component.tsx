import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { NavigationPage, ProtectedPortalComponentProps } from 'shared-types';
import { useProtectedPortalHook } from '.';
import { NotPermissionComponent } from '../../../not-permission';
import { SidebarComponent } from '../../../ui';
import { SubscriptionModalComponent } from '../../../subscription-modal';

export const ProtectedPortalComponent = (props: ProtectedPortalComponentProps) => {
    const {
        isAuthenticated,
        forceChangePassword,
        sidebar,
        hasPermission,
        children,
    } = useProtectedPortalHook(props);

    const location = useLocation();

    const excludeForgeChangePassword = [
        NavigationPage.changePassword,
        NavigationPage.logout
    ]

    if (!isAuthenticated) {
        return <Navigate to={NavigationPage.signIn} state={{ from: location }} replace />;
    }
    if (forceChangePassword && !excludeForgeChangePassword.includes(location.pathname)) {
        return <Navigate to={NavigationPage.changePassword} replace />;
    }
    if (typeof hasPermission === 'boolean' && !hasPermission) {
        return <NotPermissionComponent />;
    }
    if (children) {
        return (
            <>
                {children}
                <SubscriptionModalComponent />
            </>
        );
    }
    if (sidebar) return <SidebarComponent />;
    return <Outlet />;
};
