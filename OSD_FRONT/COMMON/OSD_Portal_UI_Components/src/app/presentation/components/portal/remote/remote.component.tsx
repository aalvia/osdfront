import React, { Suspense } from "react";
import { RemoteComponentProps } from "shared-types";
import { useRemoteHook } from '.';
import { LoadingComponent } from '../..';

export const RemoteComponent = (props: RemoteComponentProps) => {

    const {
        fallback,
        LazyComponent
    } = useRemoteHook(props)

    return (
        <Suspense
            fallback={fallback ?? <LoadingComponent display/>}
        >
            <LazyComponent {...props} />
        </Suspense>
    );
};
