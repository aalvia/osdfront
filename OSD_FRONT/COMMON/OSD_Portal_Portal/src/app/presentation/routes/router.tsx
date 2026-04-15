import React from 'react';
import { createBrowserRouter, Navigate, RouteObject } from 'react-router-dom';
import { NavigationPage } from 'shared-types';
import { NotFoundPageComponent, NotPermissionComponent } from 'ui-components';
import { authRoutes } from './apps/auth.routes';
import { portalRoutes } from './apps/portal.routes';

let routes: RouteObject[] = [
    {
        path: NavigationPage.root,
        element: <Navigate to={NavigationPage.signIn} replace />,
    },
    {
        path: NavigationPage.accessDenied,
        element: <NotPermissionComponent />,
    },
    {
        path: '*',
        element: (
            <div style={{ height: '100vh' }}>
                <NotFoundPageComponent />
            </div>
        ),
    },
];

routes = routes.concat(authRoutes, portalRoutes);

export const router: Record<string, any> = createBrowserRouter(routes, {
    future: {
        v7_fetcherPersist: true,
        v7_normalizeFormMethod: true,
        v7_partialHydration: true,
        v7_relativeSplatPath: true,
        v7_skipActionErrorRevalidation: true,
    },
});
