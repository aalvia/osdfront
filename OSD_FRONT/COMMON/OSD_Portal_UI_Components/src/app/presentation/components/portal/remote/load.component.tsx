import { consoleLog } from "library-generic";
import { NotFoundPageComponent } from "../..";

type RemoteModuleFactory = () => any;

declare const __webpack_init_sharing__: (scope: string) => Promise<void>;
declare const __webpack_share_scopes__: { [scope: string]: any };

export const loadComponent = (
    remoteName: string,
    remoteUrl: string,
    moduleName: string,
    scope = 'default',
    exportName = 'default'
) => async (): Promise<{ default: React.ComponentType<any> }> => {
    try {
        if (!(remoteName in window)) {
            await __webpack_init_sharing__(scope);
            const fetchedContainer = await fetchRemote(remoteUrl, remoteName);
            await fetchedContainer.init(__webpack_share_scopes__[scope]);
        }
        const container = window[remoteName] as any;
        const factory = (await container.get(`./${moduleName}`)) as RemoteModuleFactory;
        const moduleExports = factory();
        const component = exportName === 'default'
            ? moduleExports.default
            : moduleExports[exportName];
        if (!component) {
            throw new Error(`Export '${exportName}' not found in module '${moduleName}'`);
        }
        return { default: component };
    } catch (error) {
        consoleLog('[ModuleFederation] Error loading remote component:', error);
        return { default: NotFoundPageComponent };
    }
};


export const fetchRemote = (remoteUrl: string, remoteName: string): Promise<any> => {
    return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${remoteUrl}"]`)) {
            return resolve((window as any)[remoteName]);
        }
        const script = document.createElement('script');
        script.src = remoteUrl;
        script.type = 'text/javascript';
        script.async = true;
        script.onload = () => {
            consoleLog(`[Module Federation] Loaded: ${remoteName}`);
            resolve((window as any)[remoteName]);
        };
        script.onerror = () => {
            reject(new Error(`Failed to load remote entry: ${remoteUrl}`));
        };
        document.head.appendChild(script);
    });
};
