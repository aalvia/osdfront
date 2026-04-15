import { CatalogBaseControllerInterface, CatalogDataResponse } from '..';

export interface CatalogShardNodesControllerInterface extends CatalogBaseControllerInterface {
    getCatalogShardNodes(): Promise<CatalogDataResponse>;
}
