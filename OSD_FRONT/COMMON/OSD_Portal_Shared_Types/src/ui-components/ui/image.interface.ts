import { ImageShape, ImageType, ImageSize } from '.';

export interface ImageComponentProps {
    source?: string;
    type?: ImageType;
    alt?: string;
    size?: ImageSize;
    shape?: ImageShape;
    width?: string;
    height?: string;
    style?: React.CSSProperties;
    container?: React.CSSProperties;
    className?: string;
}