import { CatalogShardBaseControllerContext } from './catalog-shard-base.enum';
import { CatalogShardNodesControllerContext } from './catalog-shard-nodes.enum';
import { CatalogShardSettingsControllerContext } from './catalog-shard-settings.enum';

export const CatalogShardControllerContext = {
    ...CatalogShardBaseControllerContext,
    ...CatalogShardNodesControllerContext,
    ...CatalogShardSettingsControllerContext,
} as const;

export type CatalogShardControllerContext =
    | typeof CatalogShardBaseControllerContext
    | CatalogShardNodesControllerContext
    | CatalogShardSettingsControllerContext;
