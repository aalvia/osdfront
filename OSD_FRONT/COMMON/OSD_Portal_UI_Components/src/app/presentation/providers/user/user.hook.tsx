import { consoleLog, decryptValueWithAES, onCancelToken, readSessionStorage, SecurityController } from 'library-generic';
import { useEffect, useMemo, useState } from 'react';
import { NavigationPage, QueryContext, ResponseCodeDB, SessionStorageKey, UserData } from 'shared-types';
import { useIdleTimer, useLoadingData } from '../..';

const useUserProvider = ({ router }) => {
    const authToken = useLoadingData<string>();
    const [userManager, setUserManager] = useState(null);

    useEffect(() => {
        onGetUserLogin();
        onRegenerateAuthToken();
        return () => {
            onCancelToken(QueryContext.regenerateAuthToken);
        };
    }, []);

    useEffect(() => {
        globalThis.addEventListener('storage', handleStorageChange);
        return () => globalThis.removeEventListener('storage', handleStorageChange);
    }, []);

    const handleStorageChange = (event) => {
        consoleLog('handleStorageChange', event);
        if (event.key === SessionStorageKey.authToken) {
            if (event.newValue === null) {
                router?.navigate(NavigationPage.logout);
            }
        }
    };

    const userData: UserData = useMemo(() => {
        const authToken = readSessionStorage(SessionStorageKey.authToken) ?? '';
        return decryptValueWithAES(authToken);
    }, [authToken?.dataRef?.current]);

    const onGetUserLogin = () => {
        const value = readSessionStorage(SessionStorageKey.authToken);
        authToken.setData(value);
    };

    const onCloseSession = async () => {
        authToken.clearDataSession();
        router?.navigate(NavigationPage.logout);
    };

    useIdleTimer(onCloseSession);

    const onRegenerateAuthToken = async () => {
        consoleLog('regenerateAuthToken_before');
        if (!userData) return null;
        authToken.onChangeLoading(true);
        const result = await SecurityController.regenerateAuthToken();
        consoleLog('regenerateAuthToken_after', result);
        if (result?.status === ResponseCodeDB.success) {
            authToken.setData(result?.data?.authToken);
        }
        authToken.onChangeLoading(false);
    };

    /** useCountDown({
        date: getDateValueToken(QueryContext.regenerateAuthToken),
        enable: !!authToken?.dataRef?.current,
        endExpireInterval: false,
        onExpireTime: onRegenerateAuthToken,
    }); */

    return {
        authToken,
        userData,
        userManager,
        setUserManager,
        onCloseSession,
    };
};

export default useUserProvider;
