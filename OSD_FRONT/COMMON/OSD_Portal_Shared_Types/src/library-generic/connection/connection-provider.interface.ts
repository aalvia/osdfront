import { ClientPrefixResponse, GenericRequest, GenericResponse, IntegrationProviderFormData } from '..';
import { FileDocument, StatusType } from '../..';

export interface ConnectionProviderControllerInterface {
    getAllProviders(): Promise<ProviderConnectionResponse>;
    configProviderIntegration(data: ProviderIntegrationRequest): Promise<GenericResponse>;
    getProviderIntegrations(data: GetProviderIntegrationsRequest): Promise<GetProviderIntegrationsResponse>;
    createConnectionClientUrl(data: ConnectionUrlRequestBase): Promise<CreateConnectionUrlResponse>;
    getListConnection(data: ConnectionUrlRequestBase): Promise<ListConnectionResponse>;
    getUrlConnection(data: GetUrlConnectionRequest): Promise<GetUrlConnectionResponse>;
    getAllClientsWithConnections(): Promise<ClientPrefixResponse>;
    deleteConnectionClient(data: GetUrlConnectionRequest): Promise<GenericResponse>;
    getAllProviderIntegrations(data?: IntegrationConnectionRequest): Promise<IntegrationConnectionResponse>;
    deleteProviderIntegration(data?: DeleteIntegrationConnectionRequest): Promise<GenericResponse>;
    changeApiProviderIntegration(data?: ApiIntegrationConnectionRequest): Promise<GenericResponse>;
    createConnectionProvider(data: CreateUpdateConnectionProviderRequest): Promise<GenericResponse>;
    getAllConnectionProviders(data: ConnectionProviderRequest): Promise<ConnectionProviderResponse>;
    getConnectionProviderById(data: ConnectionProviderDetailRequest): Promise<ConnectionProviderDetailResponse>;
    updateConnectionProvider(data: CreateUpdateConnectionProviderRequest): Promise<GenericResponse>;
    deleteConnectionProvider(data: ConnectionProviderDeleteRequest): Promise<GenericResponse>;
    changeStatusConnectionProvider(data: ConnectionProviderChangeStatusRequest): Promise<GenericResponse>;
    enableAllIntegrationProvider(data: EnableIntegrationProviderRequest): Promise<GenericResponse>;
    listProviderConnections(data: ConnectionUrlRequestBase): Promise<ListConnectionResponse>;
    deleteProviderConnection(data: DeleteProviderConnectionRequest): Promise<GenericResponse>;
    getProviderEmbedApiDeck(data: ProviderEmbedApiDeckRequest): Promise<ProviderEmbedApiDeckResponse>;
    executePipe(data: ExecutePipelineRequest): Promise<GenericResponse>;
    getPipelineStatus(data: ExecutePipelineRequest): Promise<PipelineStatusResponse>;
}

export interface ConnectionProviderInterface {
    getAllProviders(signal?: AbortSignal): Promise<ProviderConnectionResponse>;
    configProviderIntegration(data: ProviderIntegrationRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getProviderIntegrations(
        data: GetProviderIntegrationsRequest,
        signal?: AbortSignal
    ): Promise<GetProviderIntegrationsResponse>;
    createConnectionClientUrl(data: ConnectionUrlRequestBase, signal?: AbortSignal): Promise<CreateConnectionUrlResponse>;
    getListConnection(data: ConnectionUrlRequestBase, signal?: AbortSignal): Promise<ListConnectionResponse>;
    getUrlConnection(data: GetUrlConnectionRequest, signal?: AbortSignal): Promise<GetUrlConnectionResponse>;
    getAllClientsWithConnections(signal?: AbortSignal): Promise<ClientPrefixResponse>;
    deleteConnectionClient(data: GetUrlConnectionRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllProviderIntegrations(
        data?: IntegrationConnectionRequest,
        signal?: AbortSignal
    ): Promise<IntegrationConnectionResponse>;
    deleteProviderIntegration(data?: DeleteIntegrationConnectionRequest, signal?: AbortSignal): Promise<GenericResponse>;
    changeApiProviderIntegration(data?: ApiIntegrationConnectionRequest, signal?: AbortSignal): Promise<GenericResponse>;
    createConnectionProvider(data: CreateUpdateConnectionProviderRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllConnectionProviders(data: ConnectionProviderRequest, signal?: AbortSignal): Promise<ConnectionProviderResponse>;
    getConnectionProviderById(
        data: ConnectionProviderDetailRequest,
        signal?: AbortSignal
    ): Promise<ConnectionProviderDetailResponse>;
    updateConnectionProvider(data: CreateUpdateConnectionProviderRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteConnectionProvider(data: ConnectionProviderDeleteRequest, signal?: AbortSignal): Promise<GenericResponse>;
    changeStatusConnectionProvider(
        data: ConnectionProviderChangeStatusRequest,
        signal?: AbortSignal
    ): Promise<GenericResponse>;
    enableAllIntegrationProvider(data: EnableIntegrationProviderRequest, signal?: AbortSignal): Promise<GenericResponse>;
    listProviderConnections(data: ConnectionUrlRequestBase, signal?: AbortSignal): Promise<ListConnectionResponse>;
    deleteProviderConnection(data: DeleteProviderConnectionRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getProviderEmbedApiDeck(data: ProviderEmbedApiDeckRequest, signal?: AbortSignal): Promise<ProviderEmbedApiDeckResponse>;
    executePipe(data: ExecutePipelineRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getPipelineStatus(data: ExecutePipelineRequest, signal?: AbortSignal): Promise<PipelineStatusResponse>;
}

export interface ProviderType {
    code: string;
    idCatalog: string;
    idDetail: string;
    nameCatalog: string;
    value: string;
}

export interface ProviderItemData {
    idProvider: string;
    idTypeConnection: string;
    nameTypeConnection: string;
    name: string;
    codeConnection: string;
    description: string;
    image: FileDocument;
    status: string;
    url: string;
    urlDomain: string;
    codeIntegration: string;
    embedded?: boolean;
}

export interface ProviderConnectionData {
    providersType: ProviderType[];
    providers: ProviderItemData[];
}

export interface ProviderConnectionResponse extends GenericResponse {
    data?: ProviderConnectionData;
}

export interface Credential {
    key?: string;
    value?: string;
}

export interface ProviderIntegrationRequest {
    idProviderIntegration?: string;
    idProvider?: string;
    credentials?: Credential[];
    environment?: number;
    idExternalEnterprise?: string;
    nameConnection?: string;
}

export interface GetProviderIntegrationsRequest {
    idExternalEnterprise?: string;
    idProviderIntegration?: string;
}

export interface ProviderIntegrationsData {
    idProviderIntegration?: string;
    idProviderIntegrationDetail?: string;
    environment: boolean;
    credentials: Credential[];
    nameConnection: string;
}

export interface GetProviderIntegrationsResponse extends GenericResponse {
    data?: ProviderIntegrationsData;
}

export interface IntegrationFormData {
    environment?: string;
    credentials: Credential[];
}

export interface ConnectionUrlRequestBase extends GenericRequest {
    codeIntegration?: string;
}

export interface CreateConnectionUrlData {
    redirectUrl?: string;
}

export interface CreateConnectionUrlResponse extends GenericResponse {
    data?: CreateConnectionUrlData;
}

export interface ListConnectionData {
    id: string;
    name: string;
    dataSource: string;
    lastModified: string;
    statusConnection: string;
    idAccount?: string;
    api: boolean;
    status: string;
    idProviderIntegration: string;
    idConsumer: string;
}

export interface ListConnectionResponse extends GenericResponse {
    data?: ListConnectionData[];
}

export interface GetUrlConnectionRequest {
    idConnection?: string;
    idAccount?: string;
}

export interface GetUrlConnectionData {
    redirectURL?: string;
}

export interface GetUrlConnectionResponse extends GenericResponse {
    data?: GetUrlConnectionData;
}

export interface IntegrationConnectionBase {
    idProviderIntegration?: string;
}

export interface IntegrationConnectionRequest extends GenericRequest {
    idProvider?: string;
}
export interface IntegrationConnectionData extends IntegrationConnectionBase {
    status?: StatusType;
    api?: boolean;
}
export interface IntegrationConnectionResponse extends GenericResponse {
    data?: IntegrationConnectionData[];
}

export interface DeleteIntegrationConnectionRequest extends IntegrationConnectionBase {}

export interface ApiIntegrationConnectionRequest extends IntegrationConnectionBase {
    api?: boolean;
}

export interface ConnectionProviderBase {
    idProvider?: string;
}
export interface ConnectionProviderData extends ConnectionProviderBase, IntegrationProviderFormData {
    api?: boolean;
    providerName?: string;
    nameTypeConnection?: string;
    name?: string;
    codeConnection?: string;
    codeIntegration?: string;
    description?: string;
    image?: FileDocument;
    providerImg?: string;
    urlDomain?: string;
    url?: string;
    status?: string;
    apiProvider?: string;
    idTypeConnection?: string;
    hasIntegrationForm?: boolean;
}
export interface ConnectionProviderDetailData extends ConnectionProviderData {}
export interface CreateConnectionProviderRequest extends ConnectionProviderData {}
export interface UpdateConnectionProviderRequest extends CreateConnectionProviderRequest {}
export interface CreateUpdateConnectionProviderRequest extends CreateConnectionProviderRequest {}
export interface ConnectionProviderRequest extends GenericRequest {}
export interface ConnectionProviderDetailRequest extends ConnectionProviderBase {}
export interface ConnectionProviderDeleteRequest extends ConnectionProviderBase {}
export interface ConnectionProviderChangeStatusRequest extends ConnectionProviderBase {
    status: boolean;
}
export interface ConnectionProviderResponse extends GenericResponse {
    data?: ConnectionProviderData[];
}
export interface ConnectionProviderDetailResponse extends GenericResponse {
    data?: ConnectionProviderDetailData;
}

export interface EnableIntegrationProviderRequest {
    idExternalEnterprise?: string;
    idProvider?: string;
}

export interface DeleteProviderConnectionRequest {
    codeIntegration?: string;
    idConsumer?: string;
}

export interface ProviderEmbedApiDeckRequest {
    codeIntegration: string;
    idExternalEnterprise: string;
    idConsumer?: string;
}

export interface ProviderEmbedApiDeckResponse extends GenericResponse {
    data?: CreateConnectionUrlData;
}

export interface ExecutePipelineRequest {
    idProvider: string;
    idExternalEnterprise: string;
    codeIntegration: string;
}

export interface PipelineStatusData {
    executed: boolean;
}

export interface PipelineStatusResponse extends GenericResponse {
    data?: PipelineStatusData;
}
