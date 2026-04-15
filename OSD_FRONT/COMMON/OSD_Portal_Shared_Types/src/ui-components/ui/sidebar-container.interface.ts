import { AlertConfirmComponentProps, AlertConfirmComponentPropsRef } from '.';

export interface SidebarContainerComponentProps extends AlertConfirmComponentProps {
    children?: React.ReactNode;
    className?: string;
    containerStyle?: React.CSSProperties;
    onChangeDisplaySidebar?: (value: boolean) => void;
}

export interface SidebarContainerComponentPropsRef extends AlertConfirmComponentPropsRef {
    display: boolean;
}
