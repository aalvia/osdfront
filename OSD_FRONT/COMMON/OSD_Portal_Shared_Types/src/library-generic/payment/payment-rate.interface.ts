import {
    GenericResponse
} from '..';

export interface PaymentRateControllerInterface {
    insertRate(data?: IInsertRateDataRequest): Promise<GenericResponse>;
    editRate(data?: IEditRateDataRequest): Promise<GenericResponse>;
    getRatesByClient(data?: IGetRatesData): Promise<IRateDataResponse>;
    deleteRate(data?: IDeleteRate): Promise<GenericResponse>;
    getRatesForPayment(data: RateRequest): Promise<RateResponse>;
}

export interface PaymentRateInterface {
    insertRate(data?: IInsertRateDataRequest, signal?: AbortSignal): Promise<GenericResponse>;
    editRate(data?: IEditRateDataRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getRatesByClient(data?: IGetRatesData, signal?: AbortSignal): Promise<IRateDataResponse>;
    deleteRate(data?: IDeleteRate, signal?: AbortSignal): Promise<GenericResponse>;
    getRatesForPayment(data: RateRequest, signal?: AbortSignal): Promise<RateResponse>;
}

export interface IInsertRateDataRequest {
    name: string;
    idExternalEnterprise: string,
    nameExternalEnterprise: string;
    description: string;
    costPerMobile: number;
    costPerLocation: number;
    costPerUser: number;
    discount: number;
}

export interface IEditRateDataRequest {
    idRate: string
    name: string;
    description: string,
    codeProduct: string;
    costPerMobile: number;
    costPerLocation: number;
    costPerUser: number;
    discount: number;
}

export interface IRatesData {
    idRate: string;
    codeProduct: string;
    name: string;
    nameExternalEnterprise: string;
    description: string;
    costPerMobile: number;
    costPerLocation: number;
    costPerUser: number;
    discount: number;
}

export interface IGetRatesData {
    idExternalEnterprise: string
}

export interface IDeleteRate {
    idRate: string,
    codeProduct: string
}

export interface IRateDataResponse extends GenericResponse {
    data: IRatesData[]
}

export interface RateBase {
    idRate?: string;
    idExternalEnterprise?: string;
}

export interface RateData extends RateBase {
    name?: string;
    codeProduct?: string;
}

export interface RateDetailData extends RateData { }

export interface RateResponse extends GenericResponse {
    data?: RateData[];
}

export interface RateRequest extends RateBase { }

export interface CreateRateRequest extends RateDetailData, RateBase { }

export interface UpdateRateRequest extends CreateRateRequest { }

export interface CreateUpdateRateRequest extends UpdateRateRequest { }

export interface DeleteRateRequest extends RateBase { }

export interface RateDetailResponse extends GenericResponse {
    data?: RateDetailData
}

export interface RateDetailRequest extends RateRequest { }