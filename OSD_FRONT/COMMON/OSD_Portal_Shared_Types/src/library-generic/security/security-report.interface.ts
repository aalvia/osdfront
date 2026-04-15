import { GenericRequest, GenericResponse, GenericResponseData, ResourceData } from '..';

export interface SecurityReportControllerInterface {
    createReport(data?: CreateUpdateReportRequest): Promise<GenericResponse>;
    getAllReports(data?: ReportRequest): Promise<ReportResponse>;
    updateReport(data?: CreateUpdateReportRequest): Promise<GenericResponse>;
    getReportById(data?: ReportRequest): Promise<ReportDetailResponse>;
    inactiveReport(data?: InactiveReportRequest): Promise<GenericResponse>;
    getAllReportResourcesByReport(data: ReportResourcesRequest): Promise<ReportResourceResponse>;
    getReportByClient(data?: ReportClientRequest): Promise<ReportClientResponse>;
    getAllReportsByUser(data: ReportClientRequest): Promise<ReportClientResponse>;
    getReportsByClientBI(data: ReportClientRequest): Promise<ReportClientBIResponse>;
    getAllRlsByReport(data: RlsReportRequest): Promise<RlsReportResponse>;
}

export interface SecurityReportInterface {
    createReport(data?: CreateUpdateReportRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllReports(data?: ReportRequest, signal?: AbortSignal): Promise<ReportResponse>;
    updateReport(data?: CreateUpdateReportRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getReportById(data?: ReportRequest, signal?: AbortSignal): Promise<ReportDetailResponse>;
    inactiveReport(data?: InactiveReportRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllReportResourcesByReport(data: ReportResourcesRequest, signal?: AbortSignal): Promise<ReportResourceResponse>;
    getReportByClient(data?: ReportClientRequest, signal?: AbortSignal): Promise<ReportClientResponse>;
    getAllReportsByUser(data: ReportClientRequest, signal?: AbortSignal): Promise<ReportClientResponse>;
    getReportsByClientBI(data?: ReportClientRequest, signal?: AbortSignal): Promise<ReportClientBIResponse>;
    getAllRlsByReport(data: RlsReportRequest, signal?: AbortSignal): Promise<RlsReportResponse>;
}

export interface ReportClientRequest {
    idExternalEnterprise: string;
}

export interface ReportClientData extends GenericResponseData {
    abbreviation: string;
    idItemReport: string;
    name: string;
    rls: string;
}

export interface ReportClientResponse extends GenericResponse {
    data: ReportClientData;
}

export interface ReportData {
    abbreviation?: string;
    externalName?: string;
    idExternalEnterprise?: string;
    nameClient?: string;
    idReport?: string;
    idItemReport?: string;
    name?: string;
    rls?: string;
    status?: boolean | string;
    description?: string;
}

export interface ReportResponse extends GenericResponse {
    data?: ReportData[];
}

export interface InactiveReportRequest {}

export interface ReportRequest extends GenericRequest {
    idItemReport?: string;
}

export interface CreateReportRequest {
    report?: CreateUpdateReport;
    resources?: CreateUpdateResourceReport[];
}

export interface UpdateReportRequest extends CreateReportRequest {}

export interface CreateUpdateReport extends ReportData {
    idReport?: string;
}

export interface CreateUpdateResourceReport extends ResourceReportData {}

export interface CreateUpdateReportRequest extends UpdateReportRequest {}

export interface ReportDetailResponse extends GenericResponse {
    data: ReportDetailData;
}

export interface ReportDetailData extends GenericResponseData {
    data?: {
        report?: ReportData;
        resources?: ResourceReportData[];
    };
}

export interface ResourceReportData extends ResourceData {
    idModuleBi?: string;
    idReportModule?: string;
    subMenu?: string;
}

export interface ReportResourceData extends ResourceReportData, GenericResponseData {}

export interface ReportResourceResponse extends GenericResponse {
    data: ReportResourceData;
}

export interface ReportClientBIData {
    idItemReport: string;
    name: string;
    rls?: string;
}

export interface ReportClientBIResponse extends GenericResponse {
    data?: ReportClientBIData[];
}

export interface ReportResourcesRequest {
    idReport: string;
}

export interface RlsReportRequest {
    idReport?: string;
}

export interface RlsReportData {
    idReportRls?: string;
    rls?: string;
}

export interface RlsReportResponse {
    data?: RlsReportData[];
}
