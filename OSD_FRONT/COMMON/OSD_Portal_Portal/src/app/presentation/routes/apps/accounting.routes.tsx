import React from 'react';
import { RouteObject } from 'react-router-dom';
import {
    JournalNamePage,
    NavigationPage,
    PermissionType,
    ReportNamePage
} from 'shared-types';
import { MainMenuPage, ProtectedPortalComponent, RemoteComponent } from 'ui-components';
import { getRemoteModule } from './config';

export const accountingRoutes: RouteObject[] = [
    {
        path: NavigationPage.accounting,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <MainMenuPage />
            </ProtectedPortalComponent>
        )
    },
    {
        path: NavigationPage.journal,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(JournalNamePage.journal)} />
            </ProtectedPortalComponent>
        )
    },
    {
        path: NavigationPage.reports,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(ReportNamePage.reports)} />
            </ProtectedPortalComponent>
        )
    },
    {
        path: NavigationPage.accountingMap,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(JournalNamePage.accountingMap)} />
            </ProtectedPortalComponent>
        )
    },
];