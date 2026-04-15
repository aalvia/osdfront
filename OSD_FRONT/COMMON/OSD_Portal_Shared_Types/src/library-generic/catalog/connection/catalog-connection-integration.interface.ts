import {
    CatalogBaseControllerInterface,
    CatalogDataResponse
} from "..";
import { DynamicFieldType, GenericRequest, GenericResponse } from "../..";
import { DynamicForm, IFormField } from "../../..";

export interface CatalogConnectionIntegrationControllerInterface {
    getCatalogBookTypes(): Promise<CatalogDataResponse>;
    getCatalogTrackingColumns(): Promise<CatalogDataResponse>;
    getCatalogConnectionTypes(): Promise<CatalogDataResponse>;
    getCatalogTimeZones(): Promise<CatalogDataResponse>;
    getCatalogFormTypes(): Promise<CatalogDataResponse>;
    getIntegrationProviderFormById(data: IntegrationProviderFormDetailRequest): Promise<IntegrationProviderFormDetailResponse>;
    updateIntegrationProviderForm(data: CreateUpdateIntegrationProviderFormRequest): Promise<GenericResponse>;
    getAllIntegrationProviderFields?(data: IntegrationProviderFieldRequest): Promise<IntegrationProviderFieldResponse>;
}

export interface CatalogConnectionIntegrationInterface {
    getIntegrationProviderFormById(data: IntegrationProviderFormDetailRequest, signal?: AbortSignal): Promise<IntegrationProviderFormDetailResponse>;
    updateIntegrationProviderForm(data: CreateUpdateIntegrationProviderFormRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllIntegrationProviderFields(data: IntegrationProviderFieldRequest, signal?: AbortSignal): Promise<IntegrationProviderFieldResponse>;
}

export interface IntegrationProviderFormBase {
    idProvider?: string;
}

export interface IntegrationProviderFormData extends IntegrationProviderFormBase {
    integrationForm?: DynamicForm[]
}

export interface IntegrationProviderFormDetailData extends DynamicForm { }
export interface CreateIntegrationProviderFormRequest extends IntegrationProviderFormData { }
export interface UpdateIntegrationProviderFormRequest extends CreateIntegrationProviderFormRequest { }
export interface CreateUpdateIntegrationProviderFormRequest extends CreateIntegrationProviderFormRequest { }
export interface IntegrationProviderFormRequest extends GenericRequest { }
export interface IntegrationProviderFormDetailRequest extends IntegrationProviderFormBase { }
export interface IntegrationProviderFormResponse extends GenericResponse {
    data?: IntegrationProviderFormData[]
}
export interface IntegrationProviderFormDetailResponse extends GenericResponse {
    data?: IntegrationProviderFormDetailData[]
}

export interface IntegrationProviderFieldBase {
    idProvider?: string;
}
export interface IntegrationProviderFieldData extends IFormField { }
export interface IntegrationProviderFieldRequest extends IntegrationProviderFieldBase {
    type?: DynamicFieldType
}
export interface IntegrationProviderFieldResponse extends GenericResponse {
    data?: IntegrationProviderFieldData[]
}