import React from 'react'
import { DataTableFormStyles, useDataTableFormHook } from '.'
import { DataTableFormComponentProps } from 'shared-types';
import { DataTable } from 'primereact/datatable';

export const DataTableFormComponent = (props: DataTableFormComponentProps) => {

    const {
        DEFAULT_VIRTUAL_SCROLLER_OPTIONS,
        containerRef,
        loading,
        dataFieldsRef,
        dataKey,
        className,
        container,
        classNameContainer,
        renderTableHeader,
        renderColumnActions,
        renderColumns,
        renderColumnMultiselect,
        tableStyles,
        selectedRows,
        openActionRef,
        onSelectionChange
    } = useDataTableFormHook(props)

    return (
        <div ref={containerRef} style={{ ...container }} className={`${DataTableFormStyles.container} ${classNameContainer}`}>
            <DataTable
                selectionMode='checkbox'
                className={`data-table ${className}`}
                selection={selectedRows}
                onSelectionChange={onSelectionChange}
                value={dataFieldsRef.current}
                dataKey={dataKey}
                header={renderTableHeader}
                loading={loading}
                scrollable
                scrollHeight={'flex'}
                removableSort
                virtualScrollerOptions={{
                    ...DEFAULT_VIRTUAL_SCROLLER_OPTIONS,
                    itemSize: 50,
                    style: {
                        overflowY: openActionRef?.current ? 'hidden' : 'auto'
                    }
                }}
                tableStyle={{ ...tableStyles }}
            >
                {renderColumnMultiselect}
                {renderColumns}
                {renderColumnActions}
            </DataTable>
        </div>
    );
}