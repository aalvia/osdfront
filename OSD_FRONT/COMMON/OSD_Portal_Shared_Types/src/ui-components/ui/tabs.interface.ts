import { ElementIteration } from "../../library-generic";

export interface TabsBaseProps {
    tint?: string;
    disabled?: boolean;
    container?: React.CSSProperties;
    className?: string;
}

export interface TabsComponentProps extends TabsBaseProps {
    tabs: ElementIteration[]
    currentIndex?: number;
    displayTabs?: boolean;
    onChangeTab?: (tab: ElementIteration) => void;
}

export interface TabComponentProps extends TabsBaseProps {
    tab: ElementIteration;
    disabled?: boolean;
}

export interface TabsMenuComponentProps {
    
}