import { ProgressBarComponentProps, ProgressBarMode } from 'shared-types';
import { colors } from '../../../../domain';

export const useProgressBarHook = (props: ProgressBarComponentProps) => {
    const extractInputProps = ({
        children,
        color = colors.secondary,
        mode = ProgressBarMode.determinate,
        pt,
        ptOptions,
        showValue = false,
        unit = '',
        unstyled,
        className,
        style,
        value = 0,
    }: typeof props) => ({
        children,
        color,
        mode,
        pt,
        ptOptions,
        showValue,
        unit,
        unstyled,
        className,
        style,
        value,
    });

    const progressBarProps = extractInputProps(props);

    return {
        progressBarProps,
    };
};
