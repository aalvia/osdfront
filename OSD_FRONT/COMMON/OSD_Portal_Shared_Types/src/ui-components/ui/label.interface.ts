export interface LabelStylesProps {
    container?: React.CSSProperties;
    labelStyles?: React.CSSProperties;
    containerClassname?: string;
    labelClassname?: string
}

export interface LabelComponentProps extends LabelStylesProps {
    label: string;
    required?: boolean;
}