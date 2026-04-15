import { AccessType, PermissionType } from ".";

export interface ProtectedRoute {
    redirectTo?: string;
    children?: React.ReactNode;
}

export interface ProtectedRoutesComponentProps extends ProtectedRoute {
    auth?: boolean;
}

export interface ProtectedPortalComponentProps extends ProtectedRoute {
    guard?: PermissionType;
    sidebar?: boolean;
    accessType?: AccessType;
}

export interface ProtectedAuthComponentProps extends ProtectedRoute {}