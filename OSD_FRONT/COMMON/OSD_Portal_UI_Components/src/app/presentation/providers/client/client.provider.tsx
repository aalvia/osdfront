import React, { createContext, useMemo } from 'react';
import { ClientContextProps } from 'shared-types';
import useClientProvider from './client.hook';

const ClientContext = createContext({} as ClientContextProps);

const ClientProvider = (props: any) => {

    const {
        clientItems,
        selectedClientRef,
        clientData,
        showReportSelector,
        clientSectionShown,
        idExternalEnterprise,
        onChangeSelectedClient,
        setShowReportSelector,
        setClientSectionShown
    } = useClientProvider()

    const values: ClientContextProps = useMemo(() => ({
        clientItems,
        selectedClient: selectedClientRef.current,
        showReportSelector,
        clientSectionShown,
        idExternalEnterprise,
        onChangeSelectedClient,
        setShowReportSelector,
        setClientSectionShown
    }), [
        clientItems,
        selectedClientRef?.current,
        clientData,
        showReportSelector
    ])

    return (
        <ClientContext.Provider
            value={values}
        >
            {props.children}
        </ClientContext.Provider>
    )
}

export {
    ClientContext, ClientProvider
};

