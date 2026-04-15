import { GenericResponse } from '..';

export interface PaymentStripeControllerInterface {
    createCustomer(data?: CreateCustomerRequest): Promise<GenericResponse>;
    generatePayment(data?: GeneratePaymentRequest): Promise<GeneratePaymentResponse>;
    inactivePaymentMethod(data?: InactivePaymentMethodRequest): Promise<GenericResponse>;
    getAllSubscriptions(): Promise<SubscriptionResponse>;
    getAllPaymentMethods(): Promise<PaymentMethodsResponse>;
    getStatusSubscription(): Promise<SubscriptionStatusResponse>;
    paySubscription(): Promise<GenericResponse>;
    getAllInvoices(): Promise<InvoiceListResponse>;
    getPendingValues(): Promise<PendingValuesResponse>;
    getSubscriptionsByClient(data?: SubscriptionByClientRequest): Promise<SubscriptionResponse>;
    getCatalogPayment(): Promise<GetCatalogPaymentResponse>;
    getCustomerSetting(): Promise<GetCustomerSettingResponse>;
    updateCustomerSetting(data?: UpdateCustomerSetting): Promise<GenericResponse>;
}

export interface PaymentStripeInterface {
    createCustomer(data?: CreateCustomerRequest, signal?: AbortSignal): Promise<GenericResponse>;
    generatePayment(data?: GeneratePaymentRequest, signal?: AbortSignal): Promise<GeneratePaymentResponse>;
    inactivePaymentMethod(data?: InactivePaymentMethodRequest, signal?: AbortSignal): Promise<GenericResponse>;
    getAllSubscriptions(signal?: AbortSignal): Promise<SubscriptionResponse>;
    getAllPaymentMethods(signal?: AbortSignal): Promise<PaymentMethodsResponse>;
    getStatusSubscription(signal?: AbortSignal): Promise<SubscriptionStatusResponse>;
    paySubscription(signal?: AbortSignal): Promise<GenericResponse>;
    getAllInvoices(signal?: AbortSignal): Promise<InvoiceListResponse>;
    getPendingValues(signal?: AbortSignal): Promise<PendingValuesResponse>;
    getSubscriptionsByClient(data?: SubscriptionByClientRequest, signal?: AbortSignal): Promise<SubscriptionResponse>;
    getCatalogPayment(signal?: AbortSignal): Promise<GetCatalogPaymentResponse>;
    getCustomerSetting(signal?: AbortSignal): Promise<GetCustomerSettingResponse>;
    updateCustomerSetting(data?: UpdateCustomerSetting, signal?: AbortSignal): Promise<GenericResponse>;
}

export interface SubscriptionData {
    paymentDate: string;
    idSubscription: string;
    codeSubscription: string;
    creditCard: string;
    amount: number;
    payMethod: string;
    status: string;
}

export interface SubscriptionResponse extends GenericResponse {
    data?: SubscriptionData[];
}

export interface CreateCustomerRequest {
    name?: string;
    email?: string;
    paymentMethod?: string;
    priceId?: string;
    phone?: string;
    card_name?: string;
    country?: string;
    line1?: string;
    postal_code?: string;
    display_brand?: string;
    exp_month?: number;
    exp_year?: number;
    funding?: string;
    last4?: string;
    state?: string;
    idRate?: string;
}

export interface GeneratePaymentRequest {
    amount?: number;
    currency?: number;
    paymentMethodTypes?: string;
}

export interface GeneratePaymentData {}

export interface GeneratePaymentResponse extends GenericResponse {
    data?: GeneratePaymentData;
}

export interface PaymentMethodData {
    idPaymentMethod: string;
    nameCard: string;
    customer: string;
    country: string;
    displayBrand: string;
    expMonth: string;
    expYear: string;
    status: string;
    last4Card: string;
}

export interface PaymentMethodsResponse extends GenericResponse {
    data?: PaymentMethodData[];
}

export interface InactivePaymentMethodRequest {
    idPaymentMethod: string;
}

export interface SubscriptionStatusRequest {
    idExternalEnterprise: string;
}

export interface SubscriptionStatusData {
    status: string;
    message?: string;
}

export interface SubscriptionStatusResponse extends GenericResponse {
    data: SubscriptionStatusData;
}

export interface InvoiceListData {
    idBilling: string;
    customer: string;
    orderNo: string;
    quantity: number;
    unitPrice: number;
    subTotal: number;
    discount: number;
    iva: number;
    total: number;
    createdAt: string;
}

export interface InvoiceListResponse extends GenericResponse {
    data?: InvoiceListData[];
}

export interface PaySubscriptionRequest {
    idRate?: string;
}

export interface PendingValuesData {
    codeSubscription: string;
    description: string;
    effectiveDate: Date;
    creditCard: string;
    availableDays: number;
    costPerLocation: string;
    paymentMethod: string;
    paymentFrequency: string;
    billableLocation: number;
    nonBillableLocation: number;
    subscriptionAmount: string;
    costPerLocationWithDiscount: number;
    discount: number;
}

export interface PendingValuesResponse extends GenericResponse {
    data?: PendingValuesData;
}

export interface SubscriptionByClientRequest {
    startDate?: string;
    endDate?: string;
    paymentMethod?: string;
}

export interface GetCatalogPaymentData {
    idCatalog: string;
    catalogName: string;
    catalogValue: string;
    catalogType: string;
}

export interface GetCatalogPaymentResponse extends GenericResponse {
    data?: GetCatalogPaymentData[];
}

export interface GetCustomerSettingData {
    idCustomer: string;
    codeCustomer: string;
    email: string;
    codeProduct: string;
    productName: string;
    description: string;
    costPerLocation: string;
    discount: number;
    idPaymentPeriod: string;
    frecuency: string;
    idPaymentMethod: string;
    payMethod: string;
    idPaymentType: string;
    autoPay: string;
    gracePeriod: number;
    payPeriod: string;
    price1: string;
    price2: string;
}

export interface GetCustomerSettingResponse extends GenericResponse {
    data?: GetCustomerSettingData;
}

export interface UpdateCustomerSetting {
    paymentMethod: string;
    paymentPeriod: string;
    paymentType: string;
    idPaymentMethod: string;
}
