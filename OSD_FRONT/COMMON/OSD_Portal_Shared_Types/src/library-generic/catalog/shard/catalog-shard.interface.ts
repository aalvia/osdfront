import { CatalogShardBaseControllerInterface } from './catalog-shard-base.interface';
import { CatalogShardNodesControllerInterface } from './catalog-shard-nodes.interface';
import { CatalogShardSettingsControllerInterface } from './catalog-shard-settings.interface';

export interface CatalogShardControllerInterface
    extends
        CatalogShardBaseControllerInterface,
        CatalogShardNodesControllerInterface,
        CatalogShardSettingsControllerInterface {}
