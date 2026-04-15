import React from 'react';
import { useMultiselectHook } from '.';
import { MultiSelect } from 'primereact/multiselect';
import { LoadingMessageComponent } from '../loading';
import { MultiSelectComponentProps, PaletteColors } from 'shared-types';

export const MultiselectComponent = (props: MultiSelectComponentProps) => {
    const {
        value,
        loading,
        isEmpty,
        display,
        options,
        dataKey,
        disabled,
        readOnly,
        clearable,
        optionLabel = 'name',
        optionValue,
        emptyReason,
        placeholder,
        scrollHeight = '200px',
        enableFilter,
        selectAllLabel,
        maxSelectedLabels = 3,
        optionGroupLabel,
        optionGroupChildren,
        selectedItemsLabel,
        displayRetryComponent,
        virtualScrollEnabled = true,
        multiselectField,
        onChange,
        onRetryRequest,
    } = useMultiselectHook(props);

    return (
        <MultiSelect
            id={multiselectField?.field}
            variant="filled"
            className="w-full"
            panelClassName="shadowContent"
            value={value}
            display={display}
            dataKey={dataKey}
            options={options}
            loading={loading}
            disabled={disabled}
            readOnly={readOnly}
            filter={enableFilter}
            filterBy={optionLabel}
            optionLabel={optionLabel}
            optionValue={optionValue}
            placeholder={placeholder}
            scrollHeight={scrollHeight}
            selectAllLabel={selectAllLabel}
            showClear={clearable && !!value}
            optionGroupLabel={optionGroupLabel}
            optionGroupChildren={optionGroupChildren}
            selectedItemsLabel={selectedItemsLabel}
            maxSelectedLabels={maxSelectedLabels}
            panelHeaderTemplate={isEmpty ? <></> : undefined}
            itemTemplate={multiselectField?.config?.multiselect?.itemTemplate}
            virtualScrollerOptions={virtualScrollEnabled && options?.length > 25 ? { itemSize: 44 } : undefined}
            onChange={readOnly ? undefined : (e) => onChange(e.value)}
            panelStyle={{
                borderRadius: 5,
            }}
            /* Functional, issue was reported and explained here: https://github.com/primefaces/primereact/issues/8215 */
            emptyMessage={
                displayRetryComponent &&
                ((
                    <LoadingMessageComponent
                        loading={{ display: loading }}
                        container={{ position: 'initial' }}
                        backgroundColor={PaletteColors.white}
                        message={{
                            displayHeader: false,
                            description: emptyReason,
                            onPressAction: onRetryRequest as () => void,
                            display: displayRetryComponent,
                        }}
                    />
                ) as any)
            }
        />
    );
};
