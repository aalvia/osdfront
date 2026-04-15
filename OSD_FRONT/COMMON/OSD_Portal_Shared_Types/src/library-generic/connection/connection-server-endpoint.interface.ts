import { GenericResponse, GenericResponseData, PaginationRequest } from '..';

export interface ConnectionServerEndpointControllerInterface {
    createServerEndpoint(data?: CreateUpdateEndpointRequest): Promise<GenericResponse>;
    getAllServerEndpoints(data?: EndpointRequest): Promise<EndpointResponse>;
    updateServerEndpoint(data?: CreateUpdateEndpointRequest): Promise<GenericResponse>;
    getServerEndpointById(data?: EndpointRequest): Promise<EndpointDetailResponse>;
    deleteServerEndpoint(data?: InactiveEndpointRequest): Promise<GenericResponse>;
    apiServerEndpoint(data?: ApiServerEndpointRequest): Promise<GenericResponse>;

    getProviderByConnType(data: ProviderConnectionTypeRequest): Promise<ProviderConnectionTypeResponse>
}

export interface ConnectionServerEndpointInterface {
    createServerEndpoint(data?: CreateUpdateEndpointRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllServerEndpoints(data?: EndpointRequest, signal?: AbortSignal): Promise<EndpointResponse>;
    updateServerEndpoint(data?: CreateUpdateEndpointRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getServerEndpointById(data?: EndpointRequest, signal?: AbortSignal): Promise<EndpointDetailResponse>;
    deleteServerEndpoint(data?: InactiveEndpointRequest, signal?: AbortSignal): Promise<GenericResponse>;
    apiServerEndpoint(data?: ApiServerEndpointRequest, signal?: AbortSignal): Promise<GenericResponse>;

    getProviderByConnType(data: ProviderConnectionTypeRequest, signal?: AbortSignal): Promise<ProviderConnectionTypeResponse>
}

export interface EndpointData {
    idServerEndpoint: string;
    idClinicServer: string;
    name: string;
    payors: string;
    procedureCode: string;
    provider: string;
    activeApi?: string;
    status?: string
}

export interface EndpointDetailData extends GenericResponseData {
    idServerEndpoint: string;
    idClinicServer: string;
    name: string;
    payors: string;
    procedureCode: string;
    provider: string;
    activeApi?: boolean;
    status?: boolean
}

export interface EndpointResponse extends GenericResponse {
    data?: EndpointData[];
}

export interface EndpointRequest extends PaginationRequest {
    idServerEndpoint?: string
}

export interface CreateEndpointRequest {
    idServerEndpoint: string;
    idClinicServer: string;
    name: string;
    payors: string;
    procedureCode: string;
    provider: string;
}

export interface UpdateEndpointRequest extends CreateEndpointRequest {
    activeApi?: boolean;
    status?: boolean
}

export interface CreateUpdateEndpointRequest extends UpdateEndpointRequest { }

export interface InactiveEndpointRequest {
    idServerEndpoint?: string;
}

export interface EndpointDetailResponse extends GenericResponse {
    data?: EndpointData
}

export interface EndpointDetailData extends GenericResponseData { }

export interface ApiServerEndpointRequest {
    idServerEndpoint?: string;
    api?: number;
}

export interface ProviderConnectionTypeRequest {
    idTypeConnection: string;
}

export interface ProviderConnectionTypeData {
    idProvider?: string;
    idTypeConnection?: string;
    name?: string;
}

export interface ProviderConnectionTypeResponse extends GenericResponse {
    data?: ProviderConnectionTypeData[]
}