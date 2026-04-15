import React, { createContext, useMemo } from 'react';
import { UserContextProps } from 'shared-types';
import useUserProvider from './user.hook';

const UserContext = createContext({} as UserContextProps);

const UserProvider = (props: any) => {
    const { authToken, userData, userManager, setUserManager, onCloseSession } = useUserProvider(props);

    const values: UserContextProps = useMemo(
        () => ({
            authToken,
            userData,
            userManager,
            setUserManager,
            onCloseSession,
        }),
        [authToken?.dataRef?.current, authToken?.loadingsRef?.current, userData, userManager]
    );

    return <UserContext.Provider value={values}>{props.children}</UserContext.Provider>;
};

export { UserContext, UserProvider };
