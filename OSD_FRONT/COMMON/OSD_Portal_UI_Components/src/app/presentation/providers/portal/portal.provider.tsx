import React, { createContext, useMemo } from 'react';
import { PortalContextProps } from 'shared-types';
import usePortalProvider from './portal.hook';
import { PreloaderComponent } from '../../components';

const PortalContext = createContext({} as PortalContextProps);

const PortalProvider = (props: any) => {
    const {
        accessToken,
        enterprisePolicies,
        selectedModuleRef,
        modulesRef,
        authToken,
        onChangeSelectedModule,
        onFillModuleItems,
        copyToClipboard,
    } = usePortalProvider();

    const values: PortalContextProps = useMemo(
        () => ({
            enterprisePolicies,
            selectedModuleRef,
            modulesRef,
            accessToken,
            onChangeSelectedModule,
            onFillModuleItems,
            copyToClipboard,
        }),
        [
            accessToken?.dataRef?.current,
            enterprisePolicies?.dataRef?.current,
            enterprisePolicies?.loadingsRef?.current,
            selectedModuleRef?.current,
            modulesRef?.current,
        ]
    );

    return (
        <PortalContext.Provider value={values}>
            {authToken?.loadingsRef?.current?.find || accessToken?.loadingsRef?.current?.find ? (
                <PreloaderComponent />
            ) : (
                props.children
            )}
        </PortalContext.Provider>
    );
};

export { PortalContext, PortalProvider };
