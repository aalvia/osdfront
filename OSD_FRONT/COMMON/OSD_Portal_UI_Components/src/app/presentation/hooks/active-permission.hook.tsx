import { useCallback, useContext } from 'react';
import { AccessType, ActivePermissionActions, PermissionType, UserProfileType } from 'shared-types';
import { UserContext } from '../providers';

export const useActivePermission = (): ActivePermissionActions => {

    const {
        userData
    } = useContext(UserContext)

    const hasReportAccess = useCallback((
        value: string,
        key: string = 'url',
        accessType: AccessType | AccessType[] = AccessType.consult
    ): boolean => {
        const reports = userData?.reports || [];

        return reports.some(report => {
            const matchKey = report[key] === value;
            if (!matchKey) return false;

            if (Array.isArray(accessType)) {
                return accessType.some(type => report[type]);
            }
            return report[accessType];
        });
    }, [userData]);

    const hasResourceAccess = useCallback((
        value: string,
        key: string = 'url',
        accessType: AccessType | AccessType[] = AccessType.consult
    ): boolean => {
        const resources = userData?.resources || [];

        return resources.some(resource => {
            const matchKey = resource[key] === value;
            if (!matchKey) return false;

            if (Array.isArray(accessType)) {
                return accessType.some(type => resource[type]);
            }
            return resource[accessType];
        });
    }, [userData]);

    const hasAccessPermission = useCallback((
        type: PermissionType,
        identifier: string,
        accessType?: AccessType | AccessType[],
        key?: string
    ): boolean => {
        if (type === PermissionType.report) {
            return hasReportAccess(identifier, key, accessType);
        }
        if (type === PermissionType.resource) {
            return hasResourceAccess(identifier, key, accessType);
        }
        return false;
    }, [userData]);

    const hasPermissionProfile = useCallback((profile: UserProfileType | UserProfileType[]) => {
        const abbreviation = userData?.userInfo?.abbreviation?.trim?.();
        if (!abbreviation) return false;
        const checkMatch = (p: UserProfileType) => abbreviation.startsWith(p);
        return Array.isArray(profile) ? profile.some(checkMatch) : checkMatch(profile);
    }, [
        userData
    ]);

    const isLimitedUser = useCallback(() => {
        let abbreviation = userData?.userInfo?.abbreviation
        if (!abbreviation) return false;
        const normalized = abbreviation.toLowerCase().replace(/\s+/g, '');
        return normalized.startsWith("limited");
    }, [userData])

    return {
        hasAccessPermission,
        hasPermissionProfile,
        isLimitedUser
    };
};
