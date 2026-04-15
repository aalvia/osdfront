import React from 'react';
import { CompensationDetailHeaderField, CompensationDetailsHeadersProps } from 'shared-types-product';
import { DataTableComponent } from 'ui-components';

import { useCompensationDetailsHeaderHook } from './headers.hook';

export const CompensationDetailsHeadersTable = (props: CompensationDetailsHeadersProps) => {
    const { compensationData, cycleData, ...tableProps } = props;
    const { dataTableProps } = useCompensationDetailsHeaderHook(props);

    return (
        <DataTableComponent
            {...dataTableProps}
            {...tableProps}
            enableSearch={false}
            enableCreatedAt={false}
            dataKey={CompensationDetailHeaderField.Id}
        />
    );
};
