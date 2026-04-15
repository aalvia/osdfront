import { IconFamily, IconDirection } from '.';

export interface IconComponentProps {
    family: IconFamily;
    name: string;
    size?: number;
    color?: string;
    container?: React.CSSProperties;
    solid?: boolean;
    iconDirection?: IconDirection;
}
