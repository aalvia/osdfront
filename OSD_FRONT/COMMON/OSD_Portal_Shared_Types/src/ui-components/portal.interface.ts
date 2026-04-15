import { LoadingDataActions } from '.';
import { ElementIteration, EnterPrisePoliciesData, EnterprisePoliciesResponse, UserReport } from '../library-generic';

export interface PortalContextProps {
    enterprisePolicies: LoadingDataActions<EnterprisePoliciesResponse, EnterPrisePoliciesData, Record<string, any>>;
    selectedModuleRef: React.MutableRefObject<ElementIteration<Record<string, any>>>;
    modulesRef: React.MutableRefObject<ElementIteration<Record<string, any>>[]>;
    onChangeSelectedModule: (item: ElementIteration) => void;
    onFillModuleItems: (reports?: UserReport[]) => void;
    accessToken?: LoadingDataActions<string, any, Record<string, any>>;
    copyToClipboard?: (text: string, toastId?: string) => void;
}

export interface LazyLoadComponentProps {
    module: any;
    component: string;
    [key: string]: any;
}

export interface RemoteComponentProps {
    remoteName: string;
    remoteUrl: string;
    module: string;
    scope?: string;
    fallback?: React.ReactNode;
    hideErrorBoundary?: boolean;
    exportName: string;
    [key: string]: any;
}
