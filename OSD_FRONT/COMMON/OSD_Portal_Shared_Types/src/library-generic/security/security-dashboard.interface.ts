import {
    GenericResponse,
    PaginationRequest
} from '..';

export interface SecurityDashboardControllerInterface {
    getDashboardCardData(): Promise<DashboardCardResponse>;
    getAuditLog(data?: AuditLogRequest): Promise<AuditLogResponse>;
}

export interface SecurityDashboardInterface {
    getDashboardCardData(signal?: AbortSignal): Promise<DashboardCardResponse>;
    getAuditLog(data?: AuditLogRequest, signal?: AbortSignal): Promise<AuditLogResponse>;
}

export interface DashboardCard {

}

export interface DashboardCardResponse extends GenericResponse {
    data?: DashboardCard
}

export interface AuditLog {
    idMessageLog?: string;
    type?: string;
    dateExecution?: string;
    microServiceName?: string;
    serviceName?: string;
    httpResponseCode?: string;
    messageIn?: string;
    messageOut?: string;
    errorProduce?: string
}

export interface AuditLogResponse extends GenericResponse {
    data?: AuditLog[]
}

export interface AuditLogRequest extends PaginationRequest {
    search?: string;
    type?: string;
}