import { Tree } from 'primereact/tree';
import { TreeComponentProps } from 'shared-types';
import { useTreeHook } from '.';
import React from 'react'

export const TreeComponent = (props: TreeComponentProps) => {

    const {
        nodesRef,
        expandedKeysRef,
        onChangeToggle
    } = useTreeHook(props)

    return (
        <Tree
            value={nodesRef.current}
            expandedKeys={expandedKeysRef.current}
            onToggle={onChangeToggle}
            className="w-full md:w-30rem"
        />
    );
}