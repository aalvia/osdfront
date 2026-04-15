import { GenericRequest, GenericResponse, GenericResponseData, LocationByClientRequest, LocationByClientResponse } from '..';

export interface SecurityLocationControllerInterface {
    createLocation(data?: CreateUpdateLocationRequest): Promise<GenericResponse>;
    getAllLocations(data?: LocationRequest): Promise<LocationResponse>;
    updateLocation(data?: CreateUpdateLocationRequest): Promise<GenericResponse>;
    getLocationById(data?: LocationRequest): Promise<LocationDetailResponse>;
    inactiveLocation(data?: InactiveLocationRequest): Promise<GenericResponse>;
    getAllLocationsJournalFlow(data: AllLocationsJournalRequest): Promise<LocationsJournalResponse>;
    getReportLocationFilter(data: LocationFilterRequest): Promise<LocationsFilterResponse>;
    getAllLocationsByClient(data: LocationByClientRequest): Promise<LocationByClientResponse>;
    getAllLocationsByClientSecondary(data: LocationByClientRequest): Promise<LocationByClientResponse>;
}

export interface SecurityLocationInterface {
    createLocation(data?: CreateUpdateLocationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllLocations(data?: LocationRequest, signal?: AbortSignal): Promise<LocationResponse>;
    updateLocation(data?: CreateUpdateLocationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getLocationById(data?: LocationRequest, signal?: AbortSignal): Promise<LocationDetailResponse>;
    inactiveLocation(data?: InactiveLocationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllLocationsJournalFlow(data: AllLocationsJournalRequest, signal?: AbortSignal): Promise<LocationsJournalResponse>;
    getReportLocationFilter(data: LocationFilterRequest, signal?: AbortSignal): Promise<LocationsFilterResponse>;
    getAllLocationsByClient(data: LocationByClientRequest, signal?: AbortSignal): Promise<LocationByClientResponse>;
}

export interface LocationData {
    idLocation?: string;
    idExternalEnterprise?: string;
    name?: string;
    preferedName?: string;
    practiceName?: string;
    practiceType?: string;
    group?: string;
    status?: boolean | string;
    clientName?: string;
    state?: string;
    city?: string;
    address?: string;
    isCorporate;
}

export interface LocationDetailData extends LocationData, GenericResponseData {}

export interface LocationResponse extends GenericResponse {
    data?: LocationData[];
}

export interface LocationRequest extends GenericRequest {
    idLocation?: string;
}

export interface CreateLocationRequest extends LocationData {}

export interface UpdateLocationRequest extends CreateLocationRequest {}

export interface CreateUpdateLocationRequest extends UpdateLocationRequest {}

export interface InactiveLocationRequest {
    idLocation?: string;
}

export interface LocationDetailResponse extends GenericResponse {
    data?: LocationDetailData;
}

export interface LocationDetailData extends GenericResponseData {}

export interface LocationJournalData {
    idLocation: string;
    locationName: string;
    idExternalEnterprise: string;
    clientName: string;
    practiceName: string;
    isActive?: boolean;
}

export interface LocationsJournalResponse extends GenericResponse {
    data?: LocationJournalData[];
}

export interface AllLocationsJournalRequest {
    idExternalEnterprise?: string;
}

export interface LocationFilterRequest {
    filter?: string;
    idExternalEnterprise?: string;
}

export interface LocationsFilterData {
    idLocation: string;
    name: string;
    practiceName: string;
}

export interface LocationsFilterResponse extends GenericResponse {
    data?: any[];
}
