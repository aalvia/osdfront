import { generateEmptyUuid } from 'library-generic';
import { useEffect, useMemo, useState } from 'react';
import { FieldValidationType, IFormField, InputChipComponentProps } from 'shared-types';
import { validateFieldValue } from '../../../../../application';

export const useInputChipHook = (props: InputChipComponentProps) => {
    const { field, onChangeValue } = { ...props };

    const { config = {} } = { ...field };

    const { inputChip = {} } = { ...config };

    const extractInputProps = ({
        max,
        keyfilter,
        addOnBlur = true,
        removable = true,
        separator = ',',
        dataKey = 'code',
        dataName = 'name',
        pt = {},
    }: typeof inputChip) => ({
        max,
        keyfilter,
        addOnBlur,
        removable,
        separator,
        dataKey,
        dataName,
        pt,
    });

    const inputProps = extractInputProps(inputChip);

    const [fieldChip, setFieldChip] = useState<IFormField>(null);

    useEffect(() => {
        setFieldChip({ ...field });
    }, [field, field?.value, props]);

    const chips = useMemo(() => {
        return Array.isArray(fieldChip?.value) ? fieldChip?.value.map((i) => i[inputProps.dataName]) : [];
    }, [fieldChip]);

    const onChange = (value: string[] = []) => {
        let items = value?.map?.((i) => {
            const trimName = i.trimStart().trimEnd();
            if (fieldChip?.extraData?.data?.map?.((d) => d[inputProps.dataName])?.includes?.(trimName)) {
                return fieldChip.extraData.data.find((d) => d[inputProps.dataName] === trimName);
            }
            return {
                [inputProps.dataKey]: generateEmptyUuid(),
                [inputProps.dataName]: trimName,
            };
        });
        if (fieldChip?.validationType && fieldChip?.validationType !== FieldValidationType.none) {
            items = items?.filter?.((v) => validateFieldValue(fieldChip.validationType, v[inputProps.dataName]));
        }
        const auxField = { ...fieldChip };
        auxField.value = items;
        auxField.valid = items.length > 0;
        auxField.dirty = true;
        setFieldChip(auxField);
        onChangeValue({
            field: auxField,
            dirty: true,
        });
    };

    return {
        fieldChip,
        chips,
        inputProps,
        onChange,
    };
};
