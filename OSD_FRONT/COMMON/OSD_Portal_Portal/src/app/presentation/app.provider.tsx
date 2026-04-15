import React from 'react';
import {
    ClientProvider,
    DictionaryProvider,
    GeneralFilterProvider,
    NotificationProvider,
    PortalProvider,
    ReportProvider,
    SubscriptionProvider,
    ToastProvider,
    UserProvider,
} from 'ui-components';
import { router } from './routes/router';

export const AppProvider = (props: any) => {
    return (
        <DictionaryProvider>
            <ToastProvider>
                <UserProvider router={router}>
                    <PortalProvider>
                        <GeneralFilterProvider>
                            <NotificationProvider>
                                <ClientProvider>
                                    <ReportProvider>
                                        <SubscriptionProvider>{props.children}</SubscriptionProvider>
                                    </ReportProvider>
                                </ClientProvider>
                            </NotificationProvider>
                        </GeneralFilterProvider>
                    </PortalProvider>
                </UserProvider>
            </ToastProvider>
        </DictionaryProvider>
    );
};
