import { CatalogBaseControllerInterface, CatalogDataResponse } from '..';

export interface CatalogShardBaseControllerInterface extends CatalogBaseControllerInterface {
    getCatalogShardTopology(): Promise<CatalogDataResponse>;
    getCatalogShardRegions(): Promise<CatalogDataResponse>;
}
