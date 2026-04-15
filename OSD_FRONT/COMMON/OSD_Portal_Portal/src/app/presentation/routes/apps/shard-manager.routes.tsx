import React from 'react';
import { RouteObject } from 'react-router-dom';
import { ShardManagerNamePage, NavigationPage, PermissionType } from 'shared-types';
import { MainMenuPage, ProtectedPortalComponent, RemoteComponent } from 'ui-components';
import { getRemoteModule } from './config';

export const shardManagerRoutes: RouteObject[] = [
    {
        path: NavigationPage.shardManager,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <MainMenuPage />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.shardTopology,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(ShardManagerNamePage.shardTopology)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.shardSettings,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(ShardManagerNamePage.shardSettings)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.shardNodes,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(ShardManagerNamePage.shardNodes)} />
            </ProtectedPortalComponent>
        ),
    },
];
