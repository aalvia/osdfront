declare module 'services/disable-dev-tools.helper' {
    export const disableDevTools: () => void;
}

declare module 'services/security.controller' {
    import { SecurityControllerInterface } from 'shared-types';

    export const SecurityController: SecurityControllerInterface;
}

declare module 'services/journal.controller' {
    import { JournalControllerInterface } from 'shared-types';

    export const JournalController: JournalControllerInterface;
}
declare module 'services/console-log.helper' {
    export const consoleLog: (message?: string, ...argument: any) => void;
}

declare module 'ui_components/validate-password.helper' {
    import { EnterPrisePoliciesData, ValidatePasswordResult } from 'shared-types';
    export const validatePassword: (value: string, validations: EnterPrisePoliciesData[]) => ValidatePasswordResult;
}

declare module 'ui_components/get-index-field.helper' {
    import { IFormField } from 'shared-types';

    export function getIndexField(fields: IFormField[], field: string): number;
    export function getIndexField(fields: IFormField[], field: string[]): number[];
}

declare module 'ui_components/get-error-regular-expression.helper' {
    import { FieldValidationType, FieldValidationType } from 'shared-types';
    export const getErrorMessageRegularExpression: (validationType: FieldValidationType) => string;
    export const getRegularExpression: (validationType: FieldValidationType) => RegExp | string;
}

declare module 'services/navigation.helper' {
    import { NavigationPageOptions } from 'shared-types';
    export const useNavigation: () => {
        navigateTo: (page: any, options?: NavigationPageOptions) => void;
        goBack: () => void;
    };
    export const redirectRoot: () => void;
}

declare module 'services/encrypt-decrypt-byte.helper' {
    export const encodeDataByte: (data: string[]) => string[];
    export const decodeDataByte: (data: string[]) => string[];
}

declare module 'services/encrypt-decrypt-rsa.helper' {
    export const encryptDataWithRSA: (data: string) => string;
    export const decryptDataWithRSA: (encryptedData: string) => string;
}

declare module 'services/encrypt-decrypt-aes.helper' {
    export const encryptDataWithAES: (aesKey: string, data: any) => string;
    export const decryptDataWithAES: (aesKey: string, encryptedData: string) => string;
}

declare module 'services/decrypt-jwt.helper' {
    export const decryptDataWithJWT: <T>(token: string) => T | null;
}

declare module 'services/session-storage.helper' {
    import { SessionStorageKey } from 'shared-types';
    export const readSessionStorage: (key: SessionStorageKey) => any;
    export const writeSessionStorage: (key: SessionStorageKey, data: any) => void;
    export const deleteSessionStorage: (key: SessionStorageKey) => void;
    export const clearAllSessionStorage: () => void;
}

declare module 'ui_components/resources.util' {
    import { AppImages, PaletteColors } from 'shared-types';
    export const colors: {
        [key in PaletteColors]: string;
    };
    export const appImages: {
        [key in AppImages]: string;
    };
}

declare module 'ui_components/loading-data.helper' {
    export const changeLoadingValue: (
        prevValue: React.MutableRefObject<any>,
        setValue: React.Dispatch<React.SetStateAction<any>>,
        enableLoading?: boolean,
        key?: any
    ) => void;
    export const changePage: (
        auxPage: React.MutableRefObject<number>,
        setAuxPage: React.Dispatch<React.SetStateAction<number>>
    ) => void;
    export const changeLoadingOnScrollValue: (
        prevValue: React.MutableRefObject<boolean>,
        setValue: React.Dispatch<React.SetStateAction<boolean>>,
        currentValue?: boolean
    ) => void;
    export const updateDataList: <T, TData>(
        auxCurrentData: React.MutableRefObject<T>,
        setAuxCurrentData: React.Dispatch<React.SetStateAction<T>>,
        oldDataList: TData[],
        newDataList: TData[],
        key: any,
        itemKey?: string
    ) => void;
}

declare module 'ui_components/loading-data.hook' {
    import { ILoadingData, LoadingDataActions } from 'shared-types';
    const useLoadingData: <T, TData = any, TFilter = Record<string, any>>(
        props?: ILoadingData
    ) => LoadingDataActions<T, TData, TFilter>;
}

declare module 'ui_components/partial.hook' {
    export const usePartial: (fn: any, dependencies: any) => (...args: any[]) => any;
}

declare module 'ui_components/toast.provider' {
    import { ToastContextProps } from 'shared-types';
    export const ToastContext: React.Context<ToastContextProps>;
    export const ToastProvider: (props: any) => React.JSX.Element;
}

declare module 'ui_components/dictionary.provider' {
    import { DictionaryContextProps } from 'shared-types';
    export const DictionaryContext: React.Context<DictionaryContextProps>;
    export const DictionaryProvider: (props: any) => React.JSX.Element;
}

declare module 'ui_components/portal.provider' {
    import { PortalContextProps } from 'shared-types';
    export const PortalContext: React.Context<PortalContextProps>;
    export const PortalProvider: (props: any) => React.JSX.Element;
}

declare module 'ui_components/user.provider' {
    import { UserContextProps } from 'shared-types';
    export const UserContext: React.Context<UserContextProps>;
    export const UserProvider: (props: any) => React.JSX.Element;
}

declare module 'ui_components/input-text.component' {
    import { InputTextComponentProps } from 'shared-types';
    export const InputTextComponent: (props: InputTextComponentProps) => React.JSX.Element;
}

declare module 'ui_components/form.component' {
    import { FormComponentProps, FormComponentPropsRef } from 'shared-types';
    export const FormComponent: React.ForwardRefExoticComponent<
        FormComponentProps & React.RefAttributes<FormComponentPropsRef>
    >;
}

declare module 'ui_components/button.component' {
    import { ButtonComponentProps } from 'shared-types';
    export const ButtonComponent: (props: ButtonComponentProps) => React.JSX.Element;
}

declare module 'ui_components/back-button.component' {
    import { ButtonComponentProps } from 'shared-types';
    export const BackButtonComponent: (props: ButtonComponentProps) => React.JSX.Element;
}

declare module 'ui_components/auth-card.component' {
    import { AuthCardComponentProps } from 'shared-types';
    export const AuthCardComponent: (props: AuthCardComponentProps) => React.JSX.Element;
}

declare module 'ui_components/not-found-page.component' {
    export const NotFoundPageComponent: () => React.JSX.Element;
}

declare module 'ui_components/landing-footer.component' {
    export const LandingFooterComponent: () => React.JSX.Element;
}

declare module 'ui_components/password-hint.component' {
    import { PasswordHintComponentProps } from 'shared-types';
    export const PasswordHintComponent: (props: PasswordHintComponentProps) => React.JSX.Element;
}

declare module 'ui_components/card.component' {
    import { CardComponentProps } from 'shared-types';
    export const CardComponent: (props: CardComponentProps) => React.JSX.Element;
}

declare module 'ui_components/data-table.component' {
    import { DataTableComponentProps } from 'shared-types';
    export const DataTableComponent: (props: DataTableComponentProps) => React.JSX.Element;
}

declare module 'ui_components/active-permission.hook' {
    import { ActivePermissionActions } from 'shared-types';
    export const useActivePermission: () => ActivePermissionActions;
}

declare module 'ui_components/sidebar-content.hook' {
    import { SidebarConfirmDataActions, SidebarConfirmHook } from 'shared-types';
    export const useSidebarContentHook: (props?: SidebarConfirmHook) => SidebarConfirmDataActions;
}

declare module 'ui_components/alert-confirm.hook' {
    import { AlertConfirmHook, AlertDataActions } from 'shared-types';
    export const useAlertConfirmHook: (props?: AlertConfirmHook) => AlertDataActions;
}

declare module 'ui_components/icon.component' {
    import { IconComponentProps } from 'shared-types';
    export const IconComponent: (props: IconComponentProps) => React.JSX.Element;
}

declare module 'ui_components/data-table-year-filter.component' {
    import { DataTableYearFilterComponentProps } from 'shared-types';
    export const DataTableYearFilterComponent: (props: DataTableYearFilterComponentProps) => React.JSX.Element;
}

declare module 'ui_components/date-format.helper' {
    import { TypeDateFormat } from 'shared-types';
    export const dateToFormatDate: (date: any, type: TypeDateFormat) => string;
    export const convertDateToMomentDate: (date: Date[] | Date) => any;
    export const getMinAndMaxDate: () => any;
    export const formatDate: (date: any, format: string) => string;
    export const stringToDate: (dateString: string, originFormat: string) => Date;
}

declare module 'ui_components/data-table-editable.component' {
    import { DataTableEditableComponentProps } from 'shared-types';
    export const DataTableEditableComponent: (props: DataTableEditableComponentProps) => React.JSX.Element;
}

declare module 'services/currency.helper' {
    export const formatCurrency: (value: number, currency: string) => string;
    export const roundTo2Decimals: (value: number) => number;
}

declare module 'services/uuid.helper' {
    export const generateUuid: () => string;
}

declare module 'services/call-api.helper' {
    import { QueryContext, MutationContext } from 'shared-types';
    export const onCancelToken: <TContext extends QueryContext | MutationContext>(
        context: TContext | string | TContext[] | string[],
        reason?: string
    ) => void
}

declare module 'ui_components/text-ellipsis.component' {
    import { TextEllipsisComponentProps } from 'shared-types';
    export const TextEllipsisComponent: (props: TextEllipsisComponentProps) => React.JSX.Element;
}

declare module 'ui_components/truncate-text.helper' {
    export const truncateText: (text: any, maxLength?: number) => string;
}

declare module 'ui_components/form.helper' {
    import { IFormField, FormResult } from 'shared-types';

    export const getStatusForm: (form: IFormField[]) => boolean;
    export const changeStatusForm: (
        form: IFormField[],
        setAction: React.Dispatch<React.SetStateAction<IFormField[]>>
    ) => void;
    export const getDataObjectForm: (form: IFormField[]) => Record<string, any>;
    export const handlerSubmitForm: (
        form: IFormField[],
        setAction?: React.Dispatch<React.SetStateAction<IFormField[]>>
    ) => FormResult;
    export const resetForm: (
        form: IFormField[],
        setAction: React.Dispatch<React.SetStateAction<IFormField[]>>
    ) => IFormField[];
}

declare module 'ui_components/loading.component' {
    import { LoadingComponentProps } from 'shared-types';
    export const LoadingComponent: (props: LoadingComponentProps) => React.JSX.Element;
}

declare module 'ui_components/data-table-filter.component' {
    import { DataTableFilterComponentProps } from 'shared-types';
    export const DataTableFilterComponent: (props: DataTableFilterComponentProps) => React.JSX.Element;
}

declare module 'ui_components/accounting-map-account-item.component' {
    import { AccountingMapAccountItemComponentProps } from 'shared-types';
    export const AccountingMapAccountItemComponent: (props: AccountingMapAccountItemComponentProps) => React.JSX.Element;
}

declare module 'ui_components/notification.provider' {
    import { NotificationContextProps } from 'shared-types';
    export const NotificationContext: React.Context<NotificationContextProps>;
    export const NotificationProvider: (props: any) => React.JSX.Element;
}

declare module 'ui_components/client.provider' {
    import { ClientContextProps } from 'shared-types';
    export const ClientContext: React.Context<ClientContextProps>;
    export const ClientProvider: (props: any) => React.JSX.Element;
}

declare module 'ui_components/screen.hook' {
    export const useIsMobile: (breakpoint?: number) => boolean;
}
