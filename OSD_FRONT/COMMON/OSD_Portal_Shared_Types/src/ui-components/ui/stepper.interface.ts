import { ElementIteration, PaletteColors } from "../../library-generic";

export interface StepperComponentProps {
    currentIndex?: number;
    steps?: ElementIteration[];
    tint?: PaletteColors;
    stepItemSize?: number;
    container?: React.CSSProperties;
    displayLabels?: boolean;
    disabled?: boolean;
}