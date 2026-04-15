import { Credential, GenericRequest, GenericResponse, PaginationRequest } from '..';
import { FileDocument } from '../../ui-components';

export interface ConnectionLocationControllerInterface {
    createProviderLocation(data: CreateUpdateProviderLocationRequest): Promise<GenericResponse>;
    getAllProviderByLocation(data: ProviderLocationRequest): Promise<ProviderLocationResponse>;
    getProviderLocationById(data: ProviderLocationDetailRequest): Promise<ProviderLocationDetailResponse>;
    updateProviderLocation(data: CreateUpdateProviderLocationRequest): Promise<GenericResponse>;
    deleteProviderLocation(data: DeleteProviderLocationRequest): Promise<GenericResponse>;

    getLocationsByClient(data: LocationsByClientRequest): Promise<LocationByClientResponse>;

    getAllConnectionByIntegrations(data: GetConnectionByIntegrationRequest): Promise<ConnectionByIntegrationResponse>;

    getConnectionDetailById(data: LocationConnectionDetailRequest): Promise<LocationConnectionDetailResponse>;
    createUpdateConnectionDetail(data: CreateUpdateLocationConnectionDetailRequest): Promise<GenericResponse>;
}

export interface ConnectionLocationInterface {
    createProviderLocation(data: CreateUpdateProviderLocationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllProviderByLocation(data: ProviderLocationRequest, signal?: AbortSignal): Promise<ProviderLocationResponse>;
    getProviderLocationById(
        data: ProviderLocationDetailRequest,
        signal?: AbortSignal
    ): Promise<ProviderLocationDetailResponse>;
    updateProviderLocation(data: CreateUpdateProviderLocationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteProviderLocation(data: DeleteProviderLocationRequest, signal?: AbortSignal): Promise<GenericResponse>;

    getLocationsByClient(data: LocationsByClientRequest, signal?: AbortSignal): Promise<LocationByClientResponse>;

    getAllConnectionByIntegrations(
        data: GetConnectionByIntegrationRequest,
        signal?: AbortSignal
    ): Promise<ConnectionByIntegrationResponse>;

    getConnectionDetailById(
        data: LocationConnectionDetailRequest,
        signal?: AbortSignal
    ): Promise<LocationConnectionDetailResponse>;
    createUpdateConnectionDetail(
        data: CreateUpdateLocationConnectionDetailRequest,
        signal?: AbortSignal
    ): Promise<GenericResponse>;
}

export interface ProviderLocationBase {
    idProviderLocation?: string;
}

export interface ProviderLocationData extends ProviderLocationBase {
    idProvider?: string;
    idLocationDetail?: string;
    idEndpoint?: string;
    idLocation?: string;
    name?: string;
    codeConnection?: string;
    description?: string;
    idTypeConnection?: string;
    typeConnection?: string;
    api?: boolean;
    status?: string;
    hasDetail?: boolean;
    image?: FileDocument;
}

export interface ProviderLocationDetailData extends ProviderLocationData {
    idProviderIntegration?: string;
    providerName?: string;
    credentials?: Credential[];
}

export interface CreateProviderLocationRequest extends ProviderLocationDetailData { }
export interface UpdateProviderLocationRequest extends CreateProviderLocationRequest { }
export interface CreateUpdateProviderLocationRequest extends UpdateProviderLocationRequest { }

export interface DeleteProviderLocationRequest extends UpdateProviderLocationRequest { }

export interface ProviderLocationRequest extends GenericRequest {
    idLocation?: string;
}

export interface ProviderLocationResponse extends GenericResponse {
    data?: ProviderLocationData[];
}

export interface ProviderLocationDetailRequest extends ProviderLocationBase, PaginationRequest { }

export interface ProviderLocationDetailResponse extends GenericResponse {
    data?: ProviderLocationDetailData;
}

export interface LocationByClientResponse extends GenericResponse {
    data?: LocationByClientData[];
}

export interface LocationByClientRequest {
    idExternalEnterprise?: string;
}

export interface LocationsByClientRequest {
    idExternalEnterprise?: string;
    idProvider?: string;
}

export interface LocationByClientData {
    idLocation?: string;
    name?: string;
}

export interface GetConnectionByIntegrationRequest {
    idProvider: string;
    idExternalEnterprise?: string;
}

export interface ConnectionByIntegrationData {
    idProviderIntegration: string;
    name: string;
}

export interface ConnectionByIntegrationResponse extends GenericResponse {
    data?: ConnectionByIntegrationData[];
}

export interface LocationConnectionBase {
    idProviderLocation?: string;
}
export interface LocationConnectionDetailData extends LocationConnectionBase {
    credentials?: Credential[];
    idProviderLocationDetail?: string;
}
export interface CreateLocationConnectionDetailRequest extends LocationConnectionDetailData { }
export interface UpdateLocationConnectionDetailRequest extends CreateLocationConnectionDetailRequest { }
export interface CreateUpdateLocationConnectionDetailRequest extends UpdateLocationConnectionDetailRequest { }
export interface LocationConnectionDetailRequest extends LocationConnectionBase { }
export interface LocationConnectionDetailResponse extends GenericResponse {
    data?: LocationConnectionDetailData;
}
