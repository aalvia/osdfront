import { Dropdown } from 'primereact/dropdown';
import React from 'react';
import { DropdownComponentProps, PaletteColors } from 'shared-types';

import { LoadingMessageComponent } from '../loading';
import { useDropdownHook } from './';

export const DropdownComponent = (props: DropdownComponentProps) => {
    const {
        value,
        field,
        dataKey,
        isEmpty,
        options,
        loading,
        disabled,
        readOnly,
        clearable,
        placeholder,
        emptyReason,
        optionLabel = 'name',
        optionValue,
        enableFilter,
        appendTo,
        dropdownFieldRef,
        dropdownIcon,
        itemTemplate,
        valueTemplate,
        onRetryRequest,
        onUpdateSelectedItem,
    } = useDropdownHook(props);

    return (
        <Dropdown
            id={dropdownFieldRef?.current?.field}
            filterBy={optionLabel}
            variant="filled"
            className="w-full"
            panelClassName="shadowContent"
            value={value}
            dataKey={dataKey}
            loading={loading}
            options={options}
            readOnly={readOnly}
            appendTo={appendTo}
            disabled={disabled}
            optionLabel={optionLabel}
            optionValue={optionValue}
            placeholder={placeholder}
            filter={!isEmpty && enableFilter}
            showClear={clearable && !!(value?.code ?? value)}
            dropdownIcon={dropdownIcon}
            itemTemplate={itemTemplate}
            valueTemplate={valueTemplate}
            onChange={readOnly ? undefined : (e) => onUpdateSelectedItem(e.value)}
            virtualScrollerOptions={field?.config?.dropdown?.virtualScrollerOptions as any}
            panelStyle={{
                borderRadius: 5,
            }}
            emptyMessage={
                onRetryRequest && (
                    <LoadingMessageComponent
                        loading={{ display: loading }}
                        container={{ position: 'initial' }}
                        backgroundColor={PaletteColors.white}
                        message={{
                            display: isEmpty,
                            displayHeader: false,
                            description: emptyReason,
                            onPressAction: onRetryRequest as () => void,
                        }}
                    />
                )
            }
        />
    );
};
