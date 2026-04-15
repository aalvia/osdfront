import { lazy, useMemo } from "react";
import { RemoteComponentProps } from "shared-types";
import { loadComponent } from '.';

export const useRemoteHook = ({
    remoteName,
    remoteUrl,
    module,
    scope = "default",
    exportName = 'default',
    fallback = null
}: RemoteComponentProps) => {

    const loadedComponent = useMemo(
        () => loadComponent(remoteName, remoteUrl, module, scope, exportName),
        [remoteName, remoteUrl, module, scope, exportName]
    );
    const LazyComponent = useMemo(() => lazy(loadedComponent), [
        remoteName,
        remoteUrl,
        module,
        scope,
        exportName
    ]);

    return {
        fallback,
        LazyComponent
    }
}