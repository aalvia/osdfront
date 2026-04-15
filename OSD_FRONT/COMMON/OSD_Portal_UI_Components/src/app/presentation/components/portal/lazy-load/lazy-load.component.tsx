import React from "react";
import { useLazyLoadHook } from '.';
import type { LazyLoadComponentProps } from "shared-types";
import { LazyLoaderWrapper } from "./lazy-load-wrapper";

export const LazyLoadComponent = (props: LazyLoadComponentProps) => {
    const {
        LazyComp
    } = useLazyLoadHook(props);

    return <LazyLoaderWrapper LazyComponent={LazyComp} />;
};
