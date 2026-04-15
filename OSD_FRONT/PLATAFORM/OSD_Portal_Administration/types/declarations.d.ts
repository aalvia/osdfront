declare module 'services/disable-dev-tools.helper' {
    export const disableDevTools: () => void;
}

declare module 'services/security.use-cases' {
    export const onCancelGenerateAccessToken: () => void;
    export const onCancelForgotPassword: () => void;
    export const onCancelResetPassword: () => void;
    export const onCancelChangePassword: () => void;
    export const onCancelLogin: () => void;
    export const onCancelLogout: () => void;
    export const onCancelEnterprisePolicies: () => void;
    export const onCancelGetAllClients: () => void;
    export const onCancelGetAllActiveClients: () => void;
    export const onCancelGetAllClientsByUser: () => void;
    export const onCancelGetClientById: () => void;
    export const onCancelGetAllUsersPage: () => void;
    export const onCancelCreateUser: () => void;
    export const onCancelUpdateUser: () => void;
    export const onCancelGetUserById: () => void;
    export const onCancelInactiveUser: () => void;
    export const onCancelGetReportByClient: () => void;
    export const onCancelGetAllReportsByUser: () => void;
    export const onCancelCreateClient: () => void;
    export const onCancelUpdateClient: () => void;
    export const onCancelGetClientById: () => void;
    export const onCancelInactiveClient: () => void;
    export const onCancelCreateProfile: () => void;
    export const onCancelGetAllProfiles: () => void;
    export const onCancelGetAllProfilesByUser: () => void;
    export const onCancelGetProfileById: () => void;
    export const onCancelUpdateProfile: () => void;
    export const onCancelInactiveProfile: () => void;
    export const onCancelCreateReport: () => void;
    export const onCancelGetAllReports: () => void;
    export const onCancelGetReportById: () => void;
    export const onCancelUpdateReport: () => void;
    export const onCancelInactiveReport: () => void;
    export const onCancelCreateLocation: () => void;
    export const onCancelGetAllLocations: () => void;
    export const onCancelGetLocationById: () => void;
    export const onCancelUpdateLocation: () => void;
    export const onCancelInactiveLocation: () => void;
    export const onCancelGetAllReportResourcesByReport: () => void;
    export const onCancelGetAllProfileResources: () => void;
    export const onCancelCreateSettings: () => void;
    export const onCancelGetAllSettings: () => void;
    export const onCancelGetDashboardCardData: () => void;
    export const onCancelGetAuditLog: () => void;
    export const onCancelGetClientsWithRelatedReport: () => void;
    export const onCancelTruncateAuthorizations: () => void;
    export const onCancelTruncateAuditlogs: () => void;
    export const onCancelUpdateUserAesKey: () => void;
    export const onCancelUpdateRSAKeys: () => void;
    export const onCancelGetAllServerEndpoints: () => void;
    export const onCancelCreateServerEndpoint: () => void;
    export const onCancelGetServerEndpointById: () => void;
    export const onCancelUpdateServerEndpoint: () => void;
    export const onCancelDeleteServerEndpoint: () => void;
    export const onCancelGetClientsByPrefix: () => void;
    export const onCancelDeleteUserAccount: () => void;
    export const onCancelGetAllModules: () => void;
    export const onCancelGetAllChildrenByModule: () => void;
    export const onCancelInsertModule: () => void;
    export const onCancelUpdateModule: () => void;
    export const onCancelDeleteModule: () => void;
    export const onCancelCreateUpdateMfa: () => void;
    export const onCancelCreateUpdateAdvertisements: () => void;
    export const onCancelGetNewMarketingAbbreviation: () => void;
    export const onCancelForcePasswordChange: () => void;
    export const onCancelUserBlockedChange: () => void;
    export const onCancelGetProfileTypes: () => void;
    export const onCancelClearAllRedisCache: () => void;
    export const onCancelGetAllProviderIntegrations: () => void;
}

declare module 'services/security.controller' {
    import { SecurityControllerInterface } from 'shared-types';

    export const SecurityController: SecurityControllerInterface;
}

declare module 'services/connection.use-cases' {
    export const onCancelGetAllServerEndpoints: () => void;
    export const onCancelCreateServerEndpoint: () => void;
    export const onCancelGetServerEndpointById: () => void;
    export const onCancelUpdateServerEndpoint: () => void;
    export const onCancelDeleteServerEndpoint: () => void;
    export const onCancelApiServerEndpoint: () => void;
    export const onCancelGetProviderByConnType: () => void;
    export const onCancelCreateProviderLocation: () => void;
    export const onCancelGetAllProviderByLocation: () => void;
    export const onCancelGetProviderLocationById: () => void;
    export const onCancelUpdateProviderLocation: () => void;
    export const onCancelDeleteProviderLocation: () => void;
    export const onCancelGetAllProviders: () => void;
    export const onCancelGetLocationsByClient: () => void;
    export const onCancelConfigProviderIntegration: () => void;
    export const onCancelGetProviderIntegrations: () => void;
    export const onCancelCreateConnectionClientUrl: () => void;
    export const onCancelGetListConnection: () => void;
    export const onCancelGetUrlConnection: () => void;
    export const onCancelGetAllClientsWithConnections: () => void;
    export const onCancelDeleteConnectionClient: () => void;
    export const onCancelGetAllConnectionByIntegrations: () => void;
    export const onCancelDeleteProviderIntegration: () => void;
    export const onCancelChangeApiProviderIntegration: () => void;
    export const onCancelCreateConnectionProvider: () => void;
    export const onCancelGetAllConnectionProviders: () => void;
    export const onCancelGetConnectionProviderById: () => void;
    export const onCancelUpdateConnectionProvider: () => void;
    export const onCancelDeleteConnectionProvider: () => void;
    export const onCancelChangeStatusConnectionProvider: () => void;
    export const onCancelUpdateIntegrationProviderForm: () => void;
    export const onCancelGetConnectionDetailById: () => void;
    export const onCancelCreateUpdateConnectionDetail: () => void;
}

declare module 'services/connection.controller' {
    import { ConnectionControllerInterface } from 'shared-types';

    export const ConnectionController: ConnectionControllerInterface;
}

declare module 'services/power-bi.use-cases' {
    export const onCancelGetAllReportsBi: () => void;
    export const onCancelGetAllWorkspaces: () => void;
    export const onCancelPowerbiApiConsumer: () => void;
    export const onCancelGetReportResourcesByReportId: () => void;
    export const onCancelInsertReportResource: () => void;
    export const onCancelUpdateReportResource: () => void;
    export const onCancelDeleteReportResource: () => void;
}

declare module 'services/power-bi.controller' {
    import { PowerBIControllerInterface } from 'shared-types';

    export const PowerBIController: PowerBIControllerInterface;
}

declare module 'services/payment.use-cases' {
    export const onCancelCreateSubscription: () => void;
    export const onCancelGeneratePayment: () => void;
    export const onCancelGetAllSubscriptions: () => void;
    export const onCancelGetAllPaymentMethods: () => void;
    export const onCancelInactivePaymentMethod: () => void;
    export const onCancelPaySubscription: () => void;
    export const onCancelGetAllInvoices: () => void;
    export const onCancelGetRatesForPayment: () => void;
    export const onCancelInsertPaymentSettingCustomer: () => void;
    export const onCancelUpdatePaymentSettingCustomer: () => void;
    export const onCancelGetPaymentSettingCustomerById: () => void;
    export const onCancelGetPaymentLocationsById: () => void;
    export const onCancelInsertRate: () => void;
    export const onCancelEditRate: () => void;
    export const onCancelDeleteRate: () => void;
    export const onCancelGetRatesByClient: () => void;
    export const onCancelGetPendingValues: () => void;
    export const onCancelGetSubscriptionsByClient: () => void;
    export const onCancelGetCatalogPayment: () => void;
}

declare module 'services/payment.controller' {
    import { PaymentControllerInterface } from 'shared-types';

    export const PaymentController: PaymentControllerInterface;
}

declare module 'services/maintenance.use-cases' {
    export const onCancelInsertMaintenance: () => void;
    export const onCancelUpdateMaintenance: () => void;
    export const onCancelGetAllMaintenance: () => void;
    export const onCancelRefreshWebApp: () => void;
}

declare module 'services/maintenance.controller' {
    import { MaintenanceControllerInterface } from 'shared-types';

    export const MaintenanceController: MaintenanceControllerInterface;
}

declare module 'services/clinical.use-cases' {
    export const onCancelGetClinicalAttributesByLocationId: () => void;
    export const onCancelInsertAndUpdateClinicalAttributes: () => void;
}

declare module 'services/clinical.controller' {
    import { ClinicalControllerInterface } from 'shared-types';

    export const ClinicalController: ClinicalControllerInterface;
}

declare module 'services/catalog.use-cases' {
    export const onCancelGetCatalogData: () => void;
    export const onCancelGetCatalogBookTypes: () => void;
    export const onCancelGetCatalogTrackingColumns: () => void;
    export const onCancelGetCatalogConnectionTypes: () => void;
    export const onCancelGetCatalogTimeZones: () => void;
    export const onCancelGetCatalogPaymentPeriod: () => void;
    export const onCancelGetCatalogPaymentType: () => void;
    export const onCancelGetCatalogPaymentMethod: () => void;
    export const onCancelCreateMasterCatalog: () => void;
    export const onCancelGetAllMasterCatalog: () => void;
    export const onCancelGetDetailCatalogById: () => void;
    export const onCancelUpdateMasterCatalog: () => void;
    export const onCancelInactiveMasterCatalog: () => void;
    export const onCancelInactiveDetailCatalog: () => void;
    export const onCancelGetIntegrationProviderFormById: () => void;
    export const onCancelGetAllIntegrationProviderFields: () => void;
}

declare module 'services/catalog.controller' {
    import { CatalogControllerInterface } from 'shared-types';

    export const CatalogController: CatalogControllerInterface;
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
    import { FieldValidationType } from 'shared-types';
    export const getErrorMessageRegularExpression: (validationType: FieldValidationType) => string;
    export const getRegularExpression: (validationType: FieldValidationType) => RegExp | string;
}

declare module 'ui_components/validate-field-value.helper' {
    import { FieldValidationType } from 'shared-types';
    export const validateFieldValue: (validationType: FieldValidationType, text: string) => boolean;
}

declare module 'ui_components/form.helper' {
    import { IFormField, FormResult } from 'shared-types';
    export const handlerSubmitForm: (form: IFormField[]) => FormResult;
    export const parseDynamicForm: (data: FormResult) => DynamicForm;
    export const mapFieldConfig: (form: IFormField[]) => any[];
}

declare module 'ui_components/uniq-element.helper' {
    export const hasDuplicateField: <T>(
        data: T[],
        newItem: T,
        keyExtractor: (item: T) => any,
        idExtractor?: (item: T) => any
    ) => boolean;
}

declare module 'services/navigation.helper' {
    import { NavigationPageOptions } from 'shared-types';
    export const useNavigation: () => {
        navigateTo: (page: any, options?: NavigationPageOptions) => void;
        goBack: () => void;
        redirectTo: (url: string) => void;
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
    import { AppImages, MenuImages, PaletteColors } from 'shared-types';
    export const colors: {
        [key in PaletteColors]: string;
    };
    export const appImages: {
        [key in AppImages]: string;
    };
    export const menuImages: {
        [key in MenuImages]: string;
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

declare module 'ui_components/date-format.helper' {
    import { TypeDateFormat } from 'shared-types';
    export const dateToFormatDate: (date: any, type: TypeDateFormat) => string;
    export const convertDateToMomentDate: (date: Date[] | Date) => any;
    export const getMinAndMaxDate: () => any;
    export const formatDate: (date: any, format: string) => string;
}
declare module 'ui_components/sidebar-rate.component' {
    export const SideBarRateComponent: (props: Record<string, any>) => React.JSX.Element;
}

declare module 'ui_components/chart.component' {
    import { ChartComponentProps } from 'shared-types';
    export const ChartComponent: (props: ChartComponentProps) => React.JSX.Element
}

declare module 'ui_components/truncate-text.helper' {
    export const truncateText: (text: any, maxLength?: number) => string;
    export const extractDomain: (url: string) => string;
    export const textToUrlPath: (text?: string) => string;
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

declare module 'ui_components/sidebar-content.hook' {
    import { SidebarConfirmDataActions, SidebarConfirmHook } from 'shared-types';
    export const useSidebarContentHook: (props?: SidebarConfirmHook) => SidebarConfirmDataActions;
}

declare module 'ui_components/alert-confirm.hook' {
    import { AlertConfirmHook, AlertDataActions } from 'shared-types';
    export const useAlertConfirmHook: (props?: AlertConfirmHook) => AlertDataActions;
}

declare module 'ui_components/active-permission.hook' {
    import { ActivePermissionActions } from 'shared-types';
    export const useActivePermission: () => ActivePermissionActions;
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

declare module 'ui_components/dropdown.component' {
    import { DropdownComponentProps } from 'shared-types';
    export const DropdownComponent: (props: DropdownComponentProps) => React.JSX.Element;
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

declare module 'ui_components/data-table.component' {
    import { DataTableComponentProps } from 'shared-types';
    export const DataTableComponent: (props: DataTableComponentProps) => React.JSX.Element;
}

declare module 'ui_components/icon.component' {
    import { IconComponentProps } from 'shared-types';
    export const IconComponent: (props: IconComponentProps) => React.JSX.Element;
}

declare module 'ui_components/card.component' {
    import { CardComponentProps } from 'shared-types';
    export const CardComponent: (props: CardComponentProps) => React.JSX.Element;
}

declare module 'ui_components/stepper.component' {
    import { StepperComponentProps } from 'shared-types';
    export const StepperComponent: (props: StepperComponentProps) => React.JSX.Element;
}

declare module 'ui_components/tabs.component' {
    import { TabsComponentProps } from 'shared-types';
    export const TabsComponent: (props: TabsComponentProps) => React.JSX.Element;
}

declare module 'ui_components/tabs-menu.component' {
    import { TabsMenuComponentProps } from 'shared-types';
    export const TabsMenuComponent: (props: TabsMenuComponentProps) => React.JSX.Element;
}

declare module 'ui_components/tabs-vertical.component' {
    import { TabsVerticalComponentProps } from 'shared-types';
    export const TabsVerticalComponent: (props: TabsVerticalComponentProps) => React.JSX.Element;
}

declare module 'ui_components/text-ellipsis.component' {
    import { TextEllipsisComponentProps } from 'shared-types';
    export const TextEllipsisComponent: (props: TextEllipsisComponentProps) => React.JSX.Element;
}

declare module 'ui_components/image.component' {
    import { ImageComponentProps } from 'shared-types';
    export const ImageComponent: (props: ImageComponentProps) => React.JSX.Element;
}

declare module 'ui_components/ads-item.component' {
    import { AdsItemComponentProps } from 'shared-types';
    export const AdsItemComponent: (props: AdsItemComponentProps) => React.JSX.Element;
}

declare module 'ui_components/grid.component' {
    import { GridComponentProps } from 'shared-types';
    export const GridComponent: (props: GridComponentProps) => React.JSX.Element;
}

declare module 'ui_components/mansory.component' {
    import { MansoryComponentProps } from 'shared-types';
    export const MansoryComponent: (props: MansoryComponentProps) => React.JSX.Element;
}

declare module 'ui_components/dashboard-card-item.component' {
    import { DashboardCardItemComponentProps } from 'shared-types';
    export const DashboardCardItemComponent: (props: DashboardCardItemComponentProps) => React.JSX.Element;
}

declare module 'ui_components/json-format.component' {
    import { JsonFormatComponentProps } from 'shared-types';
    export const JsonFormatComponent: (props: JsonFormatComponentProps) => React.JSX.Element;
}

declare module 'services/mutate-data-security.helper' {
    export const encryptValueWithAES: (data: any) => any;
    export const encryptValueWithUserAES: (data: any, userToken?: string) => any;
    export const decryptValueWithAES: <T = any>(data: any) => T;
    export const decryptValueWithUserAES: <T = any>(data: any, userToken?: string) => T;
    export const encryptValueWithRSA: (data: any) => any;
    export const decryptValueWithRSA: (data: any) => any;
}

declare module 'ui_components/status.component' {
    import { StatusComponentProps } from 'shared-types';
    export const StatusComponent: (props: StatusComponentProps) => React.JSX.Element;
}

declare module 'ui_components/settings-additional-info' {
    export const SettingsAdditionalInfoComponent: () => React.JSX.Element;
}

declare module 'ui_components/payment-card.component' {
    import { PaymentCardProps } from 'shared-types';
    export const PaymentCardComponent: (props: PaymentCardProps) => React.JSX.Element;
}

declare module 'ui_components/payment-method-item.component' {
    import { PaymentMethodItemProps } from 'shared-types';
    export const PaymentMethodItemComponent: (props: PaymentMethodItemProps) => React.JSX.Element;
}

declare module 'ui_components/label.component' {
    import { LabelComponentProps } from 'shared-types';
    export const LabelComponent: (props: LabelComponentProps) => React.JSX.Element;
}

declare module 'ui_components/data-table-filter.component' {
    import { DataTableFilterComponentProps } from 'shared-types';
    export const DataTableFilterComponent: (props: DataTableFilterComponentProps) => React.JSX.Element;
}

declare module 'ui_components/authentication-factor.hook' {
    export const AuthenticationFactorComponent: (props: Record<string, any>) => React.JSX.Element;
}

declare module 'ui_components/menu-item.component' {
    import { ElementIteration } from 'shared-types';
    export const MenuItemComponent: (props: ElementIteration) => React.JSX.Element;
}

declare module 'services/uuid.helper' {
    export const generateUuid: () => string;
    export const getUUIDKeys: (obj: Record<string, any>) => string[];
    export const existUuid: <T>(array: T[], keyExtractor: (item: T) => string) => boolean;
    export const generateEmptyUuid: () => string;
}

declare module 'ui_components/date-format.helper' {
    import { TypeDateFormat } from 'shared-types';
    export const stringToDate: (dateString: string, originFormat: string) => Date;
}

declare module 'ui_components/notification.provider' {
    import { NotificationContextProps } from 'shared-types';
    export const NotificationContext: React.Context<NotificationContextProps>;
    export const NotificationProvider: (props: any) => React.JSX.Element;
}

declare module 'ui_components/loading.component' {
    import { LoadingComponentProps } from 'shared-types';
    export const LoadingComponent: (props: LoadingComponentProps) => React.JSX.Element;
}

declare module 'ui_components/integration-config-filter.component' {
    import { IntegrationConfigFilterComponentProps } from 'shared-types';
    export const IntegrationConfigFilterComponent: (props: IntegrationConfigFilterComponentProps) => React.JSX.Element;
}

declare module 'ui_components/data-table-year-filter.component' {
    import { DataTableYearFilterComponentProps } from 'shared-types';
    export const DataTableYearFilterComponent: (props: DataTableYearFilterComponentProps) => React.JSX.Element;
}

declare module 'ui_components/dropdown.component' {
    import { DropdownComponentProps } from 'shared-types';
    export const DropdownComponent: (props: DropdownComponentProps) => React.JSX.Element;
}

declare module 'services/currency.helper' {
    export const formatCurrency: (value: number, currency: string) => string;
}

declare module 'ui_components/json-parse.helper' {
    import { FormResult } from 'shared-types';
    export const groupItemsWithAlias: (
        items: Record<string, any>[],
        groupBy: string,
        keyMap: Record<string, string>,
        mapFn?: (item: any) => any
    ) => Record<string, any[]>;
}

declare module 'ui_components/subscription.provider' {
    import { SubscriptionContextProps } from 'shared-types';
    export const SubscriptionContext: React.Context<SubscriptionContextProps>;
    export const SubscriptionProvider: (props: any) => React.JSX.Element;
}
