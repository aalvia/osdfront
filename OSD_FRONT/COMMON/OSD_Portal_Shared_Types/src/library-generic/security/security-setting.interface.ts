import { GenericResponse, ModuleData } from '..';
import { FileDocument } from '../../ui-components';

export interface SecuritySettingControllerInterface {
    getAllSettings(): Promise<PortalSettingResponse>;
    createSettings(data?: CreateUpdatePortalSettingRequest): Promise<GenericResponse>;
    getCurrentAdvertising(): Promise<AdvertisementResponse>;
    createUpdateMfa(data?: CreateMfaSettingRequest): Promise<GenericResponse>;
    createUpdateAdvertisements(data?: CreateUpdateAdsSettingRequest): Promise<GenericResponse>;
    clearAllRedisCache(): Promise<GenericResponse>;
}

export interface SecuritySettingInterface {
    getAllSettings(signal?: AbortSignal): Promise<PortalSettingResponse>;
    createSettings(data?: CreateUpdatePortalSettingRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getCurrentAdvertising(signal?: AbortSignal): Promise<AdvertisementResponse>;
    createUpdateMfa(data?: CreateMfaSettingRequest, signal?: AbortSignal): Promise<GenericResponse>;
    createUpdateAdvertisements(data?: CreateUpdateAdsSettingRequest, signal?: AbortSignal): Promise<GenericResponse>;
    clearAllRedisCache(signal?: AbortSignal): Promise<GenericResponse>;
}

export interface AdsSetting extends FileDocument {
    startDate?: string;
    endDate?: string;
    image?: FileDocument;
    idAdvertising?: string;
    [x: string]: any;
}

export interface PortalSettingData {
    advertisements?: AdsSetting[];
    settings?: ModuleData[];
}

export interface AdvertisementData extends AdsSetting {}

export interface PortalSettingResponse extends GenericResponse {
    data?: PortalSettingData;
}

export interface AdvertisementResponse extends GenericResponse {
    data?: AdvertisementData;
}

export interface CreatePortalSettingRequest {
    idWorkspace?: string;
    idTenant?: string;
    mfa?: boolean;
    advertisements?: AdsSetting[];
}

export interface CreateMfaSettingRequest {
    mfa?: boolean;
    email?: boolean;
    sms?: boolean;
}

export interface CreateUpdateAdsSettingRequest {
    advertisements?: AdsSetting[];
}

export interface UpdatePortalSettingRequest extends CreatePortalSettingRequest {}

export interface CreateUpdatePortalSettingRequest extends UpdatePortalSettingRequest {}
