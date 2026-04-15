import { SkeletonAnimation, SkeletonShape } from '.';

export interface SkeletonComponentProps {
    children?: React.ReactNode;
    animation?: SkeletonAnimation;
    borderRadius?: string;
    height?: string;
    pt?: Record<string, any>;
    ptOptions?: Record<string, any>;
    shape?: SkeletonShape;
    size?: string;
    unstyled?: boolean;
    width?: string;
    className?: string;
    style?: React.CSSProperties;
}
