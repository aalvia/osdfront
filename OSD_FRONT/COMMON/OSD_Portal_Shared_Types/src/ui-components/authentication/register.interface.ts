import { FormComponentPropsRef } from "../ui";

export interface RegisterInfoTabProps  {
    title?: string;
    data?: Record<string, any>
}

export interface RegisterInfoTabRefProps extends FormComponentPropsRef {}

export interface RegisterPersonalInfoTabProps extends RegisterInfoTabProps {}
export interface RegisterFinancialInfoTabProps extends RegisterInfoTabProps {}
export interface RegisterClinicalInfoTabProps extends RegisterInfoTabProps {}
export interface RegisterMarketingInfoTabProps extends RegisterInfoTabProps {}
export interface RegisterLocationInfoTabProps extends RegisterInfoTabProps {}

export interface RegisterPersonalInfoTabRefProps extends RegisterInfoTabRefProps {}
export interface RegisterFinancialInfoTabRefProps extends RegisterInfoTabRefProps {}
export interface RegisterClinicalInfoTabRefProps extends RegisterInfoTabRefProps {}
export interface RegisterMarketingInfoTabRefProps extends RegisterInfoTabRefProps {}
export interface RegisterLocationInfoTabRefProps extends RegisterInfoTabRefProps {}