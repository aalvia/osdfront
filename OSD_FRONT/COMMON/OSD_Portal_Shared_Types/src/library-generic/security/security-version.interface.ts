import { FileDocument } from '../../ui-components';
import { GenericRequest, GenericResponse } from '../generic-response.interface';

export interface SecurityVersionControllerInterface {
    getAllVersions(data?: AllVersionRequest): Promise<VersionResponse>;
    getVersionById(data?: VersionDetailRequest): Promise<VersionDetailResponse>;
    createVersion(data?: CreateVersionRequest): Promise<CreateVersionResponse>;
    editVersion(data?: UpdateVersionRequest): Promise<CreateVersionResponse>;
    deleteVersion(data?: DeleteVersionRequest): Promise<GenericResponse>;
}

export interface SecurityVersionInterface {
    getAllVersions(data?: AllVersionRequest, signal?: AbortSignal): Promise<VersionResponse>;
    getVersionById(data?: VersionDetailRequest, signal?: AbortSignal): Promise<VersionDetailResponse>;
    createVersion(data?: CreateVersionRequest, signal?: AbortSignal): Promise<CreateVersionResponse>;
    editVersion(data?: UpdateVersionRequest, signal?: AbortSignal): Promise<CreateVersionResponse>;
    deleteVersion(data?: DeleteVersionRequest, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface VersionBase {
    idAppVersion?: string;
    appName?: string;
    platform?: string;
    environment?: string;
    versionName?: string;
    versionCode?: number;
    buildNumber?: string;
    rolloutPercentage?: number;
    mandatoryUpdate?: boolean;
    bundle?: FileDocument;
    hash?: string;
    status?: string;
    storagePackageUrl?: string;
    shaBundle?: string;
}

export interface VersionNoteData {
    description?: string;
}

export interface CreateVersionRequest extends VersionBase {
    idAppName?: string;
    idPlatform?: string;
    idEnvironment?: string;
    notes?: VersionNoteData[];
}

export interface UpdateVersionRequest extends CreateVersionRequest {}

export interface AllVersionRequest extends GenericRequest {}

export interface VersionResponseData extends VersionBase {}

export interface VersionResponse extends GenericResponse {
    data?: VersionResponseData[];
}

export interface VersionDetailRequest {
    idAppVersion?: string;
}

export interface VersionDetailData extends VersionBase {}

export interface VersionDetailResponse extends GenericResponse {
    data?: VersionDetailData;
}

export interface DeleteVersionRequest {
    idAppVersion?: string;
}

export interface CreateVersionData {
    uploadUrl?: string;
}

export interface CreateVersionResponse extends GenericResponse {
    data?: CreateVersionData;
}
