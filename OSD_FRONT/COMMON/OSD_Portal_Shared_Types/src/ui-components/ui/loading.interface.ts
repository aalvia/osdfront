import { PaletteColors } from '../../library-generic';

export interface LoadingComponentProps {
    container?: React.CSSProperties;
    overlayColor?: PaletteColors;
    display?: boolean;
}

export interface LoadingMessageBase {
    disabled?: boolean;
    size?: number;
    displaySource?: boolean;
    displayHeader?: boolean;
    description?: string;
    title?: string;
    onPressAction?: () => void;
    display?: boolean;
}

export interface Loading extends LoadingMessageBase {
    cancelButtonText?: string;
}

export interface LoadingMessage extends LoadingMessageBase {
    hideMessage?: boolean;
    retryButtonText?: string;
    onClearRequest?: () => void;
}

export interface LoadingMessageStyles {
    tint?: PaletteColors;
    backgroundColor?: PaletteColors;
    container?: React.CSSProperties;
}

export interface LoadingMessageComponentProps extends LoadingMessageStyles {
    loading?: Loading;
    message?: LoadingMessage;
}
