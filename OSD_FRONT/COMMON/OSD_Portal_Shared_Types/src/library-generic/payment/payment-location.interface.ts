import { GenericResponse } from '..';

export interface PaymentLocationControllerInterface {
    getPaymentLocationsById(data: LocationPaymentRequest): Promise<LocationPaymentDetailResponse>;
}

export interface PaymentLocationInterface {
    getPaymentLocationsById(data: LocationPaymentRequest, signal?: AbortSignal): Promise<LocationPaymentDetailResponse>;
}

export interface LocationPaymentBase {
    idExternalEnterprise?: string;
}

export interface LocationPaymentData extends LocationPaymentBase {
    billableLocation?: number;
    nonBillableLocation?: number;
}

export interface LocationPaymentRule { }

export interface LocationPaymentDetailData extends LocationPaymentData { }

export interface LocationPaymentResponse extends GenericResponse {
    data?: LocationPaymentData[];
}

export interface LocationPaymentRequest extends LocationPaymentBase { }

export interface CreateLocationPaymentRequest extends LocationPaymentDetailData, LocationPaymentBase { }

export interface UpdateLocationPaymentRequest extends CreateLocationPaymentRequest { }

export interface CreateUpdateLocationPaymentRequest extends UpdateLocationPaymentRequest { }

export interface DeleteLocationPaymentRequest extends LocationPaymentBase { }

export interface LocationPaymentDetailResponse extends GenericResponse {
    data?: LocationPaymentDetailData
}

export interface LocationPaymentDetailRequest extends LocationPaymentRequest { }