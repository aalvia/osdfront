import {
    GenericResponse
} from '..';

export interface ConnectionEndpointControllerInterface {
    apiProviderLocation(data: ApiProviderLocationRequest): Promise<GenericResponse>
}

export interface ConnectionEndpointInterface {
    apiProviderLocation(data: ApiProviderLocationRequest, signal?: AbortSignal): Promise<GenericResponse>
}

export interface ApiProviderLocationRequest {
    idEndpoint?: string;
    idLocationDetail?: string;
    api?: boolean;
    idProviderLocation?: string;
}