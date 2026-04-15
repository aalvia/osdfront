import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { ProtectedAuthComponentProps } from 'shared-types';
import { useProtectedAuthHook } from '.';

export const ProtectedAuthComponent = (props: ProtectedAuthComponentProps) => {
    
    const {
        auth,
        redirectTo,
    } = useProtectedAuthHook(props)
	
	if (auth) return <Navigate to={redirectTo} replace />;

    return <Outlet />;
}