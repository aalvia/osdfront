export enum FieldOrthodonticTreatment {
    client = 'client',
    description = 'description',
    age = 'idAge',
    type = 'idType',
    insuranceType = 'idInsurance',
    duration = 'idDuration'
}

export interface OrthodonticTreatmentData {
    client: string;
    description: string;
    age: string;
    type: string;
    insuranceType: string;
    duration: string;
    idTreatmentType?: string;
}

export enum OrthodonticTreatmentFilter {
    search = 'search',
    client = 'idExternalEnterprise',
    numberPage = 'numberPage',
    totalRow = 'totalRow',
    field = 'field',
    order = 'order'
}