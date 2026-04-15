import { CallbackPage } from 'authentication/callback.page';
import React from 'react';
import { RouteObject } from 'react-router-dom';
import { AuthNamePage, NavigationPage } from 'shared-types';
import { ProtectedAuthComponent, RemoteComponent } from 'ui-components';
import { getRemoteModule } from './config';

export const authRoutes: RouteObject[] = [
    {
        path: NavigationPage.root,
        element: <ProtectedAuthComponent />,
        children: [
            {
                path: NavigationPage.signIn,
                element: <RemoteComponent {...getRemoteModule(AuthNamePage.signIn)} />,
            },
            {
                path: NavigationPage.forgotPassword,
                element: <RemoteComponent {...getRemoteModule(AuthNamePage.forgotPassword)} />,
            },
            {
                path: NavigationPage.resetPassword,
                element: <RemoteComponent {...getRemoteModule(AuthNamePage.resetPassword)} />,
            },
            {
                path: NavigationPage.authenticationFactor,
                element: <RemoteComponent {...getRemoteModule(AuthNamePage.authFactor)} />,
            },
            {
                path: NavigationPage.authenticationResponse,
                element: <RemoteComponent {...getRemoteModule(AuthNamePage.authResponse)} />,
            },
            {
                path: NavigationPage.callback,
                element: <CallbackPage />,
            }
        ]
    },
];