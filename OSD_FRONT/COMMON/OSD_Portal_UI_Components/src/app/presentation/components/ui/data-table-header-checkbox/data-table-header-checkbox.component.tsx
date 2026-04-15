import { Checkbox } from "primereact/checkbox";
import React from 'react';
import { useDataTableHeaderCheckboxHook } from ".";
import { TextEllipsisComponent } from "../text";
import { DataTableHeaderCheckboxComponentProps } from "shared-types";

export const DataTableHeaderCheckboxComponent = (props: DataTableHeaderCheckboxComponentProps) => {

    const {
        field,
        labels,
        index,
        options,
        enableCheckAllColumn,
        check,
        handleCheck
    } = useDataTableHeaderCheckboxHook(props)

    if (enableCheckAllColumn && options.props?.value && options.props?.value.length > 0 && typeof options.props?.value[0]?.[field] === 'boolean') {
        return (
            <div className="flex flex-wrap">
                <TextEllipsisComponent text={labels[index]} rawText={labels[index]} numberLines={1} textStyle={{ marginRight: 5 }} />
                <Checkbox
                    checked={check}
                    onChange={handleCheck} />
            </div>
        );
    }
    return (
        <TextEllipsisComponent text={labels[index]} rawText={labels[index]} numberLines={1} textStyle={{ marginRight: 5 }} />
    );
}