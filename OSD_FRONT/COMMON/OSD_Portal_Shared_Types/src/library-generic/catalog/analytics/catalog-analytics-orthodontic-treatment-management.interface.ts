import {
    CatalogBaseControllerInterface,
    CatalogDataResponse
} from "..";

export interface CatalogAnalyticsOrthodonticTreatmentManagementControllerInterface extends CatalogBaseControllerInterface {
    getCatalogOrthodonticAge(): Promise<CatalogDataResponse>;
    getCatalogOrthodonticDuration(): Promise<CatalogDataResponse>;
    getCatalogOrthodonticType(): Promise<CatalogDataResponse>;
    getCatalogOrthodonticInsurance(): Promise<CatalogDataResponse>;
}