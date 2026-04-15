import React from 'react';
import { DynamicFieldsComponentProps, PaletteColors } from 'shared-types';
import { useDynamicFieldsHook } from '.';
import { RadioButtonComponent } from '../radio-button';

export const DynamicFieldsComponent = (props: DynamicFieldsComponentProps) => {
    const {
        embedded,
        alertField,
        onChangeSelect,
        renderAddButton,
        renderFields
    } = useDynamicFieldsHook(props)

    return (
        <div>
            <RadioButtonComponent
                field={embedded}
                onChangeComplete={onChangeSelect}
                contentTextStyle={embedded?.config?.radio?.contentTextStyle}
                {...embedded?.config?.radio}
                tintColor={PaletteColors.primary}
            />
            {renderAddButton}
            {renderFields}
            {alertField.renderAlert}
        </div>
    );
}