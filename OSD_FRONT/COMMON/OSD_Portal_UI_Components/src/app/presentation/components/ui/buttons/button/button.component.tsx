import { Button } from 'primereact/button';
import React from 'react';
import { useButtonHook } from '.';
import { ButtonComponentProps } from 'shared-types';

export const ButtonComponent = (props: ButtonComponentProps) => {
    const {
        container,
        textButton,
        isLink,
        icon,
        iconPos,
        loading,
        disable,
        raised,
        rounded,
        isText,
        outlined,
        badge,
        size,
        children,
        className,
        type,
        tooltip,
        tooltipOptions,
        onPress,
    } = useButtonHook(props);

    return (
        <Button
            label={textButton}
            link={isLink}
            icon={icon}
            iconPos={iconPos}
            loading={loading}
            disabled={disable}
            raised={raised}
            rounded={rounded}
            text={isText}
            outlined={outlined}
            badge={badge}
            size={size}
            style={container}
            onClick={onPress}
            className={className}
            tooltip={tooltip}
            tooltipOptions={tooltipOptions}
            type={type}
        >
            {children}
        </Button>
    );
};
