import { CatalogData, CatalogDataResponse, ElementIteration } from '../library-generic';
import { TypeLoading } from './loading-data.enum';
import { LoadingDataActions } from './loading-data.interface';
import { ShardNodeCatalogKey } from './shard.enum';

export type ShardNodeCatalog = {
    [key in ShardNodeCatalogKey]?: ElementIteration[];
};

export interface ShardContextProps {
    shardTopologyData: LoadingDataActions<CatalogDataResponse, CatalogData, Record<string, any>>;
    shardTopologyItems: ElementIteration[];
    shardNodeItems: ShardNodeCatalog;
    onGetCatalogShardTopology: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;
    onGetCatalogShardNode: (enableLoading?: boolean, typeLoading?: TypeLoading) => Promise<void>;
}
