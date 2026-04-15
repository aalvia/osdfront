import React from 'react';
import { RouteObject } from 'react-router-dom';
import { DashboardNamePage, NavigationPage, PermissionType } from 'shared-types';
import { ProtectedPortalComponent, RemoteComponent } from 'ui-components';
import { getRemoteModule } from './config';

export const dashboardRoutes: RouteObject[] = [
    {
        path: NavigationPage.dashboard,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>
                <RemoteComponent {...getRemoteModule(DashboardNamePage.powerBI)} />
            </ProtectedPortalComponent>
        )
    },
    {
        path: NavigationPage.dashboardSection,
        element: (
            <ProtectedPortalComponent guard={PermissionType.report}>
                <RemoteComponent {...getRemoteModule(DashboardNamePage.powerBISection)} />
            </ProtectedPortalComponent>
        )
    },
    {
        path: NavigationPage.dashboardSubsection,
        element: (
            <ProtectedPortalComponent guard={PermissionType.report}>
                <RemoteComponent {...getRemoteModule(DashboardNamePage.powerBISection)} />
            </ProtectedPortalComponent>
        )
    },
    {

        path: NavigationPage.dashboardAnnouncement,
        element: (
            <ProtectedPortalComponent>
                <RemoteComponent {...getRemoteModule(DashboardNamePage.announcement)} />
            </ProtectedPortalComponent>
        )
    }
];