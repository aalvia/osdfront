import React from 'react';
import { RouteObject } from 'react-router-dom';
import { PermissionType } from 'shared-types';
import { NavigationPage, ProviderNamePage } from 'shared-types-product';
import { MainMenuPage, ProtectedPortalComponent, RemoteComponent } from 'ui-components';

import { getRemoteModule } from './config';

export const providersRoutes: RouteObject[] = [
    {
        path: NavigationPage.providers,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <MainMenuPage />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.providersManagement,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(ProviderNamePage.management)} />
            </ProtectedPortalComponent>
        ),
    },
    {
        path: NavigationPage.providersCompensation,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(ProviderNamePage.compensation)} />
            </ProtectedPortalComponent>
        ),
    },
];
