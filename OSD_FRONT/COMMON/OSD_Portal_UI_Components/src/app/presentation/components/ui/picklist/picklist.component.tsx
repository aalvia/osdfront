import { PickList } from 'primereact/picklist';
import React from 'react';
import { PickListComponentProps } from 'shared-types';
import { usePickListHook } from '.';

export const PickListComponent = (props: PickListComponentProps) => {
    const {
        dataKey,
        source,
        target,
        onChange,
        itemTemplate
    } = usePickListHook(props)

    return (
        <PickList
            dataKey={dataKey}
            source={source}
            target={target}
            onChange={onChange}
            itemTemplate={itemTemplate}
            breakpoint="1280px"
            sourceHeader="Available"
            targetHeader="Selected"
            sourceStyle={{ height: '24rem' }}
            targetStyle={{ height: '24rem' }} />
    );
}