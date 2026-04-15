export interface MainHeaderComponentProps {
    leftContent?: JSX.Element
}

export interface SidebarHeaderComponentProps {
    collapse?: boolean;
    breaking?: boolean;
    onPressCollapse: (value?: boolean) => void;
}