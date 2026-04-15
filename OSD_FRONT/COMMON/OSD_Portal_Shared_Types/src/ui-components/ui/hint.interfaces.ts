export interface HintComponentProps {
    hint?: string;
    tintColor?: string;
    hintContainerStyle?: React.CSSProperties;
    hintTextStyle?: React.CSSProperties;
    valid?: boolean;
    dirty?: boolean;
    required?: boolean;
}