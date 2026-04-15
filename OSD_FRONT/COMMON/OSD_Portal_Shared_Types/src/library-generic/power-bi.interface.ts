import { GenericResponse, GenericResponseData, UserReport } from '.';
export interface PowerBIControllerInterface {
    powerbiApiConsumer(data: PowerBiConsumerRequest): Promise<GenericResponse>;
    getReportBI(): Promise<ReportBIResponse>;
    getAllReportsBi(): Promise<ReportsBIResponse>;
    getReportResourcesByReportId(data?: ReportBIResourceRequest): Promise<ReportsBIResourceResponse>;
    insertReportResource(data?: CreateUpdateReportBIResourceRequest): Promise<GenericResponse>;
    updateReportResource(data?: CreateUpdateReportBIResourceRequest): Promise<GenericResponse>;
    deleteReportResource(data?: InactiveReportBIResourceRequest): Promise<GenericResponse>;
    deleteReports(data?: InactivateWorkspaceReportRequest): Promise<GenericResponse>;
    getAllWorkspaces(): Promise<WorkspaceResponse>;
    getReportBiEmbedData(): Promise<ReportBIResponse>;
    getReportResourcesEmbedData(data: ReportResourceEmbedRequest): Promise<ReportResourceEmbedResponse>;
}
export interface PowerBIInterface {
    powerbiApiConsumer(data: PowerBiConsumerRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getReportBI(signal?: AbortSignal): Promise<ReportBIResponse>;
    getAllReportsBi(signal?: AbortSignal): Promise<ReportsBIResponse>;
    getReportResourcesByReportId(data: ReportBIResourceRequest, signal?: AbortSignal): Promise<ReportsBIResourceResponse>;
    insertReportResource(data?: CreateUpdateReportBIResourceRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updateReportResource(data?: CreateUpdateReportBIResourceRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteReportResource(data?: InactiveReportBIResourceRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deleteReports(data?: InactivateWorkspaceReportRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllWorkspaces(signal?: AbortSignal): Promise<WorkspaceResponse>;
    getReportBiEmbedData(signal?: AbortSignal): Promise<ReportBIResponse>;
    getReportResourcesEmbedData(
        data: ReportResourceEmbedRequest,
        signal?: AbortSignal
    ): Promise<ReportResourceEmbedResponse>;
}

export interface PowerBiConsumerRequest {
    idNotification?: string;
}

export interface ReportBIData extends GenericResponseData {
    reportId: string;
    reportName: string;
    embedUrl: string;
    embedToken: string;
    expirationToken?: string;
}
export interface ReportBIResponse extends GenericResponse {
    data: ReportBIData;
}
export interface ReportsBIData extends GenericResponseData {
    codeDataSet: string;
    idReport: string;
    idWorkSpaceReport: string;
    name: string;
}
export interface ReportsBIResourcesData extends GenericResponseData {
    idModuleBi?: string;
    idParent?: string;
    prefix?: string;
    name?: string;
    url?: string;
    icon?: string;
    orderNo?: number;
    pseudoOrderNo?: number;
    idReport?: string;
    idWorkSpaceReport?: string;
}

export interface WorkspaceData extends GenericResponseData {}
export interface WorkspaceResponse extends GenericResponse {
    data: WorkspaceData;
}

export interface InactivateWorkspaceReportRequest {
    idReport: string;
}

export interface ReportResourceEmbedRequest {
    idItemReport: string;
    rls: string;
}
export interface ReportBIResourceRequest {
    idReport: string;
}
export interface CreateReportBIResourceRequest extends ReportsBIResourcesData {}
export interface UpdateReportBIResourceRequest extends CreateReportBIResourceRequest {}
export interface CreateUpdateReportBIResourceRequest extends UpdateReportBIResourceRequest {}
export interface InactiveReportBIResourceRequest {
    idModuleBi: string;
}
export interface ReportResourceEmbedData {
    resources?: UserReport[];
    embedData?: ReportBIData;
}
export interface ReportResourceEmbedResponse extends GenericResponse {
    data?: ReportResourceEmbedData;
}

export interface ReportsBIResponse extends GenericResponse {
    data: ReportsBIData[];
}

export interface ReportsBIResourceResponse extends GenericResponse {
    data: ReportsBIResourcesData[];
}
