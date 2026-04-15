import { GenericRequest, GenericResponse } from '..';

export interface AnalyticsOrthodonticTreatmentControllerInterface {
    createOrthodonticTreatment(data?: CreateUpdateOrthodonticTreatmentRequest): Promise<GenericResponse>;
    getAllOrthodonticsTreatments(data?: OrthodonticTreatmentRequest): Promise<OrthodonticTreatmentResponse>;
    getOrthodonticTreatmentById(data?: OrthodonticTreatmentDetailRequest): Promise<OrthodonticTreatmentDetailResponse>;
    updateOrthodonticTreatment(data?: CreateUpdateOrthodonticTreatmentRequest): Promise<GenericResponse>;
    deleteOrthodonticTreatment(data?: DeleteOrthodonticTreatmentRequest): Promise<GenericResponse>;
    getOrthodonticTreatmentClients(): Promise<OrthodonticTreatmentClientsResponse>;
}

export interface AnalyticsOrthodonticTreatmentInterface {
    createOrthodonticTreatment(
        data?: CreateUpdateOrthodonticTreatmentRequest,
        signal?: AbortSignal
    ): Promise<GenericResponse>;
    getAllOrthodonticsTreatments(
        data?: OrthodonticTreatmentRequest,
        signal?: AbortSignal
    ): Promise<OrthodonticTreatmentResponse>;
    getOrthodonticTreatmentById(
        data?: OrthodonticTreatmentDetailRequest,
        signal?: AbortSignal
    ): Promise<OrthodonticTreatmentDetailResponse>;
    updateOrthodonticTreatment(
        data?: CreateUpdateOrthodonticTreatmentRequest,
        signal?: AbortSignal
    ): Promise<GenericResponse>;
    deleteOrthodonticTreatment(data?: DeleteOrthodonticTreatmentRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getOrthodonticTreatmentClients(signal?: AbortSignal): Promise<OrthodonticTreatmentClientsResponse>;
}

export interface OrthodonticTreatmentBase {
    idExternalEnterprise?: string;
    idOrthodonticTreatment?: string;
    idOrthodonticsTreatment?: string;
}

export interface OrthodonticTreatmentData extends OrthodonticTreatmentBase {
    client?: string;
    description?: string;
    age?: string;
    type?: string;
    insuranceType?: string;
    duration?: string;
    idTreatmentType?: string;
    idAge?: string;
    idDuration?: string;
    idType?: string;
    idInsurance?: string;
}

export interface OrthodonticTreatmentDetailData extends OrthodonticTreatmentData { }

export interface OrthodonticTreatmentResponse extends GenericResponse {
    data?: OrthodonticTreatmentData[];
}

export interface OrthodonticTreatmentRequest extends GenericRequest { }

export interface CreateOrthodonticTreatmentRequest extends OrthodonticTreatmentDetailData { }

export interface UpdateOrthodonticTreatmentRequest extends OrthodonticTreatmentDetailData { }

export interface CreateUpdateOrthodonticTreatmentRequest extends OrthodonticTreatmentDetailData {
    idOrthodonticTreatment?: string;
}

export interface DeleteOrthodonticTreatmentRequest { }

export interface OrthodonticTreatmentDetailResponse extends GenericResponse {
    data?: OrthodonticTreatmentDetailData;
}

export interface OrthodonticTreatmentDetailRequest extends OrthodonticTreatmentBase { }

export interface OrthodonticTreatmentClientsData {
    idExternalEnterprise?: string;
    name?: string;
}

export interface OrthodonticTreatmentClientsResponse extends GenericResponse {
    data?: OrthodonticTreatmentClientsData[];
}
