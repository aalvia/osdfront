import { ElementIteration } from "../../library-generic";

export interface ActionsComponentProps {
    actions: ElementIteration[];
    onChangeOpen?: (display: boolean) => void;
}