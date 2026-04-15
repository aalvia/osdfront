import { CatalogController, consoleLog } from 'library-generic';
import { useMemo } from 'react';
import {
    CatalogData,
    CatalogDataResponse,
    CatalogKey,
    CatalogKeyMap,
    ShardNodeCatalogKey,
    TypeLoading,
    UserProfileType,
} from 'shared-types';
import { groupItemsWithAlias } from '../../../application';
import { useActivePermission, useFormItemsData, useLoadingData } from '../../hooks';
import { shardCatalogKeyExtractor } from './shard-catalog.strategy';

const useShardProvider = () => {
    const { hasPermissionProfile } = useActivePermission();

    const shardTopologyData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });
    const shardNodeData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });

    const shardNodeItems = useMemo(() => {
        return groupItemsWithAlias(
            shardNodeData.getDataList(),
            'nameCatalog',
            {
                [CatalogKey.shardNodePerformanceTier]: ShardNodeCatalogKey.shardNodePerformanceTier,
                [CatalogKey.shardNodeBackupPolicies]: ShardNodeCatalogKey.shardNodeBackupPolicies,
                [CatalogKey.shardNodeEngineDB]: ShardNodeCatalogKey.shardNodeEngineDB,
                [CatalogKey.shardRegions]: ShardNodeCatalogKey.shardNodeRegion,
                [CatalogKey.environments]: CatalogKeyMap.environments,
            },
            shardCatalogKeyExtractor,
            null
        );
    }, [shardNodeData?.dataRef?.current]);

    const shardTopologyItems = useFormItemsData({
        hookData: shardTopologyData,
        keyExtractor: shardCatalogKeyExtractor,
    });

    const onGetCatalogShardTopology = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        const access = hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]);
        if (access) {
            shardTopologyData.onChangeLoading(true, typeLoading, enableLoading);
            const result = await CatalogController.getCatalogShardTopology();
            consoleLog('onGetCatalogShardTopology', result, access);
            shardTopologyData.setData(result);
            shardTopologyData.onChangeLoading(false, typeLoading, enableLoading);
        }
    };

    const onGetCatalogShardNode = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        const access = hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]);
        if (access) {
            shardNodeData.onChangeLoading(true, typeLoading, enableLoading);
            const result = await CatalogController.getCatalogShardNodes();
            consoleLog('onGetCatalogShardNode', result, access);
            shardNodeData.setData(result);
            shardNodeData.onChangeLoading(false, typeLoading, enableLoading);
        }
    };

    return {
        shardTopologyData,
        shardTopologyItems,
        shardNodeItems,
        onGetCatalogShardTopology,
        onGetCatalogShardNode,
    };
};

export default useShardProvider;
