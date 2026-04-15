import React from 'react'
import { useDataTableYearFilterHook } from '.'
import { DataTableYearFilterComponentProps } from 'shared-types';
import { CalendarComponent } from '../../ui';

export const DataTableYearFilterComponent = (props: DataTableYearFilterComponentProps) => {
    const {
        field,
        onChangeFieldValue
    } = useDataTableYearFilterHook(props)

    return ( 
        <div className="flex">
            <CalendarComponent 
                field={field}
                onChangeValue={onChangeFieldValue} />
        </div>
    );
}