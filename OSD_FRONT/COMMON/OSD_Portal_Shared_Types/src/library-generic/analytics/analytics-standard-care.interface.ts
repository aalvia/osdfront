import { GenericRequest, GenericResponse } from '..';

export interface AnalyticsStandardCareControllerInterface {
    createStandardCare(data?: CreateUpdateStandardCareRequest): Promise<GenericResponse>;
    getAllStandardCares(data?: StandardCareRequest): Promise<StandardCareResponse>;
    getStandardCareById(data?: StandardCareDetailRequest): Promise<StandardCareDetailResponse>;
    updateStandardCare(data?: CreateUpdateStandardCareRequest): Promise<GenericResponse>;
    deleteStandardCare(data?: DeleteStandardCareRequest): Promise<GenericResponse>;

    getStandardCareTypes(): Promise<StandardCareTypeResponse>;
    getStandardCareClients(): Promise<StandardCareClientResponse>;
}

export interface AnalyticsStandardCareInterface {
    createStandardCare(data?: CreateUpdateStandardCareRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllStandardCares(data?: StandardCareRequest, signal?: AbortSignal): Promise<StandardCareResponse>;
    getStandardCareById(data?: StandardCareDetailRequest, signal?: AbortSignal): Promise<StandardCareDetailResponse>;
    updateStandardCare(data?: CreateUpdateStandardCareRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteStandardCare(data?: DeleteStandardCareRequest, signal?: AbortSignal): Promise<GenericResponse>;

    getStandardCareTypes(signal?: AbortSignal): Promise<StandardCareTypeResponse>;
    getStandardCareClients(signal?: AbortSignal): Promise<StandardCareClientResponse>;
}

export interface StandardCareBase {}

export interface StandardCareData extends StandardCareBase {}
export interface StandardCareDetailData extends StandardCareData {}
export interface StandardCareResponse extends GenericResponse {}
export interface StandardCareRequest extends GenericRequest {
    idType?: string;
}
export interface CreateStandardCareRequest extends StandardCareDetailData, StandardCareBase {}
export interface UpdateStandardCareRequest extends CreateStandardCareRequest {}
export interface CreateUpdateStandardCareRequest extends UpdateStandardCareRequest {}
export interface DeleteStandardCareRequest extends StandardCareBase {}
export interface StandardCareDetailResponse extends GenericResponse {
    data?: StandardCareDetailData;
}
export interface StandardCareDetailRequest extends StandardCareBase {}

export interface StandardCareTypeData {
    idType?: string;
    typeName?: string;
}

export interface StandardCareClientData {
    idExternalEnterprise?: string;
    clientName?: string;
}

export interface StandardCareTypeResponse {
    data?: StandardCareTypeData;
}
export interface StandardCareClientResponse {
    data?: StandardCareClientData;
}
