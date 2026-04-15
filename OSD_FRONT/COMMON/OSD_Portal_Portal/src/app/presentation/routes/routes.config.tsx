import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';

export const RoutesConfig = () => {
    return <RouterProvider future={{ v7_startTransition: true }} router={router} />;
};
