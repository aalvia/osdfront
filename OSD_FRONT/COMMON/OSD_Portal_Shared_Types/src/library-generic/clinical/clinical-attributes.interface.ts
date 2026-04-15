import {
    GenericResponse
} from "..";

export interface ClinicalAttributesControllerInterface {
    getClinicalAttributeByLocationId(data?: GetAttributeRequest): Promise<ClinicalAttributeResponse>;
    insertAndUpdateClinicalAttributes(data?: CreateUpdateAttributeRequest): Promise<GenericResponse>;
}

export interface ClinicalAttributesInterface {
    getClinicalAttributeByLocationId(data?: GetAttributeRequest, signal?: AbortSignal): Promise<ClinicalAttributeResponse>;
    insertAndUpdateClinicalAttributes(data?: CreateUpdateAttributeRequest, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface ClinicalAttributeData {
    idLocation?: string;
    capacity?: number;
    professionalsQuantity?: number;
    officesQuantity?: number;
    dentistPerOffice?: number;
    patientsPerOffice?: number;
    equipmentPerOffice?: number;
}

export interface ClinicalAttributeResponse extends GenericResponse {
    data?: ClinicalAttributeData;
}

export interface GetAttributeRequest {
    idLocation?: string;
}

export interface CreateAttributeRequest extends ClinicalAttributeData { }

export interface UpdateAttributeRequest extends CreateAttributeRequest {
    idClinicalAttributes?: string;
}

export interface CreateUpdateAttributeRequest extends UpdateAttributeRequest {

}