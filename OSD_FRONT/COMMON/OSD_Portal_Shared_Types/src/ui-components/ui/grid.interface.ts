import { ElementIteration } from '../../library-generic';

export interface BaseGridComponentProps {
    items?: ElementIteration[];
    renderItem?: (item: ElementIteration, index?: number) => React.JSX.Element;
    className?: string;
    columnClassName?: string;
    itemClassName?: string;
    container?: React.CSSProperties;
    content?: React.CSSProperties;
    breakpoints?: Record<any, number>;
    emptySize?: number;
    renderEmpty?: React.JSX.Element;
}

export interface BaseGridComponentStyles {
    container?: React.CSSProperties;
    content?: React.CSSProperties;
}

export interface GridComponentStyles extends BaseGridComponentStyles {
    containerClassname?: string;
    contentClassname?: string;
}

export interface MansoryComponentStyles extends BaseGridComponentStyles {
    className?: string;
    columnClassName?: string;
    itemClassName?: string;
}

export interface GridComponentProps extends GridComponentStyles, BaseGridComponentProps {}

export interface MansoryComponentProps extends MansoryComponentStyles, BaseGridComponentProps {}
