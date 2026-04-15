import React from 'react';
import { RouteObject } from 'react-router-dom';
import { NavigationPage, PermissionType } from 'shared-types';
import { ProtectedPortalComponent } from 'ui-components';

export const cashManagementRoutes: RouteObject[] = [
    {
        path: NavigationPage.cashManagement,
        element: (
            <ProtectedPortalComponent guard={PermissionType.resource}>

            </ProtectedPortalComponent>
        )
    },
];