import { CatalogData, GenericRequest, GenericResponse, GenericResponseData } from '..';

export interface SecurityProfileControllerInterface {
    createProfile(data?: CreateUpdateProfileRequest): Promise<GenericResponse>;
    getAllProfiles(data?: ProfileRequest): Promise<ProfileResponse>;
    updateProfile(data?: CreateUpdateProfileRequest): Promise<GenericResponse>;
    getProfileById(data?: ProfileRequest): Promise<ProfileDetailResponse>;
    inactiveProfile(data?: InactiveProfileRequest): Promise<GenericResponse>;
    getAllProfileResources(data: ProfileResourcesRequest): Promise<ProfileResourceResponse>;
    getAllProfilesByUser(): Promise<ProfileResponse>;
    getNewMarketingAbbreviation(): Promise<MarketingAbbreviationResponse>;
    getProfileTypes(data: ProfileTypeRequest): Promise<ProfileTypeResponse>;
    getAllProfilesTemplates(data: ProfileTemplatesRequest): Promise<ProfileResponse>;
    getLegacies(): Promise<LegacyResponse>;
    getAllProfilesMobileForUserCreation(): Promise<ProfileMobileResponse>;
}

export interface SecurityProfileInterface {
    createProfile(data?: CreateUpdateProfileRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllProfiles(data?: ProfileRequest, signal?: AbortSignal): Promise<ProfileResponse>;
    updateProfile(data?: CreateUpdateProfileRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getProfileById(data?: ProfileRequest, signal?: AbortSignal): Promise<ProfileDetailResponse>;
    inactiveProfile(data?: InactiveProfileRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllProfileResources(data: ProfileResourcesRequest, signal?: AbortSignal): Promise<ProfileResourceResponse>;
    getAllProfilesByUser(signal?: AbortSignal): Promise<ProfileResponse>;
    getNewMarketingAbbreviation(signal?: AbortSignal): Promise<MarketingAbbreviationResponse>;
    getProfileTypes(data: ProfileTypeRequest, signal?: AbortSignal): Promise<ProfileTypeResponse>;
    getAllProfilesTemplates(data: ProfileTemplatesRequest, signal?: AbortSignal): Promise<ProfileResponse>;
    getLegacies(signal?: AbortSignal): Promise<LegacyResponse>;
    getAllProfilesMobileForUserCreation(signal?: AbortSignal): Promise<ProfileMobileResponse>;
}

export interface ProfileData {
    abbreviation?: string;
    description?: string;
    reference?: string;
    name?: string;
    profileId?: string;
    status?: boolean | string;
    idProfile?: string;
    idExternalEnterprise?: string;
    idUserAdmin?: string;
    idProfileType?: string;
    idLegacy?: string;
}

export interface ProfileMobileData extends ProfileData {}

export interface MarketingAbbreviationData {
    abbreviation?: string;
}

export interface ProfileResponse extends GenericResponse {
    data?: ProfileData[];
}

export interface ProfileMobileResponse extends GenericResponse {
    data?: ProfileMobileData[];
}

export interface MarketingAbbreviationResponse extends GenericResponse {
    data?: MarketingAbbreviationData;
}

export interface InactiveProfileRequest {
    idProfile: string;
}

export interface ProfileRequest extends GenericRequest {
    idProfile?: string;
}

export interface CreateProfileRequest {
    profile?: CreateUpdateProfile;
    resources?: CreateUpdateResourceProfile[];
}

export interface UpdateProfileRequest extends CreateProfileRequest {}

export interface CreateUpdateProfile extends ProfileData {}

export interface CreateUpdateResourceProfile extends ResourceProfileData {}

export interface CreateUpdateProfileRequest extends UpdateProfileRequest {}

export interface ProfileDetailResponse extends GenericResponse {
    data: ProfileDetailData;
}

export interface ProfileDetailData extends GenericResponseData {
    data?: {
        profile?: ProfileData;
        resources?: ResourceProfileData[];
    };
}

export interface ResourceData {
    consult: boolean;
    create: boolean;
    delete: boolean;
    edit: boolean;
    upload: boolean;
    download: boolean;
    limited: boolean;
    menu?: string;
    icon?: string;
    idParent?: string;
    url?: string;
}

export interface ResourceProfileData extends ResourceData {
    idApiAccess?: string;
    idModule?: string;
    idModuleResource?: string;
    idResource?: string;
    microservice?: string;
    moduleName?: string;
    resourceName?: string;
    resourceType?: string;
}

export interface ProfileResourceData extends ResourceProfileData, GenericResponseData {}
export interface ProfileResourcesRequest {
    profile?: string;
    idLegacy?: string;
}
export interface ProfileResourceResponse extends GenericResponse {
    data: ProfileResourceData;
}

export interface ProfileTypeData extends CatalogData {}

export interface ProfileTypeRequest {
    idExternalEnterprise?: string;
    idLegacy?: string;
}

export interface ProfileTypeResponse extends GenericResponse {
    data?: ProfileTypeData;
}

export interface ProfileTemplatesRequest {
    abbreviation?: string;
    idLegacy?: string;
}

export interface LegacyData {
    idLegacy?: string;
    nameApplication?: string;
}

export interface LegacyResponse {
    data?: LegacyData;
}
