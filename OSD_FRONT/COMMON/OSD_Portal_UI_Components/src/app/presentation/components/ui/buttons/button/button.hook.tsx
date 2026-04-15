import { ButtonComponentProps, ButtonIconPosition, ButtonSize, ButtonTypeEvent } from 'shared-types';

export const useButtonHook = (props: ButtonComponentProps) => {

    const {
        container = {},
        textButton,
        isLink,
        icon,
        iconPos = ButtonIconPosition.left,
        loading,
        disable,
        raised,
        rounded = true,
        isText,
        outlined,
        badge,
        size = ButtonSize.lg,
        children,
        className,
        type = ButtonTypeEvent.button,
        textButtonStyles,
        tooltip,
        tooltipOptions,
        onPressButton
    } = {...props}

    const onPress = (event: any) => {
        event?.preventDefault?.();
        onPressButton?.(event)
    }

    return {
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
        textButtonStyles,
        tooltip,
        tooltipOptions,
        onPress
    }
}