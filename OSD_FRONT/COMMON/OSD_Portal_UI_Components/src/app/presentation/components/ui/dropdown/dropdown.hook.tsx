import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DropdownComponentProps, ElementIteration, IFormField } from 'shared-types';

import { DictionaryContext } from '../../../providers';

export const useDropdownHook = (props: DropdownComponentProps) => {
    const { field, onChangeValue, valueTemplate, itemTemplate, dropdownIcon } = { ...props };

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { emptyReason } = getLabelLanguage('uiComponents.dropdown');

    const [legacyLoading, setLegacyLoading] = useState(true);
    const [dropdownField, setDropdownField] = useState<IFormField>(null);
    const dropdownFieldRef = useRef<IFormField>(null);
    dropdownFieldRef.current = dropdownField;

    useEffect(() => {
        setDropdownField({ ...field });
    }, [field, field?.value, field?.extraData?.data, props]);

    useEffect(() => {
        let auxLoading = true;
        if (Array.isArray(field?.extraData?.data)) {
            auxLoading = false;
        }
        if (auxLoading !== legacyLoading) setLegacyLoading(auxLoading);
    }, [field?.extraData?.data, legacyLoading]);

    const placeholder = useMemo(() => {
        return dropdownFieldRef?.current?.placeholder ?? 'Select item';
    }, [dropdownFieldRef?.current?.placeholder]);

    const options = useMemo(() => {
        let auxOptions = [];
        if (dropdownFieldRef?.current?.extraData?.data?.length > 0) {
            auxOptions = [...dropdownFieldRef.current.extraData.data];
        }
        return auxOptions;
    }, [dropdownFieldRef?.current]);

    const value = useMemo(() => {
        return dropdownFieldRef?.current?.value;
    }, [dropdownFieldRef?.current?.value]);

    const enableFilter = useMemo(() => {
        return dropdownFieldRef?.current?.config?.dropdown?.enableFilter;
    }, [dropdownFieldRef?.current?.value, dropdownFieldRef?.current?.config?.dropdown?.enableFilter]);

    const dataKey = useMemo(() => {
        return dropdownFieldRef?.current?.config?.dropdown?.dataKey;
    }, []);

    const optionLabel = useMemo(() => {
        return dropdownField?.config?.dropdown?.optionLabel;
    }, [dropdownField?.config?.dropdown?.optionLabel]);

    const optionValue = useMemo(() => {
        return dropdownField?.config?.dropdown?.optionValue;
    }, [dropdownField?.config?.dropdown?.optionValue]);

    const readOnly = useMemo(() => {
        return dropdownField?.readonly;
    }, [dropdownField?.readonly]);

    const clearable = useMemo(() => {
        return !readOnly && (dropdownField?.config?.dropdown?.clearable ?? true);
    }, [dropdownField?.config?.dropdown?.clearable, readOnly]);

    const loading = useMemo(() => {
        return dropdownFieldRef?.current?.config?.dropdown?.loading === true;
    }, [dropdownFieldRef?.current?.config?.dropdown?.loading]);

    const disabled = useMemo(() => {
        if (loading) return true;
        return dropdownFieldRef?.current?.disabled;
    }, [dropdownFieldRef?.current?.disabled, loading]);

    const onRetryRequest = useMemo(() => {
        return dropdownFieldRef?.current?.config?.dropdown?.onRetryRequest;
    }, [dropdownFieldRef?.current?.config?.dropdown?.onRetryRequest]);

    const isEmpty = useMemo(() => {
        return options?.length === 0;
    }, [options]);

    const onUpdateSelectedItem = (item: ElementIteration | string) => {
        const auxField = { ...dropdownFieldRef.current };
        auxField.dirty = true;
        if (typeof item === 'string') {
            auxField.value = item;
            auxField.valid = !!item;
        } else {
            auxField.value = item ? { ...item } : null;
            auxField.valid = !!item?.code;
        }
        onChangeValue?.(auxField);
        setDropdownField(auxField);
    };

    return {
        value,
        field,
        dataKey,
        isEmpty,
        options,
        /* To keep the old loading behavior */
        loading: onRetryRequest ? loading : legacyLoading,
        disabled,
        readOnly,
        clearable,
        placeholder,
        emptyReason,
        optionLabel,
        optionValue,
        enableFilter,
        appendTo: field?.config?.dropdown?.appendTo as any,
        dropdownFieldRef,
        dropdownIcon,
        itemTemplate,
        valueTemplate,
        onRetryRequest,
        onUpdateSelectedItem,
    };
};
