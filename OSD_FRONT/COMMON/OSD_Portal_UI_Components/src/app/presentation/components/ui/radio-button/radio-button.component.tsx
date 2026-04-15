import React from 'react';
import { RadioButtonComponentProps } from 'shared-types';
import { RadioComponent, useRadioButtonHook } from '.';
import { MansoryComponent } from '../mansory';

export const RadioButtonComponent = (props: RadioButtonComponentProps) => {
    const { field } = props;
    const {
        containerStyle,
        values,
        type,
        contentRadioStyle,
        contentTextStyle,
        textNameStyle,
        textDescriptionStyle,
        containerOptionStyle,
        customRadio,
        renderOptionMultiple,
        isSelectedOption,
        onSelectedOption,
    } = useRadioButtonHook(props);

    return (
        <div style={{ ...containerStyle }}>
            {renderOptionMultiple()}
            {props?.mansory && props?.renderCustomOption ? (
                <MansoryComponent
                    items={values}
                    renderItem={(option) => props?.renderCustomOption(option, isSelectedOption(option), onSelectedOption)}
                    {...props.mansoryProps}
                />
            ) : (
                [...values].map((option, index) => (
                    <div key={`RadioButtonComponent${option?.code}_${index + 1}`}>
                        <RadioComponent
                            type={type}
                            option={option}
                            contentRadioStyle={contentRadioStyle}
                            contentTextStyle={contentTextStyle}
                            textNameStyle={textNameStyle}
                            textDescriptionStyle={textDescriptionStyle}
                            containerOptionStyle={containerOptionStyle}
                            isSelected={isSelectedOption(option)}
                            onSelectOption={onSelectedOption}
                            customRadio={customRadio}
                            disabled={field?.disabled}
                            {...props}
                        />
                    </div>
                ))
            )}
        </div>
    );
};
