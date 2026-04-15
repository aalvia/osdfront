import { CatalogBaseControllerInterface, CatalogDataResponse } from '..';

export interface CatalogAnalyticsGoalManagementControllerInterface extends CatalogBaseControllerInterface {
    getCatalogGoalFrequency(): Promise<CatalogDataResponse>;
    getCatalogGoalStatus(): Promise<CatalogDataResponse>;
    getCatalogGoalStatusForm(): Promise<CatalogDataResponse>;
}
