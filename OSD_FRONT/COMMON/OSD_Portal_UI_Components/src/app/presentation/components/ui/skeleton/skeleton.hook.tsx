import { SkeletonAnimation, SkeletonComponentProps } from 'shared-types';

export const useSkeletonHook = (props: SkeletonComponentProps) => {
    const extractInputProps = ({
        animation = SkeletonAnimation.wave,
        borderRadius,
        height,
        pt = {},
        ptOptions = {},
        shape,
        size,
        unstyled = false,
        width,
        className,
    }: typeof props) => ({
        animation,
        borderRadius,
        height,
        pt,
        ptOptions,
        shape,
        size,
        unstyled,
        width,
        className,
    });

    const skeletonProps = extractInputProps(props);

    return {
        skeletonProps,
    };
};
