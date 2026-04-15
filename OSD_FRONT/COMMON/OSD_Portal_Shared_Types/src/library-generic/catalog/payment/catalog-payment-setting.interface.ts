import {
    CatalogDataResponse
} from "..";

export interface CatalogPaymentSettingControllerInterface {
    getCatalogPaymentPeriod(signal?: AbortSignal): Promise<CatalogDataResponse>;
    getCatalogPaymentType(signal?: AbortSignal): Promise<CatalogDataResponse>;
    getCatalogPaymentMethod(signal?: AbortSignal): Promise<CatalogDataResponse>;
}