import { GenericRequest, GenericResponse, PaginationRequest } from '..';

export interface AnalyticsOsCodeControllerInterface {
    createOsCode(data: CreateUpdateOsCodeRequest): Promise<GenericResponse>;
    getAllOsCodes(data: OsCodeRequest): Promise<OsCodeResponse>;
    getOsCodeById(data: OsCodeDetailRequest): Promise<OsCodeDetailResponse>;
    updateOsCode(data: CreateUpdateOsCodeRequest): Promise<GenericResponse>;
    deleteOsCode(data: DeleteOsCodeRequest): Promise<GenericResponse>;
    getOsCodeClients(): Promise<OsCodeClientsResponse>;
    createOsCodeCategory(data: OsCodeCategoryRequest): Promise<GenericResponse>;
    getAllKpisStandards(): Promise<KpiStandardResponse>;
    getAllApiCodes(data: ApiCodesRequest): Promise<ApiCodesResponse>;
    getAllKpis(data: KpiListRequest): Promise<KpiListResponse>;
    updateOsCodeCategory(data: UpdateOsCodeCategoryRequest): Promise<GenericResponse>;
    deleteOsCodeCategory(data: DeleteOsCodeCategoryRequest): Promise<GenericResponse>;
}

export interface AnalyticsOsCodeInterface {
    createOsCode(data: CreateUpdateOsCodeRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllOsCodes(data: OsCodeRequest, signal?: AbortSignal): Promise<OsCodeResponse>;
    getOsCodeById(data: OsCodeDetailRequest, signal?: AbortSignal): Promise<OsCodeDetailResponse>;
    updateOsCode(data: CreateUpdateOsCodeRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteOsCode(data: DeleteOsCodeRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getOsCodeClients(signal?: AbortSignal): Promise<OsCodeClientsResponse>;
    createOsCodeCategory(data: OsCodeCategoryRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllKpisStandards(signal?: AbortSignal): Promise<KpiStandardResponse>;
    getAllApiCodes(data: ApiCodesRequest, signal?: AbortSignal): Promise<ApiCodesResponse>;
    getAllKpis(data: KpiListRequest, signal?: AbortSignal): Promise<KpiListResponse>;
    updateOsCodeCategory(data: UpdateOsCodeCategoryRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteOsCodeCategory(data: DeleteOsCodeCategoryRequest, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface OsCodeBase {
    idCodeOs?: string;
    idExternalEnterprise?: string;
}

export interface OsCodeFilter extends GenericRequest {}

export interface OsCodeData extends OsCodeBase {
    idKpi?: string;
    idType?: string;
    category?: string;
    nameClient?: string;
    codes?: string[];
}

export interface OsCodeDetailData extends OsCodeData {}

export interface OsCodeResponse extends GenericResponse {
    data: OsCodeData[];
}

export interface OsCodeRequest extends OsCodeFilter {}

export interface CreateOsCodeRequest extends OsCodeDetailData, OsCodeBase {}

export interface UpdateOsCodeRequest extends CreateOsCodeRequest {}

export interface CreateUpdateOsCodeRequest extends UpdateOsCodeRequest {}

export interface DeleteOsCodeRequest extends OsCodeBase {}

export interface OsCodeDetailResponse extends GenericResponse {
    data: OsCodeDetailData;
}

export interface OsCodeDetailRequest extends OsCodeBase {}

export interface OsCodeClientsData {
    idExternalEnterprise?: string;
    name?: string;
}

export interface OsCodeClientsResponse extends GenericResponse {
    data: OsCodeClientsData;
}

export interface OsCodeCategoryRequest {
    idKpiStandard?: string;
    idType: string;
    category: string;
    idExternalEnterprise?: string;
    codes?: string[];
    isStandard?: boolean;
}

export interface UpdateOsCodeCategoryRequest extends OsCodeCategoryRequest {
    idKpi?: string;
    kpis?: string;
    codes?: string[];
}

export interface KpiStandardData {
    idKpiStandard: string;
    category: string;
}

export interface KpiStandardResponse extends GenericResponse {
    data: KpiStandardData;
}

export interface ApiCodesData {
    idAdaStandard: string;
    code: string;
    description: string;
}

export interface ApiCodesResponse extends GenericResponse {
    data: ApiCodesData;
}

export interface ApiCodesRequest {
    idExternalEnterprise?: string;
}

export interface KpiListRequest extends PaginationRequest, OsCodeFilter {}

export interface KpiListData {
    idKpi?: string;
    idType?: string;
    category?: string;
    clientName?: string;
    codes?: string[];
    kpis?: string;
}

export interface KpiListResponse extends GenericResponse {
    data: KpiListData[];
}

export interface DeleteOsCodeCategoryRequest {
    idKpi?: string;
    kpis?: string;
}
