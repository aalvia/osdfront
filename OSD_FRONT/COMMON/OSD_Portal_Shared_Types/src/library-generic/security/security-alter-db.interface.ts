import {
    GenericResponse
} from '..';

export interface SecurityAlterDBControllerInterface {
    truncateAuthorizations(): Promise<GenericResponse>;
    truncateAuditlogs(): Promise<GenericResponse>;
    updateUserAesKey(): Promise<GenericResponse>;
    updateRSAKeys(): Promise<GenericResponse>;
    createMFACode(data: CreateMFARequest): Promise<GenericResponse>;
}

export interface SecurityAlterDBInterface {
    truncateAuthorizations(signal?: AbortSignal): Promise<GenericResponse>;
    truncateAuditlogs(signal?: AbortSignal): Promise<GenericResponse>;
    updateUserAesKey(signal?: AbortSignal): Promise<GenericResponse>;
    updateRSAKeys(signal?: AbortSignal): Promise<GenericResponse>;
    createMFACode(data: CreateMFARequest, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface CreateMFARequest {
    userToken?: string;
}