import React from 'react';
import { useDataTablePaginatorHook } from '.';
import { DataTablePaginatorComponentProps } from 'shared-types';
import { Paginator } from 'primereact/paginator';

export const DataTablePaginatorComponent = (props: DataTablePaginatorComponentProps) => {
    return null;

    const { first, rows, totalRecords, onPageChange, renderTemplate } = useDataTablePaginatorHook(props);

    return (
        <Paginator
            template={renderTemplate}
            first={first[1]}
            rows={rows[1]}
            totalRecords={totalRecords}
            onPageChange={(e) => onPageChange(e, 1)}
            className="justify-content-end"
        />
    );
};
