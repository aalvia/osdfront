import {
    CatalogPaymentSettingControllerContext
} from "./catalog-payment-setting.enum";

export const CatalogPaymentControllerContext = {
    ...CatalogPaymentSettingControllerContext,
} as const;

export type CatalogPaymentControllerContext = typeof CatalogPaymentSettingControllerContext