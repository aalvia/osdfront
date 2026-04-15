import React from 'react'
import { DataTableFilterStyles, useDataTableFilterHook } from '.';
import { DataTableFilterComponentProps } from 'shared-types';
import { DropdownComponent } from '../../ui';

export const DataTableFilterComponent = (props: DataTableFilterComponentProps) => {

    const { fieldRef, onChangeFieldValue } = useDataTableFilterHook(props)

    return (
        <div className={DataTableFilterStyles.container}>
            <DropdownComponent
                field={fieldRef.current}
                onChangeValue={onChangeFieldValue}
            />
        </div>
    );
}