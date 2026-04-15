import { useContext, useEffect, useMemo, useState } from 'react';
import { ElementIteration, IFormField, MultiSelectComponentProps } from 'shared-types';

import { DictionaryContext } from '../../../providers';

export const useMultiselectHook = (props: MultiSelectComponentProps) => {
    const { field, onChangeValue } = { ...props };

    const { getLabelLanguage } = useContext(DictionaryContext);
    const { selectAllLabel, placeholderLabel, emptyReason } = getLabelLanguage('uiComponents.multiselect');

    const [multiselectField, setMultiselectField] = useState<IFormField>({ ...field });
    const [loadingComponent, setLoadingComponent] = useState(true);

    useEffect(() => {
        setMultiselectField({ ...field });
    }, [field, field?.value, field?.extraData?.data, props]);

    useEffect(() => {
        let auxLoadingComponent = true;
        if (Array.isArray(field?.extraData?.data)) {
            auxLoadingComponent = false;
        }
        if (auxLoadingComponent !== loadingComponent) setLoadingComponent(auxLoadingComponent);
    }, [field?.extraData?.data, loadingComponent]);

    const placeholder = useMemo(() => {
        return multiselectField?.placeholder ?? placeholderLabel;
    }, [multiselectField?.placeholder]);

    const options = useMemo(() => {
        let auxOptions = [];
        if (multiselectField?.extraData?.data?.length > 0) {
            auxOptions = [...multiselectField.extraData.data];
        }
        return auxOptions;
    }, [multiselectField]);

    const value = useMemo(() => {
        return multiselectField?.value || [];
    }, [multiselectField?.value]);

    const enableFilter = useMemo(() => {
        return multiselectField?.config?.multiselect?.enableFilter;
    }, [multiselectField?.value]);

    const dataKey = useMemo(() => {
        return multiselectField?.config?.multiselect?.dataKey;
    }, []);

    const display = useMemo(() => {
        return multiselectField?.config?.multiselect?.display;
    }, [multiselectField?.config?.multiselect?.display]);

    const scrollHeight = useMemo(() => {
        return multiselectField?.config?.multiselect?.scrollHeight;
    }, [multiselectField?.config?.multiselect?.scrollHeight]);

    const optionLabel = useMemo(() => {
        return multiselectField?.config?.multiselect?.optionLabel;
    }, [multiselectField?.config?.multiselect?.optionLabel]);

    const optionValue = useMemo(() => {
        return multiselectField?.config?.multiselect?.optionValue;
    }, [multiselectField?.config?.multiselect?.optionValue]);

    const optionGroupLabel = useMemo(() => {
        return multiselectField?.config?.multiselect?.optionGroupLabel;
    }, [multiselectField?.config?.multiselect?.optionGroupLabel]);

    const optionGroupChildren = useMemo(() => {
        return multiselectField?.config?.multiselect?.optionGroupChildren;
    }, [multiselectField?.config?.multiselect?.optionGroupChildren]);

    const selectedItemsLabel = useMemo(() => {
        if (!multiselectField?.config?.multiselect?.selectedItemsLabel) return;
        const normalOptions: [] = multiselectField?.extraData?.data ?? [];
        const realOptions = optionGroupChildren
            ? normalOptions.flatMap((group) => group[optionGroupChildren])
            : normalOptions;
        const totalLength = realOptions.length.toString();
        return multiselectField.config.multiselect.selectedItemsLabel.replaceAll('{1}', totalLength);
    }, [optionGroupChildren, multiselectField?.config?.multiselect?.selectedItemsLabel, multiselectField?.extraData?.data]);

    const maxSelectedLabels = useMemo(() => {
        return multiselectField?.config?.multiselect?.maxSelectedLabels;
    }, [multiselectField?.config?.multiselect?.maxSelectedLabels]);

    const virtualScrollEnabled = useMemo(() => {
        return multiselectField?.config?.multiselect?.virtualScrollEnabled;
    }, [multiselectField?.config?.multiselect?.virtualScrollEnabled]);

    const readOnly = useMemo(() => {
        return multiselectField?.readonly;
    }, [multiselectField?.readonly]);

    const clearable = useMemo(() => {
        return !readOnly && (multiselectField?.config?.multiselect?.clearable ?? true);
    }, [multiselectField?.config?.multiselect?.clearable, readOnly]);

    const loading = useMemo(() => {
        return multiselectField?.config?.multiselect?.loading;
    }, [multiselectField?.config?.multiselect?.loading]);

    const disabled = useMemo(() => {
        if (loading) return true;
        return multiselectField?.disabled;
    }, [multiselectField?.disabled, loading]);

    const onRetryRequest = useMemo(() => {
        return multiselectField?.config?.multiselect?.onRetryRequest;
    }, [multiselectField?.config?.multiselect?.onRetryRequest]);

    const isEmpty = useMemo(() => {
        return options?.length === 0;
    }, [options]);

    const displayRetryComponent = useMemo(() => {
        return onRetryRequest && isEmpty;
    }, [onRetryRequest, isEmpty]);

    const onChange = (items: ElementIteration[]) => {
        const auxField = { ...multiselectField };
        auxField.value = [...items];
        auxField.dirty = true;
        auxField.valid = items?.length > 0;
        onChangeValue?.(auxField);
        setMultiselectField(auxField);
    };

    return {
        value,
        loading: onRetryRequest ? loading : loadingComponent,
        isEmpty,
        display,
        options,
        dataKey,
        disabled,
        readOnly,
        clearable,
        optionLabel,
        optionValue,
        emptyReason,
        placeholder,
        scrollHeight,
        enableFilter,
        selectAllLabel,
        maxSelectedLabels,
        optionGroupLabel,
        optionGroupChildren,
        selectedItemsLabel,
        displayRetryComponent,
        virtualScrollEnabled,
        multiselectField,
        onChange,
        onRetryRequest,
    };
};
