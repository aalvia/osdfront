import { Chips } from 'primereact/chips';
import React from 'react';
import { InputChipComponentProps } from 'shared-types';
import { useInputChipHook } from '.';

export const InputChipComponent = (props: InputChipComponentProps) => {
    const { inputProps, fieldChip, chips, onChange } = useInputChipHook(props);

    return (
        <Chips
            className="custom-p-chips"
            value={chips}
            onChange={(e) => onChange(e.value)}
            variant="filled"
            allowDuplicate={false}
            disabled={fieldChip?.disabled}
            id={fieldChip?.field}
            name={fieldChip?.field}
            placeholder={fieldChip?.placeholder}
            readOnly={fieldChip?.readonly}
            {...inputProps}
        />
    );
};
