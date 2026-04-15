import { AlertCallback, AlertConfirmComponentProps, AlertConfirmComponentPropsRef, AlertData } from ".";

export interface SidebarConfirmComponentProps extends AlertConfirmComponentProps {
    content?: React.ReactNode;
    className?: string;
}

export interface SidebarConfirmComponentPropsRef extends AlertConfirmComponentPropsRef {}

export interface SidebarHook extends AlertCallback {}

export interface SidebarConfirmHook extends SidebarHook {}

export interface SidebarConfirmDataActions {
    renderSidebarConfirm: (content?: React.ReactNode, className?: string) => React.JSX.Element;
    onChangeDisplay: (visible?: boolean, data?: AlertData) => void;
    displayRef: React.MutableRefObject<boolean>
}