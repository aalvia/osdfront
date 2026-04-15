import { PaginationRequest, ResponseCodeDB } from '.';

export interface GenericResponse {
    status: ResponseCodeDB;
    message?: string;
    rawStatus?: string;
    data?: any;
    [x: string]: any;
}

export interface GenericResponseData {
    message?: string;
}

export interface GenericRequest extends PaginationRequest {
    idExternalEnterprise?: string;
    search?: string;
    numberPage?: number;
    totalRow?: number;
    field?: string;
    order?: number;
    status?: string;
}
