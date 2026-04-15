import { readSessionStorage } from 'library-generic';
import { useContext, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { NavigationPage, ProtectedAuthComponentProps, SessionStorageKey } from 'shared-types';
import { UserContext } from '../../../../providers';

export const useProtectedAuthHook = (props: ProtectedAuthComponentProps) => {
    const { redirectTo = NavigationPage.dashboard } = { ...props };

    const { authToken, userData } = useContext(UserContext);

    const { pathname } = useLocation();

    const auth = useMemo(() => {
        const value = readSessionStorage(SessionStorageKey.authToken);
        return !!value;
    }, [authToken?.dataRef?.current]);

    const getDashResource = () => {
        const dashResource = userData?.resources.find((item) => item.url === NavigationPage.dashboard && item.consult);
        return dashResource;
    };

    const currentRedirectTo = useMemo(() => {
        let auxRedirection = redirectTo;
        if (auth && userData?.resources && userData?.resources.length > 0) {
            const dashResource = getDashResource();
            const routesAllow = userData?.resources.filter((item) => item.consult);
            if (dashResource) {
                auxRedirection = dashResource.url;
            } else if (routesAllow.length > 0) {
                auxRedirection = routesAllow[0].url;
            } else {
                auxRedirection = pathname;
            }
        } else if (!auth) {
            auxRedirection = pathname;
        }
        return auxRedirection;
    }, [auth, userData]);

    return {
        auth,
        redirectTo: currentRedirectTo,
    };
};
