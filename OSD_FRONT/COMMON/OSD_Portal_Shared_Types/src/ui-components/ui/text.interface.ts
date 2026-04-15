export interface TextEllipsisComponentProps {
    text?: string;
    numberLines?: number;
    container?: React.CSSProperties;
    textStyle?: React.CSSProperties;
    rawText?: string;
    enableTooltip?: boolean;
    onPressText?: () => void;
}