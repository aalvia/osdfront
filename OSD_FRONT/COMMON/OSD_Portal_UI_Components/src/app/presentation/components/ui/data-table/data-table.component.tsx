import { DataTable } from 'primereact/datatable';
import { ProgressBar } from 'primereact/progressbar';
import React from 'react';
import { DataTableComponentProps } from 'shared-types';

import { LoadingMessageComponent } from '../loading';
import { DataTableStyles, useDataTableHook } from './';

export const DataTableComponent = (props: DataTableComponentProps) => {
    const { tableRef, expandedRows, setExpandedRows, rowGroupHeaderTemplate, rowGroupFooterTemplate } = props;

    const {
        DEFAULT_VIRTUAL_SCROLLER_OPTIONS,
        containerRef,
        fieldsRef,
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
        renderExpander,
        rowExpansionTemplate,
        openActionRef,
        onSelectionChange,
        onRowClick,
        onSort,
        renderPaginator,
        onCancelRequest,
        onRetryRequest,
        groupRowsBy,
        rowGroupMode,
        emptyReason,
        selectionMode,
        rowClassName,
        virtualScrollerOptions,
        messageOptions,
    } = useDataTableHook(props);

    return (
        <div ref={containerRef} className={`${DataTableStyles.container} ${classNameContainer}`} style={{ ...container }}>
            {renderTableHeader}
            <div className="mainContainer">
                <DataTable
                    ref={tableRef}
                    selectionMode={selectionMode}
                    className={`data-table ${className}`}
                    selection={selectedRows}
                    onSelectionChange={onSelectionChange}
                    rowClassName={rowClassName}
                    value={data || dataFieldsRef?.current}
                    dataKey={dataKey}
                    scrollable
                    filters={fieldsRef?.current[0]?.extraData?.filters}
                    globalFilterFields={filterFields}
                    scrollHeight={'flex'}
                    removableSort
                    sortField={sortRef?.current?.field}
                    sortOrder={sortRef?.current?.order}
                    onSort={onSort}
                    virtualScrollerOptions={
                        onPaginate
                            ? {
                                  ...DEFAULT_VIRTUAL_SCROLLER_OPTIONS,
                                  onScroll: onScroll,
                                  itemSize: 50,
                                  style: {
                                      overflowY: openActionRef?.current ? 'hidden' : 'auto',
                                  },
                                  ...virtualScrollerOptions,
                              }
                            : null
                    }
                    tableStyle={{ ...tableStyles }}
                    expandedRows={expandedRows}
                    onRowToggle={(e) => setExpandedRows(e.data)}
                    rowExpansionTemplate={rowExpansionTemplate}
                    onRowClick={onRowClick}
                    emptyMessage={<></>}
                    groupRowsBy={groupRowsBy}
                    rowGroupMode={rowGroupMode}
                    rowGroupHeaderTemplate={rowGroupHeaderTemplate}
                    rowGroupFooterTemplate={rowGroupFooterTemplate}
                    footer={paginate ? <ProgressBar mode="indeterminate" style={{ height: '6px' }}></ProgressBar> : null}
                >
                    {renderExpander}
                    {renderColumnMultiselect}
                    {renderColumns}
                    {renderColumnActions}
                </DataTable>
                {renderPaginator}
                <LoadingMessageComponent
                    loading={{
                        display: loading,
                        onPressAction: onCancelRequest,
                    }}
                    message={{
                        display: data?.length <= 0,
                        description: emptyReason,
                        onPressAction: onRetryRequest,
                        ...messageOptions,
                    }}
                />
            </div>
        </div>
    );
};
