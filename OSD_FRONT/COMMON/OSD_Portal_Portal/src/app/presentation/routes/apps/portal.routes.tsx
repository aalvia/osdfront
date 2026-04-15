import React from 'react';
import { Outlet, RouteObject } from 'react-router-dom';
import { AuthNamePage, NavigationPage } from 'shared-types';
import { ProtectedPortalComponent, RemoteComponent, ShardProvider } from 'ui-components';
import {
    accountingRoutes,
    adminRoutes,
    cashManagementRoutes,
    dashboardRoutes,
    providersRoutes,
    shardManagerRoutes,
} from '.';
import { getRemoteModule } from './config';

export const portalRoutes: RouteObject[] = [
    {
        path: NavigationPage.portal,
        element: <ProtectedPortalComponent sidebar />,
        children: [
            ...dashboardRoutes,
            ...providersRoutes,
            ...cashManagementRoutes,
            ...adminRoutes,
            ...accountingRoutes,
            {
                path: NavigationPage.shardManager,
                element: (
                    <ShardProvider>
                        <Outlet />
                    </ShardProvider>
                ),
                children: shardManagerRoutes,
            },
            {
                path: NavigationPage.changePassword,
                element: (
                    <ProtectedPortalComponent>
                        <RemoteComponent {...getRemoteModule(AuthNamePage.changePassword)} />
                    </ProtectedPortalComponent>
                ),
            },
            {
                path: NavigationPage.logout,
                element: (
                    <ProtectedPortalComponent>
                        <RemoteComponent {...getRemoteModule(AuthNamePage.logout)} />
                    </ProtectedPortalComponent>
                ),
            },
        ],
    },
];
