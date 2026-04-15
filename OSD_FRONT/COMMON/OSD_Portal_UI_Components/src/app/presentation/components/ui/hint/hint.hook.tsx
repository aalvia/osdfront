import { HintComponentProps } from 'shared-types';
import { colors } from "../../../../domain";

export const useHintHook = (props: HintComponentProps) => {

    const {
        hint,
        tintColor = colors.warning,
        hintContainerStyle,
        hintTextStyle,
        valid,
        dirty,
        required
    } = {...props}

    return {
        hint,
        tintColor,
        hintContainerStyle,
        hintTextStyle,
        valid,
        dirty,
        required
    };
}