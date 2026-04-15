import { PaletteColors } from "../../library-generic";
import { AlertAction } from "./alerts.enum";

export interface AlertCallback {
    onClose?: (action?: AlertAction, data?: Record<string, any>) => void;
    displayCloseButton?: boolean;
}

export interface Alert extends AlertCallback {
    display?: boolean;
    data?: AlertData;
}

export interface AlertRef {
    onChangeDisplay: (visible?: boolean, data?: AlertData, action?: AlertAction) => void;
    alertData?: AlertData;
}

export interface AlertConfirmComponentProps extends Alert { }

export interface AlertConfirmComponentPropsRef extends AlertRef { }

export interface AlertAcceptComponentProps extends Alert { }

export interface AlertAcceptComponentPropsRef extends AlertRef { }

export interface AlertData {
    title?: React.ReactNode | string;
    message?: React.ReactNode | string;
    subMessage?: React.ReactNode | string;
    color?: PaletteColors;
    action?: string;
    icon?: React.ReactNode;
    textCancel?: string;
    textConfirm?: string;
    extraData?: Record<string, any>;
    containerStyles?: React.CSSProperties;
};

export interface AlertHook extends AlertCallback { }

export interface AlertDataActions {
    renderAlert: React.JSX.Element;
    onChangeDisplay: (visible?: boolean, data?: AlertData, action?: AlertAction) => void
    onGetAlertData: () => AlertData
}

export interface AlertConfirmHook extends AlertHook { }

export interface AlertAcceptHook extends AlertHook { }