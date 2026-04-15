import { useEffect, useState } from "react";
import { DataTableHeaderCheckboxComponentProps } from "shared-types";

export const useDataTableHeaderCheckboxHook = (props: DataTableHeaderCheckboxComponentProps) => {

    const {
        field,
        labels,
        index,
        options,
        enableCheckAllColumn,
        handleSelectAllColumn
    } = {...props}

    const [check, setCheck] = useState(false);

    useEffect(() => {
        const isCheckAllColumn = getIsCheckAllColumn();
        setCheck(isCheckAllColumn);
    }, [
        options.props?.value
    ]);

    const handleCheck = () => {
        setCheck(!check);
        handleSelectAllColumn?.(field, !check);
    }

    const getIsCheckAllColumn = () => {
        let isCheckAllColumn = false;
        if (options.props?.value && options.props?.value.length > 0) {
            isCheckAllColumn = !options.props?.value.some(item => !item[field]);
        }
        return isCheckAllColumn;
    }

    return {
        field,
        labels,
        index,
        options,
        enableCheckAllColumn,
        check,
        handleCheck
    }
}