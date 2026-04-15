import { ButtonIconPosition, ButtonSize, ButtonTypeEvent, IconComponentProps, ButtonType } from '.';
import { TooltipOptions } from 'primereact/tooltip/tooltipoptions';

export interface ButtonComponentProps {
    textButton?: any;
    iconProperties?: IconComponentProps;
    keyButton?: string;
    buttonColor?: string;
    textColor?: string;
    buttonType?: ButtonType;
    buttonBorderRadius?: number;
    buttonBorderWidth?: number;
    buttonBorderColor?: string;
    shadow?: boolean;
    shadowColorButton?: string;
    onPressButton?: (keyButton: string) => void;
    disable?: boolean;
    fontFamily?: string;
    paddingVertical?: string | number;
    loading?: boolean;
    container?: React.CSSProperties;
    textButtonStyles?: React.CSSProperties;
    buttonContainer?: React.CSSProperties;
    loadingColor?: string;
    placeholder?: string;
    placeholderColor?: string;
    placeholderButtonStyles?: React.CSSProperties;

    isLink?: boolean;
    icon?: any;
    iconPos?: ButtonIconPosition;
    raised?: boolean;
    rounded?: boolean;
    isText?: boolean;
    outlined?: boolean;
    badge?: string;
    size?: ButtonSize;
    children?: React.ReactNode;
    className?: any;
    type?: ButtonTypeEvent;
    tooltip?: string;
    tooltipOptions?: TooltipOptions;
}
