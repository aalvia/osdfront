import { PermissionType, AccessType } from '.';
import { UserProfileType } from '../library-generic';

export interface ActivePermissionActions {
    hasAccessPermission: (type: PermissionType, identifier: string, accessType?: AccessType | AccessType[], key?: string) => boolean;
    hasPermissionProfile: (profile: UserProfileType | UserProfileType[]) => boolean;
    isLimitedUser: () => boolean;
}