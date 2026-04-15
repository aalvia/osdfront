import { GenericRequest, GenericResponse, GenericResponseData } from '../';
import { DropdownOption, FileDocument, ImageFile } from '../../ui-components';

export interface SecurityClientControllerInterface {
    createClient(data?: CreateUpdateClientRequest): Promise<GenericResponse>;
    getAllClients(data: ClientRequest): Promise<ClientResponse>;
    getAllActiveClients(): Promise<ClientResponse>;
    getAllActiveClientsForProviders(): Promise<ClientsForProvidersResponse>;
    updateClient(data?: CreateUpdateClientRequest): Promise<GenericResponse>;
    getClientById(data?: ClientRequest): Promise<ClientDetailResponse>;
    inactiveClient(data?: InactiveClientRequest): Promise<GenericResponse>;
    getClientsWithRelatedReport(): Promise<ClientRelatedReportResponse>;
    getAllClientsByUser(): Promise<ClientRelatedReportResponse>;
    getClientsWithRelatedReportBI(): Promise<ClientRelatedReportResponse>;
    getClientsByPrefix(data: ClientPrefixRequest): Promise<ClientPrefixResponse>;
}

export interface SecurityClientInterface {
    createClient(data?: CreateUpdateClientRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllClients(data: ClientRequest, signal?: AbortSignal): Promise<ClientResponse>;
    getAllActiveClients(signal?: AbortSignal): Promise<ClientResponse>;
    getAllActiveClientsForProviders(signal?: AbortSignal): Promise<ClientsForProvidersResponse>;
    updateClient(data?: CreateUpdateClientRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getClientById(data?: ClientRequest, signal?: AbortSignal): Promise<ClientDetailResponse>;
    inactiveClient(data?: InactiveClientRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getClientsWithRelatedReport(signal?: AbortSignal): Promise<ClientRelatedReportResponse>;
    getAllClientsByUser(signal?: AbortSignal): Promise<ClientRelatedReportResponse>;
    getClientsWithRelatedReportBI(signal?: AbortSignal): Promise<ClientRelatedReportResponse>;
    getClientsByPrefix(data: ClientPrefixRequest, signal?: AbortSignal): Promise<ClientPrefixResponse>;
}

export interface ClientBaseRequest {
    idExternalEnterprise: string;
}

export interface ClientDataBase {
    email: string;
    idExternalEnterprise: string;
    idTax: string;
    name: string;
    phone: string;
    status?: boolean | string;
    idRate?: string;
}

export interface ClientData extends ClientDataBase {
    logo: string;
}

export interface ClientResponse extends GenericResponse {
    data?: ClientData[];
}

export interface ClientsForProvidersResponse extends GenericResponse {
    data?: DropdownOption[];
}

export interface InactiveClientRequest {
    idExternalEnterprise: string;
}

export interface ClientRequest extends GenericRequest {}

export interface CreateClientRequest {
    taxId?: string;
    name?: string;
    email?: string;
    phone?: string;
    logo?: ImageFile;
    status?: boolean;
    idRate?: string;
    timezone?: string;
}

export interface UpdateClientRequest extends CreateClientRequest {
    idExternalEnterprise?: string;
}

export interface CreateUpdateClientRequest extends UpdateClientRequest {}

export interface ClientDetailResponse extends GenericResponse {
    data: ClientDetailData;
}

export interface ClientDetailData extends ClientDataBase, GenericResponseData {
    logo?: FileDocument;
}

export interface ClientRelatedReportData {
    idExternalEnterprise: string;
    name: string;
    logo?: FileDocument;
    email?: string;
    reports?: number;
    enterprisePhone?: string;
    idTax?: string;
}

export interface ClientRelatedReportResponse extends GenericResponse {
    data?: ClientRelatedReportData;
}

export interface ClientPrefixRequest {
    prefix?: string;
}

export interface ClientPrefixData {
    idExternalEnterprise?: string;
    name?: string;
    clientName?: string;
}

export interface ClientPrefixResponse extends GenericResponse {
    data?: ClientPrefixData[];
}
