import { Skeleton } from 'primereact/skeleton';
import React from 'react';
import { SkeletonComponentProps } from 'shared-types';
import { useSkeletonHook } from '.';
export const SkeletonComponent = (props: SkeletonComponentProps) => {
    const { skeletonProps } = useSkeletonHook(props);

    return <Skeleton {...skeletonProps}>{props?.children}</Skeleton>;
};
