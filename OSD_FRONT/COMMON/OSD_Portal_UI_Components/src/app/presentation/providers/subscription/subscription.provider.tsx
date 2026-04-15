import React, { createContext, useMemo } from 'react';
import { SubscriptionContextProps } from 'shared-types';
import useSubscriptionProvider from './subscription.hook';

const SubscriptionContext = createContext({} as SubscriptionContextProps);

const SubscriptionProvider = (props: any) => {

    const { subscription, onGetSubscriptionStatus } = useSubscriptionProvider()

    const values: SubscriptionContextProps = useMemo(() => ({
        subscription,
        onGetSubscriptionStatus
    }), [subscription])

    return (
        <SubscriptionContext.Provider
            value={values}
        >
            {props.children}
        </SubscriptionContext.Provider>
    )
}

export {
    SubscriptionContext, SubscriptionProvider
};

