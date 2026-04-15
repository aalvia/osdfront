import { CatalogBaseControllerInterface, CatalogDataResponse } from '..';

export interface CatalogShardSettingsControllerInterface extends CatalogBaseControllerInterface {
    getCatalogShardSettings(): Promise<CatalogDataResponse>;
    getCatalogSharding(): Promise<CatalogDataResponse>;
}
