import { DataTable } from 'primereact/datatable';
import { ProgressBar } from 'primereact/progressbar';
import React from 'react';
import { DataTableComponentProps } from 'shared-types';
import { DataTableStyles } from '../data-table';
import { useDataTableHook } from './data-table-edit-hook';

export const DataTableEditComponent = (props: DataTableComponentProps) => {

    const {
        DEFAULT_VIRTUAL_SCROLLER_OPTIONS,
        containerRef,
        searchRef,
        loading,
        data,
        dataFieldsRef,
        dataKey,
        filterFields,
        className,
        container,
        classNameContainer,
        renderTableHeader,
        renderColumnActions,
        renderColumns,
        renderColumnMultiselect,
        paginate,
        tableStyles,
        selectedRows,
        sortRef,
        onScroll,
        onPaginate,
        expandedRows,
        setExpandedRows,
        renderExpander,
        rowExpansionTemplate,
        openActionRef,
        onSelectionChange,
        onRowClick,
        onSort,
        renderPaginator
    } = useDataTableHook(props)

    return (
        <div ref={containerRef} style={{ ...container }} className={`${DataTableStyles.container} ${classNameContainer}`}>
            <DataTable
                selectionMode='checkbox'
                className={`data-table ${className}`}
                selection={selectedRows}
                onSelectionChange={onSelectionChange}
                value={data || dataFieldsRef?.current}
                dataKey={dataKey}
                header={renderTableHeader}
                loading={loading}
                scrollable
                filters={searchRef?.current?.extraData?.filters}
                globalFilterFields={filterFields}
                scrollHeight={'flex'}
                removableSort
                sortField={sortRef?.current?.field}
                sortOrder={sortRef?.current?.order}
                onSort={onSort}
                virtualScrollerOptions={onPaginate ? {
                    ...DEFAULT_VIRTUAL_SCROLLER_OPTIONS,
                    loading: paginate,
                    onScroll: onScroll,
                    itemSize: 50,
                    style: {
                        overflowY: openActionRef?.current ? 'hidden' : 'auto'
                    },
                } : null}
                tableStyle={{ ...tableStyles }}
                expandedRows={expandedRows}
                onRowToggle={(e) => setExpandedRows(e.data)}
                rowExpansionTemplate={rowExpansionTemplate}
                onRowClick={onRowClick}
                footer={paginate ? (
                    <ProgressBar mode="indeterminate" style={{ height: '6px' }}></ProgressBar>
                ) : null}
            >
                {renderExpander}
                {renderColumnMultiselect}
                {renderColumns}
                {renderColumnActions}
            </DataTable>
            {renderPaginator}
        </div>
    );
}