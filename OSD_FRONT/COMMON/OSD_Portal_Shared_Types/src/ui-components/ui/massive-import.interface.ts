import { CatalogKey } from '../../library-generic';
import { LoadingDataActions } from '../loading-data.interface';
import { AlertData } from './alerts.interface';
import { FormResult } from './form.interfaces';

export interface MassiveImportProps {
    catalogTemplateKey: CatalogKey;
    uploadRequest: LoadingDataActions<any, any, Record<string, any>>;
    enableClientSelector?: boolean;
    downloadPermission?: boolean;
    uploadPermission?: boolean;
    handlerSubmit: (data: FormResult) => void;
}

export interface MassiveImportPropsRef {
    getSidebar: {
        renderSidebarConfirm: (content?: React.ReactNode, className?: string) => React.JSX.Element;
        onChangeDisplay: (visible?: boolean, data?: AlertData) => void;
        displayRef: React.MutableRefObject<boolean>;
    };
}
