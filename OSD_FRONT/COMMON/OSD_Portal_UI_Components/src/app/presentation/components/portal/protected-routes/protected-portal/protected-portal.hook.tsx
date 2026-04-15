import { consoleLog, decryptValueWithAES, readSessionStorage } from 'library-generic';
import { useContext, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { AccessType, NavigationPage, ProtectedPortalComponentProps, SessionStorageKey, UserProfileType } from 'shared-types';
import { useActivePermission } from '../../../../hooks';
import { UserContext } from '../../../../providers';

export const useProtectedPortalHook = (props: ProtectedPortalComponentProps) => {
    const { guard, sidebar, children, accessType = AccessType.consult } = props;

    const { hasAccessPermission, hasPermissionProfile } = useActivePermission();
    const { authToken } = useContext(UserContext);
    const { pathname } = useLocation();

    const { isAuthenticated, userData } = useMemo(() => {
        const token = readSessionStorage(SessionStorageKey.authToken);
        consoleLog('userData', decryptValueWithAES(token))
        return {
            isAuthenticated: !!token,
            userData: decryptValueWithAES(token),
        };
    }, [authToken?.dataRef?.current]);

    const forceChangePassword = !!userData?.userInfo?.forceChangePassword;

    const hasPermission = useMemo(() => {
        if (!guard) return undefined;
        const cleanPath = pathname.replace(/\/(create|update|view)$/, '');
        let permission = hasAccessPermission(guard, cleanPath, accessType);
        if (
            (hasPermissionProfile(UserProfileType.OSDBI) || hasPermissionProfile(UserProfileType.OSDMK)) &&
            pathname.startsWith(NavigationPage.dashboard)
        ) {
            permission = true;
        }
        return permission;
    }, [guard, pathname, accessType, authToken?.dataRef?.current]);

    return {
        isAuthenticated,
        forceChangePassword,
        sidebar,
        hasPermission,
        children,
    };
};
