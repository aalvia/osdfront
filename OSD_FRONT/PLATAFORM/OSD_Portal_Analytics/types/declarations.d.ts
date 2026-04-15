declare module 'services/disable-dev-tools.helper' {
    export const disableDevTools: () => void;
}

declare module 'services/console-log.helper' {
    export const consoleLog: (message?: string, ...argument: any) => void;
}

declare module 'ui_components/get-index-field.helper' {
    import { IFormField } from 'shared-types';

    export function getIndexField(fields: IFormField[], field: string): number;
    export function getIndexField(fields: IFormField[], field: string[]): number[];
}

declare module 'services/navigation.helper' {
    import { NavigationPageOptions } from 'shared-types';
    export const useNavigation: () => {
        navigateTo: (page: any, options?: NavigationPageOptions) => void;
        goBack: () => void
    };
    export const redirectRoot: () => void;
}

declare module 'ui_components/resources.util' {
    import { AppImages, MenuImages, PaletteColors } from 'shared-types';
    export const colors: {
        [key in PaletteColors]: string;
    }
    export const appImages: {
        [key in AppImages]: string;
    }
    export const menuImages: {
        [key in MenuImages]: string;
    }
}

declare module 'ui_components/loading-data.helper' {
    export const changeLoadingValue: (prevValue: React.MutableRefObject<any>, setValue: React.Dispatch<React.SetStateAction<any>>, enableLoading?: boolean, key?: any) => void;
    export const changePage: (auxPage: React.MutableRefObject<number>, setAuxPage: React.Dispatch<React.SetStateAction<number>>) => void;
    export const changeLoadingOnScrollValue: (prevValue: React.MutableRefObject<boolean>, setValue: React.Dispatch<React.SetStateAction<boolean>>, currentValue?: boolean) => void;
    export const updateDataList: <T, TData>(auxCurrentData: React.MutableRefObject<T>, setAuxCurrentData: React.Dispatch<React.SetStateAction<T>>, oldDataList: TData[], newDataList: TData[], key: any, itemKey?: string) => void
}

declare module 'ui_components/sidebar-rate.component' {
    export const SideBarRateComponent: (props: Record<string, any>) => React.JSX.Element;
}


declare module 'ui_components/truncate-text.helper' {
    export const truncateText: (text: any, maxLength?: number) => string
}

declare module 'ui_components/loading-data.hook' {
    import { ILoadingData, LoadingDataActions } from 'shared-types';
    const useLoadingData: <T, TData = any, TFilter = Record<string, any>>(props?: ILoadingData) => LoadingDataActions<T, TData, TFilter>
}

declare module 'ui_components/partial.hook' {
    export const usePartial: (fn: any, dependencies: any) => (...args: any[]) => any
}

declare module 'ui_components/sidebar-content.hook' {
    import { SidebarConfirmDataActions, SidebarConfirmHook } from 'shared-types';
    export const useSidebarContentHook: (props?: SidebarConfirmHook) => SidebarConfirmDataActions
}

declare module 'ui_components/alert-confirm.hook' {
    import { AlertConfirmHook, AlertDataActions } from 'shared-types';
    export const useAlertConfirmHook: (props?: AlertConfirmHook) => AlertDataActions
}

declare module 'ui_components/active-permission.hook' {
    import { ActivePermissionActions } from 'shared-types';
    export const useActivePermission: () => ActivePermissionActions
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
    export const FormComponent: React.ForwardRefExoticComponent<FormComponentProps & React.RefAttributes<FormComponentPropsRef>>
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

declare module 'ui_components/date-format.helper' {
    import { TypeDateFormat } from 'shared-types';
    export const dateToFormatDate: (date: any, type: TypeDateFormat) => string;
    export const convertDateToMomentDate: (date: Date[] | Date) => any;
    export const stringToDate: (dateString: string, originFormat: string) => Date;
}

declare module 'ui_components/subscription.provider' {
    import { SubscriptionContextProps } from 'shared-types';
    export const SubscriptionContext: React.Context<SubscriptionContextProps>;
    export const SubscriptionProvider: (props: any) => React.JSX.Element;
}


declare module 'services/analytics.use-cases' {
    export const onCancelCreateGoal: () => void;
    export const onCancelGetAllGoals: () => void;
    export const onCancelGetGoalById: () => void;
    export const onCancelUpdateGoal: () => void;
    export const onCancelDeleteGoal: () => void;
    export const onCancelGetAllPayors: () => void;
    export const onCancelGetAllOrthodonticTreatments: () => void;
    export const onCancelGetAllPayorsName: () => void;
    export const onCancelGetPayorById: () => void;
    export const onCancelCreatePayor: () => void;
    export const onCancelUpdatePayor: () => void;
    export const onCancelGetOrthodonticTreatmentById: () => void;
    export const onCancelCreateOrthodonticTreatment: () => void;
    export const onCancelUpdateOrthodonticTreatment: () => void;
    export const onCancelDeleteOrthodonticTreatment: () => void;
    export const onCancelGetGoalClients: () => void;
    export const onCancelGetPayorClients: () => void;
    export const onCancelGetOrthodonticTreatmentClients: () => void;
    export const onCancelGetAllOsdPayorsTypes: () => void;
    export const onCancelCreateOsCode: () => void;
    export const onCancelGetAllOsCodes: () => void;
    export const onCancelGetOsCodeById: () => void;
    export const onCancelUpdateOsCode: () => void;
    export const onCancelDeleteOsCode: () => void;
    export const onCancelGetOsCodeClients:() => void;
    export const onCancelCreateOsCodeCategory: () => void;
    export const onCancelGetAllKpisStandards:() => void;
    export const onCancelGetAllApiCodes:() => void;
    export const onCancelGetAllKpis:() => void;
    export const onCancelUpdateOsCodeCategory:() => void;
    export const onCancelDeleteOsCodeCategory:() => void;
}
declare module 'services/analytics.controller' {
    import { AnalyticsControllerInterface } from 'shared-types';
  
    export const AnalyticsController: AnalyticsControllerInterface;
}

declare module 'services/connection.use-cases' {
    export const onCancelGetAllLocationsByClient: () => void
}

declare module 'services/connection.controller' {
    import { ConnectionControllerInterface } from 'shared-types';
  
    export const ConnectionController: ConnectionControllerInterface;
}

declare module 'services/provider.use-cases' {
    export const onCancelGetGroupsByClient: () => void;
}
declare module 'services/provider.controller' {
    import { ProviderControllerInterface } from 'shared-types';
  
    export const ProviderController: ProviderControllerInterface;
}


declare module 'services/security.use-cases' {
    export const onCancelGetClientsByPrefix: () => void;
    export const onCancelGetAllActiveClients: () => void;
}

declare module 'services/security.controller' {
    import { SecurityControllerInterface } from 'shared-types';
  
    export const SecurityController: SecurityControllerInterface;
}

declare module 'services/catalog.use-cases' {
    export const onCancelGetCatalogData: () => void
    export const onCancelGetCatalogGoalFrequency: () => void;
    export const onCancelGetCatalogOrthodonticAge: () => void;
    export const onCancelGetCatalogOrthodonticDuration: () => void;
    export const onCancelGetCatalogOrthodonticType: () => void;
    export const onCancelGetCatalogOrthodonticInsurance: () => void;
}

declare module 'services/catalog.controller' {
    import { CatalogControllerInterface } from 'shared-types';
  
    export const CatalogController: CatalogControllerInterface;
}

declare module 'ui_components/tooltip.component' {
    import { TooltipComponentProps } from 'shared-types';
    export const TooltipComponent: (props: TooltipComponentProps) => React.JSX.Element;
}

declare module 'ui_components/json-parse.helper' {
    export function groupItemsWithAlias(items: Record<string, any>[], groupBy: string, keyMap: Record<string, string>,): Record<string, any[]>;
}