import { ProgressBarMode } from '.';

export interface ProgressBarComponentProps {
    children?: React.ReactNode;
    color?: string;
    mode?: ProgressBarMode;
    pt?: Record<string, any>;
    ptOptions?: Record<string, any>;
    showValue?: boolean;
    unit?: string;
    unstyled?: boolean;
    className?: string;
    style?: React.CSSProperties;
    value?: any;
}
