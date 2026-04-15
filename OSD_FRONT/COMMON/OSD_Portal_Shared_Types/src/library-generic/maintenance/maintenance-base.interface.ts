import { GenericResponse, PaginationRequest } from "..";

export interface MaintenanceBaseControllerInterface {
    handleMaintenance(data?: CreateUpdateMaintenanceRequest): Promise<GenericResponse>;
    getMaintenanceByIdLegacy(data?: MaintenanceRequest): Promise<MaintenanceResponse>;
    updateMaintenance(data?: CreateUpdateMaintenanceRequest): Promise<GenericResponse>;
    refreshWebApp(): Promise<GenericResponse>;
}

export interface MaintenanceBaseInterface {
    handleMaintenance(data?: CreateUpdateMaintenanceRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getMaintenanceByIdLegacy(data?: MaintenanceRequest, signal?: AbortSignal): Promise<MaintenanceResponse>;
    updateMaintenance(data?: CreateUpdateMaintenanceRequest, signal?: AbortSignal): Promise<GenericResponse>;
    refreshWebApp(signal?: AbortSignal): Promise<GenericResponse>;
}


export interface MaintenanceBase {

}

export interface MaintenanceData extends MaintenanceBase {

}

export interface MaintenanceDetailData extends MaintenanceData {

}

export interface MaintenanceResponse extends GenericResponse {
    data?: MaintenanceData[];
}

export interface MaintenanceRequest extends PaginationRequest, MaintenanceBase { }

export interface CreateMaintenanceRequest extends MaintenanceDetailData, MaintenanceBase { }

export interface UpdateMaintenanceRequest extends CreateMaintenanceRequest { }

export interface CreateUpdateMaintenanceRequest extends UpdateMaintenanceRequest { }

export interface DeleteMaintenanceRequest extends MaintenanceBase { }

export interface MaintenanceDetailResponse extends GenericResponse {
    data?: MaintenanceDetailData
}

export interface MaintenanceDetailRequest extends MaintenanceRequest { }