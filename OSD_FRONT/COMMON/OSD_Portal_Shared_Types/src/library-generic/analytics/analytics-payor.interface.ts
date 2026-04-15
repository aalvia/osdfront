import { GenericRequest, GenericResponse } from "..";

export interface AnalyticsPayorControllerInterface {
    createPayor(data?: CreateUpdatePayorRequest): Promise<GenericResponse>;
    getAllPayors(data?: PayorRequest): Promise<PayorResponse>;
    getAllPayorsName(): Promise<PayorNameResponse>;
    getPayorById(data?: PayorDetailRequest): Promise<PayorDetailResponse>;
    updatePayor(data?: CreateUpdatePayorRequest): Promise<GenericResponse>;
    deletePayor(data?: DeletePayorRequest): Promise<GenericResponse>;
    getPayorClients(): Promise<PayorClientsResponse>;
    getAllOsdPayorsTypes(): Promise<PayorTypesResponse>;

}

export interface AnalyticsPayorInterface {
    createPayor(data?: CreateUpdatePayorRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllPayors(data?: PayorRequest, signal?: AbortSignal): Promise<PayorResponse>;
    getAllPayorsName(signal?: AbortSignal): Promise<PayorNameResponse>;
    getPayorById(data?: PayorDetailRequest, signal?: AbortSignal): Promise<PayorDetailResponse>;
    updatePayor(data?: CreateUpdatePayorRequest, signal?: AbortSignal): Promise<GenericResponse>;
    deletePayor(data?: DeletePayorRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getPayorClients(signal?: AbortSignal): Promise<PayorClientsResponse>;
    getAllOsdPayorsTypes(signal?: AbortSignal): Promise<PayorTypesResponse>;
}

export interface PayorBase {
    idExternalEnterprise?: string;
    idPayor?: string;
}

export interface PayorData extends PayorBase {
    externalEnterpriseName?: string;
    nameServerEndpoint?: string;
    payorName?: string;
    osdPayor?: string;
    idPayorGroup?: string[];
}

export interface PayorDetailData extends PayorData { }

export interface PayorResponse extends GenericResponse {
    data?: PayorData[];
}

export interface PayorRequest extends GenericRequest, PayorBase {
    payorsType?: string;
}

export interface CreatePayorRequest extends PayorDetailData { }

export interface UpdatePayorRequest extends PayorDetailData { }

export interface CreateUpdatePayorRequest extends PayorDetailData { }

export interface DeletePayorRequest { }

export interface PayorDetailResponse extends GenericResponse {
    data?: PayorDetailData;
}

export interface PayorDetailRequest extends PayorBase { }

export interface PayorClientsData {
    idExternalEnterprise?: string;
    name?: string;
}

export interface PayorClientsResponse extends GenericResponse {
    data?: PayorClientsData[];
}

export interface PayorNameData extends PayorBase {
    payorName?: string;
}

export interface PayorNameResponse extends GenericResponse {
    data?: PayorNameData[]
}

export interface PayorTypeData {
    code?: string;
    osdPayor?: string;
}

export interface PayorTypesResponse extends GenericResponse {
    data?: PayorTypeData[]
}