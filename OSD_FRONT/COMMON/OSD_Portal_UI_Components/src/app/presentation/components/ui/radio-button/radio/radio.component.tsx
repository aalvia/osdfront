import React from 'react';
import { RadioComponentProps } from 'shared-types';
import { RadioStyles, useRadioHook } from '.';

export const RadioComponent = (props: RadioComponentProps) => {
    const {
        invert,
        containerOptionStyle,
        disabled,
        option,
        value,
        renderTextContent,
        renderComponent,
        renderLeftContent,
        renderRightContent,
    } = useRadioHook(props);

    if (props?.renderCustomOption) return props.renderCustomOption(option, value);

    return (
        <div className={RadioStyles.container} style={{ ...containerOptionStyle, opacity: disabled ? 0.5 : 1 }}>
            {invert ? renderComponent() : null}
            {renderLeftContent()}
            {renderTextContent()}
            {renderRightContent()}
            {!invert ? renderComponent() : null}
        </div>
    );
};
