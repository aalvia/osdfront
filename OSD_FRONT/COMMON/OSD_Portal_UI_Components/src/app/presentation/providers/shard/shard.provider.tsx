import React, { createContext, useMemo } from 'react';
import { ShardContextProps } from 'shared-types';
import useShardProvider from './shard.hook';

const ShardContext = createContext({} as ShardContextProps);

const ShardProvider = (props: any) => {
    const { shardTopologyData, shardTopologyItems, shardNodeItems, onGetCatalogShardTopology, onGetCatalogShardNode } =
        useShardProvider();

    const values: ShardContextProps = useMemo(
        () => ({
            shardTopologyData,
            shardTopologyItems,
            shardNodeItems,
            onGetCatalogShardTopology,
            onGetCatalogShardNode,
        }),
        [shardTopologyData?.loadingsRef?.current, shardTopologyData?.dataRef?.current, shardTopologyItems, shardNodeItems]
    );

    return <ShardContext.Provider value={values}>{props.children}</ShardContext.Provider>;
};

export { ShardContext, ShardProvider };
