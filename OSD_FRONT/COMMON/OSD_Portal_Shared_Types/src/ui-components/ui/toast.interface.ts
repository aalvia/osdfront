import { IconComponentProps, ToastActionId, ToastDraggableDirection, ToastPosition, ToastStatus, ToastTheme } from '.';
import { ResponseCodeDB } from '../../library-generic';

export interface ToastContextProps {
    showToast: (data: ToastData, options?: ToastOptions) => ToastActionId | string
    hideToast: (id: ToastActionId | string) => void
    clearToast: () => void
}

export interface ToastData {
    id?: ToastActionId | string;
    icon?: string;
    title: string;
    subtitle: string;
    type?: ToastStatus;
    resultCode?: ResponseCodeDB;
}

export interface ToastOptions extends CommonOptions {
    className?: ToastClassName;
    onOpen?: <T = {}>(props: T) => void;
    onClose?: <T = {}>(props: T) => void;
    style?: React.CSSProperties;
    type?: ToastStatus;
    toastId?: ToastActionId | string;
    updateId?: ToastActionId | string;
    progress?: number | string;
    delay?: number;
    isLoading?: boolean;
    data?: ToastData;
}

export type ToastClassName = ((context?: {
    type?: ToastStatus;
    defaultClassName?: string;
    position?: ToastPosition;
    rtl?: boolean;
}) => string) | string;

interface CommonOptions {
    pauseOnHover?: boolean;
    pauseOnFocusLoss?: boolean;
    closeOnClick?: boolean;
    autoClose?: number | false;
    position?: ToastPosition;
    closeButton?: boolean | ((props: CloseButtonProps) => React.ReactNode) | React.ReactElement<CloseButtonProps>;
    progressClassName?: ToastClassName;
    progressStyle?: React.CSSProperties;
    bodyClassName?: ToastClassName;
    bodyStyle?: React.CSSProperties;
    hideProgressBar?: boolean;
    transition?: ToastTransition;
    draggable?: boolean | 'mouse' | 'touch';
    draggablePercent?: number;
    draggableDirection?: ToastDraggableDirection;
    role?: string;
    containerId?: ToastActionId | string;
    onClick?: (event: React.MouseEvent) => void;
    rtl?: boolean;
    icon?: ToastIcon;
    theme?: ToastTheme;
}

export interface CloseButtonProps {
    closeToast: (e: React.MouseEvent<HTMLElement>) => void;
    type: ToastStatus;
    ariaLabel?: string;
    theme: ToastTheme;
}

export type ToastIcon = false | ((props: IconComponentProps) => React.ReactNode) | React.ReactElement<IconComponentProps>;
export type ToastTransition = React.FC<ToastTransitionProps> | React.ComponentClass<ToastTransitionProps>;

export interface ToastTransitionProps {
    isIn: boolean;
    done: () => void;
    position: ToastPosition | string;
    preventExitTransition: boolean;
    nodeRef: React.RefObject<HTMLElement>;
    children?: React.ReactNode;
    playToast(): void;
}

export interface ToastProps extends ToastOptions {
    isIn: boolean;
    staleId?: string;
    toastId: ToastActionId | string;
    key: string;
    transition: ToastTransition;
    closeToast: () => void;
    position: ToastPosition;
    children?: ToastContent;
    draggablePercent: number;
    draggableDirection?: ToastDraggableDirection;
    progressClassName?: ToastClassName;
    className?: ToastClassName;
    bodyClassName?: ToastClassName;
    deleteToast: () => void;
    theme: ToastTheme;
    type: ToastStatus;
    collapseAll: () => void;
    stacked?: boolean;
}

export interface ToastContentProps {
    closeToast: () => void;
    toastProps: ToastProps;
    data: ToastData;
}

export type ToastContent = React.ReactNode | ((props: ToastContentProps) => React.ReactNode);