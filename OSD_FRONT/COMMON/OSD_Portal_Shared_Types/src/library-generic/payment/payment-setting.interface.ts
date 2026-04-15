import { GenericResponse } from '..';

export interface PaymentSettingControllerInterface {
    insertPaymentSettingCustomer(data?: CreateUpdateSettingPaymentRequest): Promise<GenericResponse>;
    updatePaymentSettingCustomer(data?: CreateUpdateSettingPaymentRequest): Promise<GenericResponse>;
    getPaymentSettingCustomerById(data: SettingPaymentRequest): Promise<SettingPaymentDetailResponse>;
}

export interface PaymentSettingInterface {
    insertPaymentSettingCustomer(data?: CreateUpdateSettingPaymentRequest, signal?: AbortSignal): Promise<GenericResponse>;
    updatePaymentSettingCustomer(data?: CreateUpdateSettingPaymentRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getPaymentSettingCustomerById(data: SettingPaymentRequest, signal?: AbortSignal): Promise<SettingPaymentDetailResponse>;
}

export interface SettingPaymentBase {
    idSettingCustomer?: string;
    idExternalEnterprise?: string;
}

export interface SettingPaymentData extends SettingPaymentBase {
    idRate?: string;
    payPeriod?: string;
    payMethod?: string;
    payType?: string;
    showSubsAlert?: boolean;
}

export interface SettingPaymentRule { }

export interface SettingPaymentDetailData extends SettingPaymentData { }

export interface SettingPaymentResponse extends GenericResponse {
    data?: SettingPaymentData[];
}

export interface SettingPaymentRequest extends SettingPaymentBase { }

export interface CreateSettingPaymentRequest extends SettingPaymentDetailData, SettingPaymentBase { }

export interface UpdateSettingPaymentRequest extends CreateSettingPaymentRequest { }

export interface CreateUpdateSettingPaymentRequest extends UpdateSettingPaymentRequest { }

export interface DeleteSettingPaymentRequest extends SettingPaymentBase { }

export interface SettingPaymentDetailResponse extends GenericResponse {
    data?: SettingPaymentDetailData
}

export interface SettingPaymentDetailRequest extends SettingPaymentRequest { }