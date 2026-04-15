import { Dropdown } from "primereact/dropdown";
import React, { useMemo, useState } from "react";
import { DataTablePaginatorComponentProps } from "shared-types"
import { TextEllipsisComponent } from "..";

export const useDataTablePaginatorHook = (props: DataTablePaginatorComponentProps) => {

    const {
        totalRecords = 120
    } = {...props}

    const [first, setFirst] = useState([0, 0, 0]);
    const [rows, setRows] = useState([10, 10, 10]);

    const onPageChange = (e, index) => {
        setFirst(first.map((f, i) => (index === i ? e.first : f)));
        setRows(rows.map((r, i) => (index === i ? e.rows : r)));
    };

    const renderTemplate = useMemo(() => ({
        layout: 'RowsPerPageDropdown CurrentPageReport',
        RowsPerPageDropdown: (options) => {
            const dropdownOptions = [
                { label: 5, value: 5 },
                { label: 10, value: 10 },
                { label: 20, value: 20 },
                { label: 120, value: 120 }
            ];

            return (
                <div>
                    <TextEllipsisComponent
                        rawText={`Items per page: ${options.value}`}
                        text={`Items per page: `}
                        numberLines={1}
                    />
                    <Dropdown value={options.value} options={dropdownOptions} onChange={options.onChange} />
                </div>
            );
        },
        CurrentPageReport: (options) => {
            return (
                <span style={{ color: 'var(--text-color)', userSelect: 'none', width: '120px', textAlign: 'center' }}>
                    {options.first} - {options.last} of {options.totalRecords}
                </span>
            );
        }
    }), [

    ])

    return {
        first,
        rows,
        totalRecords,
        onPageChange,
        renderTemplate
    }
}