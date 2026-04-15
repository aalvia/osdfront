import { ClientPrefixData, GenericRequest, GenericResponse } from '..';

export interface AnalyticsHolidayControllerInterface {
    getPredefinedHolidays(data: PredefinedHolidaysRequest): Promise<PredefinedHolidaysResponse>;
    createHoliday(data: CreateHolidaysRequest): Promise<GenericResponse>;
    getAllHolidays(data: HolidaysListRequest): Promise<HolidaysListResponse>;
    deleteHoliday(data: DeleteHolidayRequest): Promise<GenericResponse>;
    updateHoliday(data: UpdateHolidaysRequest): Promise<GenericResponse>;
    getHolidayClients(): Promise<HolidayClientsResponse>;
    hasHolidaysConfigured(data: HolidaysConfiguredRequest): Promise<HolidaysConfiguredResponse>;
}

export interface AnalyticsHolidayInterface {
    getPredefinedHolidays(data: PredefinedHolidaysRequest, signal?: AbortSignal): Promise<PredefinedHolidaysResponse>;
    createHoliday(data: CreateHolidaysRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllHolidays(data: HolidaysListRequest, signal?: AbortSignal): Promise<HolidaysListResponse>;
    deleteHoliday(data: DeleteHolidayRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updateHoliday(data: UpdateHolidaysRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getHolidayClients(signal?: AbortSignal): Promise<HolidayClientsResponse>;
    hasHolidaysConfigured(data: HolidaysConfiguredRequest, signal?: AbortSignal): Promise<HolidaysConfiguredResponse>;
}

export interface PredefinedHolidaysRequest {
    idExternalEnterprise?: string;
}

export interface PredefinedHolidaysData {
    month: number;
    day: number;
}

export interface PredefinedHolidaysResponse extends GenericResponse {
    data?: PredefinedHolidaysData[];
}

export interface CreateHolidaysRequest {
    idExternalEnterprise?: string;
    idLocations?: string[];
    idProviderGroups?: string[];
    dates?: PredefinedHolidaysData[];
}

export interface HolidaysListRequest extends GenericRequest {
    mode?: string;
}

export interface LocationProviderHolidayData {
    idLocation?: string;
    idProvider?: string;
    name?: string;
}

export interface HolidaysListData {
    idExternalEnterpriseHoliday?: string;
    idExternalEnterprise?: string;
    date?: PredefinedHolidaysData;
    locations: LocationProviderHolidayData[];
    providers: LocationProviderHolidayData[];
}

export interface HolidaysListResponse extends GenericResponse {
    data: HolidaysListData[];
}

export interface DeleteHolidayRequest {
    idExternalEnterpriseHoliday?: string;
}

export interface UpdateHolidaysRequest {
    idExternalEnterpriseHoliday: string;
    idLocations?: string[];
    idProviderGroups?: string[];
    currentDate?: PredefinedHolidaysData;
    oldDate?: PredefinedHolidaysData;
}

export interface HolidayClientsData extends ClientPrefixData {
    mode?: string;
}

export interface HolidayClientsResponse extends GenericResponse {
    data?: HolidayClientsData[];
}

export interface HolidaysConfiguredRequest {
    idExternalEnterprise?: string;
}

export interface HolidaysConfiguredData {
    isConfigured: boolean;
}

export interface HolidaysConfiguredResponse {
    data?: HolidaysConfiguredData;
}
