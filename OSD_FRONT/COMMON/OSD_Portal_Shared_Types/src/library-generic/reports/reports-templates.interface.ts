import { CatalogKey, GenericResponse, MassiveImportType, PaginationRequest } from '..';
import { FileDocument, FileType } from '../../ui-components';

export interface ReportsTemplatesControllerInterface {
    getAllReportsTemplate(data: GetReportsTemplatesRequest): Promise<ReportsTemplatesListResponse>;
    getReportTemplateById(data: ReportTemplateDetailRequest): Promise<ReportTemplateDetailResponse>;
    createReportTemplate(data: CreateUpdateReportTemplateRequest): Promise<GenericResponse>;
    updateReportTemplate(data: CreateUpdateReportTemplateRequest): Promise<GenericResponse>;
    deleteReportTemplate(data: ReportTemplateDetailRequest): Promise<GenericResponse>;
    downloadReportTemplate(data: DownloadReportRequest): Promise<DownloadReportResponse>;
    generateReportFinancial(data: CreateUpdateAccountingReportRequest): Promise<GenericResponse>;
    getReportTemplateClients(): Promise<ReportTemplateClientsResponse>;
    massiveImport(data?: MassiveImportRequest): Promise<GenericResponse>;
    getImportTemplate(data?: ImportTemplateRequest): Promise<ImportTemplateResponse>;
}

export interface ReportsTemplatesInterface {
    getAllReportsTemplate(data: GetReportsTemplatesRequest, signal?: AbortSignal): Promise<ReportsTemplatesListResponse>;
    getReportTemplateById(data: ReportTemplateDetailRequest, signal?: AbortSignal): Promise<ReportTemplateDetailResponse>;
    createReportTemplate(data: CreateUpdateReportTemplateRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updateReportTemplate(data: CreateUpdateReportTemplateRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteReportTemplate(data: ReportTemplateDetailRequest, signal?: AbortSignal): Promise<GenericResponse>;
    downloadReportTemplate(data: DownloadReportRequest, signal?: AbortSignal): Promise<DownloadReportResponse>;
    generateReportFinancial(data: CreateUpdateAccountingReportRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getReportTemplateClients(signal?: AbortSignal): Promise<ReportTemplateClientsResponse>;
    massiveImport(data?: MassiveImportRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getImportTemplate(data?: ImportTemplateRequest, signal?: AbortSignal): Promise<ImportTemplateResponse>;
}

export interface ReportsTemplatesFilter {
    search?: string;
    idExternalEnterprise?: string;
}

export interface GetReportsTemplatesRequest extends PaginationRequest, ReportsTemplatesFilter {}

export interface ReportsTemplatesListData {
    idReport: string;
    idExternalEnterprise: string;
    name: string;
    fileName: string;
    createdAt: string;
    url: string;
}

export interface ReportsTemplatesListResponse extends GenericResponse {
    data?: ReportsTemplatesListData[];
}

export interface ReportTemplateDetailRequest {
    idReport: string;
}

export interface ReportTemplateDetail {
    idReport: string;
    idExternalEnterprise: string;
    name: string;
    fileName: string;
    createdAt: string;
    type?: FileType;
    size?: number;
    ext?: string;
    base64?: string;
    url?: string;
    mimeType?: string;
}

export interface ReportTemplateDetailResponse extends GenericResponse {
    data?: ReportTemplateDetail;
}

export interface CreateReportTemplateRequest {
    reportName?: string;
    file?: FileDocument;
    idExternalEnterprise?: string;
}

export interface CreateUpdateReportTemplateRequest extends CreateReportTemplateRequest {
    idReport?: string;
}

export interface DownloadReportRequest {
    idReport?: string;
}

export interface DownloadReportResponse extends GenericResponse {
    data?: FileDocument;
}

export interface CreateAccountingReportRequest {
    bookIds: string[];
    url: string;
    filterBy: string;
    searchValue: any;
    date: string;
    isConsolidateSheet: boolean;
    isIndividualSheet: boolean;
    isIncludeCorporate: boolean;
    idNotification: string;
    idUser: string;
}

export interface CreateUpdateAccountingReportRequest extends CreateAccountingReportRequest {
    idReport?: string;
    idExternalEnterprise?: string;
}

export interface ReportTemplateClientsData {
    idExternalEnterprise?: string;
    name?: string;
}

export interface ReportTemplateClientsResponse extends GenericResponse {
    data?: ReportTemplateClientsData[];
}

export interface MassiveImportRequest {
    idExternalEnterprise?: string;
    file: FileDocument;
    idNotification: string;
    type: MassiveImportType;
}

export interface ImportTemplateRequest {
    type: CatalogKey;
    idExternalEnterprise?: string;
    idNotification?: string;
}

export interface ImportTemplateResponse extends GenericResponse {
    data?: FileDocument;
}
