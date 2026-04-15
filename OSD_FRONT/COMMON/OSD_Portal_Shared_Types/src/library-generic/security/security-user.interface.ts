import { GenericRequest, GenericResponse, GenericResponseData } from '../';
import { FileDocument } from '../../ui-components';

export interface SecurityUserControllerInterface {
    createUser(data?: CreateUpdateUserRequest): Promise<GenericResponse>;
    getAllUsersPage(data?: UserRequest): Promise<UserResponse>;
    getUserById(data?: UserRequest): Promise<UserDetailResponse>;
    updateUser(data?: CreateUpdateUserRequest): Promise<GenericResponse>;
    inactiveUser(data?: InactiveUserRequest): Promise<GenericResponse>;
    deleteUserAccount(): Promise<GenericResponse>;
    forcePasswordChange(data: ForcePasswordChangeRequest): Promise<GenericResponse>;
    userBlockedChange(data: UserBlockedChangeRequest): Promise<GenericResponse>;

    getUsersByClientId(data: UserClientRequest): Promise<UserClientResponse>;
}

export interface SecurityUserInterface {
    createUser(data?: CreateUpdateUserRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllUsersPage(data?: UserRequest, signal?: AbortSignal): Promise<UserResponse>;
    getUserById(data?: UserRequest, signal?: AbortSignal): Promise<UserDetailResponse>;
    updateUser(data?: CreateUpdateUserRequest, signal?: AbortSignal): Promise<GenericResponse>;
    inactiveUser(data?: InactiveUserRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteUserAccount(signal?: AbortSignal): Promise<GenericResponse>;
    forcePasswordChange(data: ForcePasswordChangeRequest, signal?: AbortSignal): Promise<GenericResponse>;
    userBlockedChange(data: UserBlockedChangeRequest, signal?: AbortSignal): Promise<GenericResponse>;

    getUsersByClientId(data: UserClientRequest, signal?: AbortSignal): Promise<UserClientResponse>;
}

export interface UserResponseDataBase {
    client?: string;
    firstName?: string;
    idClient?: string;
    idProfile?: string;
    idItemReport?: string;
    idUser?: string;
    lastName?: string;
    profileName?: string;
    reportName?: string;
    statusUser?: boolean;
    status?: boolean | string;
    locked?: boolean;
    forceChangePassword?: boolean;
}

export interface UserDetailData extends UserResponseDataBase, GenericResponseData {
    email?: string;
    phone?: string;
    zipCity?: string;
    clients?: UserClients[];
    idLocations?: string[];
    avatar?: FileDocument;
    idProfileMobile?: string;
    idReportRls?: string;
}

export interface UserResponseData extends UserResponseDataBase {
    avatar?: string;
}

export interface UserResponse extends GenericResponse {
    data?: UserResponseData[];
}

export interface UserRequest extends GenericRequest {
    idUser?: string;
    idProfile?: string;
    idLegacy?: string;
}

export interface CreateUserRequest extends UserDetailData {
    idExternalEnterprise?: string[];
    idLocations?: string[];
    abbreviation?: string;
}

export interface UpdateUserRequest extends CreateUserRequest {}

export interface CreateUpdateUserRequest extends UpdateUserRequest {}

export interface InactiveUserRequest {
    idUser: string;
}

export interface UserDetailResponse extends GenericResponse {
    data: UserDetailData;
}

export interface UserClients {
    clientName?: string;
    idExternalEnterprise?: string;
}

export interface ForcePasswordChangeRequest {
    idUser?: string;
}

export interface UserBlockedChangeRequest {
    idUser?: string;
    value?: boolean;
}

export interface UserClientRequest {
    idExternalEnterprise: string;
}

export interface UserClientData {
    idUser?: string;
    fullName?: string;
}

export interface UserClientResponse extends GenericResponse {
    data?: UserClientData[];
}
