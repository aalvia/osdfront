import { ReactNode } from 'react';

export enum TooltipPositionV1 {
    Top = 'top',
    Left = 'left',
    Right = 'right',
    Bottom = 'bottom',
    Mouse = 'mouse',
}

export enum TooltipPositionV2 {
    Top = 'top',
    Left = 'left',
    Right = 'right',
    Bottom = 'bottom',
    TopLeft = 'topLeft',
    TopRight = 'topRight',
    BottomLeft = 'bottomLeft',
    BottomRight = 'bottomRight',
    LeftTop = 'leftTop',
    LeftBottom = 'leftBottom',
    RightTop = 'rightTop',
    RightBottom = 'rightBottom',
}

export interface TooltipComponentProps {
    position?: TooltipPositionV1 | TooltipPositionV2;
    children?: ReactNode;
    content?: ReactNode; // Needs v2 to render nodes
    container?: React.CSSProperties;
    version?: 'v1' | 'v2';
}
