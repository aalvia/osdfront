import { ColumnProps } from 'primereact/column';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
    CompensationData,
    CompensationDetailHeaderField,
    CompensationField,
    SidebarDownloadTableProps,
} from 'shared-types-product';
import { DataTableComponent } from 'ui-components';

import { CompensationDetailsHeadersTable } from './compensation-details/headers.table';

export const SidebarDownloadTable = (props: SidebarDownloadTableProps) => {
    const {
        cycleData,
        renderBodyValue,
        compensationsData,
        renderHeader,
        selectedCompensationColumns,
        selectedDetailsColumns,
    } = props;

    const [expandedRows, setExpandedRows] = useState(null);
    const [tableClasses] = useState('mainContainer datatable-providers');
    const [columnsExtraProps, setColumnsExtraProps] = useState<Record<string, ColumnProps>>();

    const enableExpander = useMemo(() => {
        return selectedDetailsColumns.length > 0;
    }, [selectedDetailsColumns]);

    useEffect(() => {
        if (selectedCompensationColumns && selectedDetailsColumns) {
            const tempColumnsExtraProps: Record<string, ColumnProps> = {};
            const defaultStyle: React.CSSProperties = { textAlign: 'center' };
            const allColumns = [...selectedCompensationColumns, ...selectedDetailsColumns];
            for (const field of allColumns) {
                if (
                    [CompensationField.ProviderName, CompensationDetailHeaderField.PracticeName].includes(
                        field.code as any
                    )
                ) {
                    tempColumnsExtraProps[field.code] = {
                        headerStyle: { textAlign: 'left', minWidth: '150px' },
                    };
                } else {
                    tempColumnsExtraProps[field.code] = { headerStyle: defaultStyle };
                }
            }
            setColumnsExtraProps(tempColumnsExtraProps);
        }
    }, [selectedCompensationColumns, selectedDetailsColumns]);

    const toggleRowExpansion = (event) => {
        const rowData = event.data;
        const rowID = rowData[CompensationField.Id];
        setExpandedRows((prev) => {
            let newExpandedRows = { ...prev };
            if (newExpandedRows[rowID]) {
                delete newExpandedRows[rowID];
            } else {
                newExpandedRows[rowID] = rowData;
            }
            return newExpandedRows;
        });
    };

    const renderDetailsTable = useCallback(
        (data: CompensationData) => (
            <CompensationDetailsHeadersTable
                compensationData={data}
                cycleData={cycleData}
                enableExpander={false} // To overwrite and disable expander
                className={undefined} // To overwrite and enable header
                onRowClick={undefined} // To overwrite and disable row click
                renderBodyValue={renderBodyValue}
                classNameContainer={tableClasses}
                columnsExtraProps={columnsExtraProps}
                headerRowFields={selectedDetailsColumns.map((field) => field.code)}
                headerRowLabels={selectedDetailsColumns.map((field) => field.name)}
            />
        ),
        [cycleData, columnsExtraProps, selectedDetailsColumns]
    );

    const renderDownloadTable = useMemo(() => {
        const tableFullClasses = `${tableClasses} datatable-providers-inner-expander ${enableExpander ? 'condensed-rows' : ''}`;
        return (
            <DataTableComponent
                enableSearch={false}
                enableCreatedAt={false}
                data={compensationsData}
                container={{ padding: 0 }}
                dataKey={CompensationField.Id}
                enableExpander={enableExpander}
                renderHeader={renderHeader}
                renderBodyValue={renderBodyValue}
                classNameContainer={tableFullClasses}
                columnsExtraProps={columnsExtraProps}
                expandedRows={enableExpander ? expandedRows : undefined}
                setExpandedRows={enableExpander ? setExpandedRows : undefined}
                onRowClick={enableExpander ? toggleRowExpansion : undefined}
                renderExpanderTemplate={enableExpander ? renderDetailsTable : undefined}
                headerRowFields={selectedCompensationColumns.map((field) => field.code)}
                headerRowLabels={selectedCompensationColumns.map((field) => field.name)}
            />
        );
    }, [
        renderHeader,
        expandedRows,
        enableExpander,
        compensationsData,
        columnsExtraProps,
        renderDetailsTable,
        selectedCompensationColumns,
    ]);

    return <>{renderDownloadTable}</>;
};
