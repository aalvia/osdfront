import { GenericResponseData, UserProfileType } from '.';
import { FileDocument } from '../ui-components';

export interface UserInfo {
    abbreviation: UserProfileType;
    firstName: string;
    lastName: string;
    userName: string;
    forceChangePassword: boolean;
    logo?: FileDocument;
    idExternalEnterprise?: string;
    email?: string;
    idTax?: string;
    phoneUser?: string;
    avatar?: FileDocument;
    EnterprisePhone?: string;
    EnterpriseName?: string;
    idUser?: string;
    idRate?: string;
}

export interface UserReport {
    idReport?: string;
    prefix?: string;
    moduleName?: string;
    url?: string;
    icon?: string;
    reportName?: string;
    abbreviation?: string;
    rls?: string;
    consult?: boolean;
    create?: boolean;
    edit?: boolean;
    delete?: boolean;
    orderNo?: number;
}

export interface UserResource {
    asset?: string;
    idModule: string;
    moduleName: string;
    menu: string;
    icon: string;
    url: string;
    idParent: string;
    consult?: boolean;
    create?: boolean;
    edit?: boolean;
    delete?: boolean;
    orderNo?: number;
}

export interface PortalPolicies {
    description: string;
    ldpd: boolean;
    mfa?: boolean;
}

export interface UserData extends GenericResponseData {
    userToken: string;
    userInfo: UserInfo;
    authToken?: string;
    aesKeyAuth: string;
    resources?: UserResource[];
    reports?: UserReport[];
    policies?: PortalPolicies;
    createdAt?: string;
    expiresAt?: string;
}
