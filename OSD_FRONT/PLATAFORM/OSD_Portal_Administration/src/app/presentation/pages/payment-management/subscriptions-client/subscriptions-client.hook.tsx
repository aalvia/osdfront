import React, { useContext, useEffect, useMemo, useState } from 'react';
import { CatalogController } from 'services/catalog.controller';
import { consoleLog } from 'services/console-log.helper';
import { formatCurrency } from 'services/currency.helper';
import { PaymentController } from 'services/payment.controller';
import { onCancelGetSubscriptionsByClient } from 'services/payment.use-cases';
import {
    AccessType,
    AlertAction,
    CalendarMode,
    CalendarViewType,
    CatalogData,
    CatalogDataResponse,
    ElementIteration,
    FieldValidationType,
    GenericResponse,
    IconFamily,
    IFormField,
    LoadingDataActions,
    NavigationPage,
    PaletteColors,
    PendingValuesData,
    PendingValuesResponse,
    PermissionType,
    ResponseCodeDB,
    SubscriptionByClientRequest,
    SubscriptionData,
    SubscriptionResponse,
    SubscriptionStatusType,
    ToastActionId,
    TypeFormField,
    TypeLoading,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { CardComponent } from 'ui_components/card.component';
import { DataTableYearFilterComponent } from 'ui_components/data-table-year-filter.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { formatDate, getMinAndMaxDate } from 'ui_components/date-format.helper';
import { DropdownComponent } from 'ui_components/dropdown.component';
import { IconComponent } from 'ui_components/icon.component';
import { ImageComponent } from 'ui_components/image.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { LoadingComponent } from 'ui_components/loading.component';
import { appImages, colors } from 'ui_components/resources.util';
import { StatusComponent } from 'ui_components/status.component';
import { SubscriptionContext } from 'ui_components/subscription.provider';
import { TextEllipsisComponent } from 'ui_components/text-ellipsis.component';
import { ToastContext } from 'ui_components/toast.provider';
import { truncateText } from 'ui_components/truncate-text.helper';

enum Field {
    status = 'status',
    receipt = 'receiptUrl',
    amount = 'amount',
}

const toastId = ToastActionId.payment;

interface SubscriptionClientHookProps {
    pendingValues?: LoadingDataActions<PendingValuesResponse, PendingValuesData, Record<string, any>>;
    openSettingsSidebar?: () => void;
    onGetPendingValues?: () => Promise<void>;
}

export const useSubscriptionsClientHook = ({
    pendingValues,
    openSettingsSidebar,
    onGetPendingValues,
}: SubscriptionClientHookProps) => {
    const subscriptions = useLoadingData<SubscriptionResponse, SubscriptionData>({ dataKey: 'data' });
    const payData = useLoadingData();
    const { showToast } = useContext(ToastContext);
    const [year, setYear] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState(null);
    const [headerRowFields, setHeaderRowFields] = useState([
        'paymentDate',
        'idSubscription',
        'creditCard',
        'amount',
        'payMethod',
        'status',
    ]);
    const [headerRowLabels, setHeaderRowLabels] = useState([
        'Payment Date',
        'Payment Id',
        'Credit Card',
        'Amount',
        'Payment Method',
        'Status',
    ]);
    const { subscription, onGetSubscriptionStatus } = useContext(SubscriptionContext);
    const { hasAccessPermission } = useActivePermission();

    useEffect(() => {
        onGetHeaderTable();
    }, []);

    useEffect(() => {
        onGetSubscriptionsByClient();
        return () => {
            onCancelGetSubscriptionsByClient?.();
        };
    }, [year, paymentMethod]);

    const onGetHeaderTable = () => {
        if (hasAccessPermission(PermissionType.resource, NavigationPage.paymentManagement, AccessType.download)) {
            setHeaderRowFields((prev) => [...prev, 'receiptUrl']);
            setHeaderRowLabels((prev) => [...prev, 'Receipt']);
        }
    };

    const getFilters = () => {
        const startDate = year ? formatDate(year?.[0], 'YYYY-MM-DD') : '';
        const endDate = year ? formatDate(year?.[1], 'YYYY-MM-DD') : '';
        const paymentMethodCode = paymentMethod ? paymentMethod?.code : '';

        return {
            startDate,
            endDate,
            paymentMethod: paymentMethodCode,
        };
    };

    const onGetSubscriptionsByClient = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        subscriptions.onChangeLoading(true, typeLoading, enableLoading);
        const { startDate, endDate, paymentMethod } = getFilters();
        const body: SubscriptionByClientRequest = {
            startDate,
            endDate,
            paymentMethod,
        };
        const result = await PaymentController.getSubscriptionsByClient(body);
        consoleLog('onGetSubscriptionsByClient', result, body);
        subscriptions.setData(result);
        subscriptions.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onPaySubscription = async () => {
        payData.onChangeLoading(true);
        const result: GenericResponse = await PaymentController.paySubscription();
        consoleLog('onPaySubscription', result);
        payData.setData(result);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            onGetSubscriptionsByClient();
            onGetSubscriptionStatus();
            onGetPendingValues();
        }
        payData.onChangeLoading(false);

        showToast({
            id: toastId,
            title: 'Pay Subscription',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const onPay = (action?: AlertAction) => {
        if (action === AlertAction.confirm) {
            onPaySubscription();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onPay,
    });

    const onConfirmPay = () => {
        const tint = colors.secondary90 as PaletteColors;
        alert.onChangeDisplay(true, {
            title: 'Are you sure to pay this element',
            message: 'This action cannot be reversed',
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
            extraData: {
                colorClassName: 'secondary',
            },
        });
    };

    const getPaymentFrequency = (frequency) => {
        let name = '';
        if (frequency === '1') {
            name = 'Monthly';
        } else if (frequency === '6') {
            name = 'Biyearly';
        } else if (frequency === '12') {
            name = 'Annual';
        }
        return name;
    };

    const renderSubAmount = useMemo(() => {
        if (!pendingValues?.data) {
            return (
                <LoadingComponent
                    display={true}
                    container={{ position: 'relative', height: 'auto', backgroundColor: 'transparent' }}
                />
            );
        } /*else if (!pendingValues?.data?.data?.costPerLocation) {
            return (
                <div className="grid w-full m-0">
                    <div className="col-12 flex justify-content-center">
                        <p>No subscription data</p>
                    </div>
                    <div className="w-full flex justify-content-end absolute" style={{ top: 10, right: 10 }}>
                        <ImageComponent source={appImages.osdentalLogo} alt="OSDental Hero" width='150' />
                        <ButtonComponent
                            rounded={false}
                            onPressButton={openSettingsSidebar}
                            className='btn-white btn-icon ml-2 p-0 flex justify-content-end min-w-min'
                            container={{
                                borderRadius: 5
                            }} >
                            <IconComponent family={IconFamily.ion5} size={20} name="IoSettingsOutline" />
                        </ButtonComponent>
                    </div>
                </div>
            );
        } */ else {
            return (
                <>
                    <div className="col-12 lg:col-6">
                        <span className="font-bold">Cost per Location</span>
                        <h1 className="m-0">
                            {formatCurrency(Number(pendingValues?.data?.data?.costPerLocation || 0), 'USD')}
                        </h1>
                        <ItemElement title="Billable Locations:" value={pendingValues?.data?.data?.billableLocation} />
                        <ItemElement title="Non-Billable:" value={pendingValues?.data?.data?.nonBillableLocation} />
                        <ItemElement title="Payment Method:" value={pendingValues?.data?.data?.paymentMethod} />
                        <ItemElement title="Credit Card:" value={pendingValues?.data?.data?.creditCard} />
                        {pendingValues?.data?.data?.discount > 0 && (
                            <>
                                <ItemElement title="Discount:" value={`${pendingValues?.data?.data?.discount}%`} />
                                <ItemElement
                                    title="Cost per location with discount:"
                                    value={`${formatCurrency(
                                        Number(pendingValues?.data?.data?.costPerLocationWithDiscount || 0),
                                        'USD'
                                    )}`}
                                />
                            </>
                        )}
                    </div>
                    <div className="col-12 lg:col-6">
                        <div
                            className="w-full flex justify-content-end mb-5 absolute lg:relative"
                            style={{ top: 10, right: 10 }}
                        >
                            <ImageComponent
                                source={appImages.osdentalLogo}
                                alt="OSDental Hero"
                                width="150"
                                className="hidden md:block"
                            />
                            {hasAccessPermission(
                                PermissionType.resource,
                                NavigationPage.paymentManagement,
                                AccessType.create
                            ) && (
                                <ButtonComponent
                                    rounded={false}
                                    onPressButton={openSettingsSidebar}
                                    className="btn-white btn-icon ml-2 p-0 flex justify-content-end min-w-min"
                                    container={{
                                        borderRadius: 5,
                                    }}
                                >
                                    <IconComponent family={IconFamily.ion5} size={20} name="IoSettingsOutline" />
                                </ButtonComponent>
                            )}
                        </div>
                        <ItemElement title="Payment ID:" value={pendingValues?.data?.data?.codeSubscription} />
                        <ItemElement title="Effective Date:" value={pendingValues?.data?.data?.effectiveDate} />
                        <ItemElement
                            title="Available Days:"
                            value={<span style={{ color: colors.warning }}>{pendingValues?.data?.data?.availableDays}</span>}
                        />
                        <ItemElement
                            title="Payment Frequency:"
                            value={getPaymentFrequency(pendingValues?.data?.data?.paymentFrequency)}
                        />
                        {hasAccessPermission(PermissionType.resource, NavigationPage.paymentManagement, AccessType.create) &&
                            (subscription?.data?.status === SubscriptionStatusType.EXPD ||
                                subscription?.data?.status === SubscriptionStatusType.GRPD) && (
                                <div className="col-12 pl-0 pr-0 flex justify-content-end">
                                    <ButtonComponent
                                        textButton="Pay Now"
                                        rounded={false}
                                        onPressButton={() => onConfirmPay()}
                                        container={{
                                            borderRadius: 5,
                                        }}
                                        loading={payData.loadingsRef?.current?.find}
                                    />
                                </div>
                            )}
                    </div>
                </>
            );
        }
    }, [
        pendingValues?.dataRef?.current?.data,
        pendingValues?.loadingsRef?.current?.find,
        payData.loadingsRef?.current?.find,
        subscription,
    ]);

    const onChangeYearFilter = (data: any) => {
        if (data?.length > 0 && data?.[0] && data?.[1]) {
            setYear(data);
        } else if (!data) {
            setYear(null);
        }
    };

    const onChangePaymentMethod = (data: ElementIteration) => {
        setPaymentMethod(data);
    };

    const renderFilters = useMemo(() => {
        const { minDate, maxDate } = getMinAndMaxDate();
        const activateFeature = false;

        return (
            <div style={{ padding: 5, paddingTop: 15 }} className="w-full flex flex-wrap gap-2">
                <DataTableYearFilterComponent
                    onChangeValue={onChangeYearFilter}
                    filter={{
                        field: 'filter',
                        label: 'Month',
                        placeholder: 'Select a month',
                        type: TypeFormField.calendar,
                        value: null,
                        hint: '',
                        validationType: FieldValidationType.none,
                        dirty: false,
                        valid: false,
                        required: true,
                        active: true,
                        config: {
                            calendar: {
                                selectionMode: CalendarMode.range,
                                view: CalendarViewType.date,
                                minDate,
                                maxDate,
                                showIcon: true,
                                showButtonBar: true,
                            },
                        },
                    }}
                />
                {activateFeature && (
                    <div className="flex">
                        <PaymentMethodSelector onChangeValue={onChangePaymentMethod} />
                    </div>
                )}
            </div>
        );
    }, []);

    const renderBodyValue = (data: SubscriptionData, field: any) => {
        switch (field) {
            case Field.status:
                return <StatusComponent value={data?.[field]} />;
            case Field.receipt:
                if (data[Field.receipt]) {
                    return (
                        <a href={data[Field.receipt]} target="_blank">
                            <IconComponent
                                family={IconFamily.ion5}
                                name="IoDocumentAttachOutline"
                                size={18}
                                container={{ padding: 0 }}
                            />
                        </a>
                    );
                }
                return null;
            case Field.amount:
                return <span>{formatCurrency(data?.[field], 'USD')}</span>;
            default:
                return <TextEllipsisComponent rawText={data?.[field]} text={truncateText(data?.[field])} numberLines={1} />;
        }
    };

    const renderTable = useMemo(() => {
        return (
            <CardComponent
                className="flex flex-wrap"
                container={{ padding: '0 20px', color: colors.secondary, flexGrow: 1 }}
            >
                <DataTableComponent
                    loading={subscriptions?.loadingsRef?.current?.find}
                    data={subscriptions.getDataList()}
                    headerRowFields={headerRowFields}
                    headerRowLabels={headerRowLabels}
                    classNameContainer="mainContainer"
                    className="unstyle-data-table"
                    renderBodyValue={renderBodyValue}
                    enableActions={false}
                    enableSearch={false}
                    title={'Subscriptions'}
                    renderHeader={renderFilters}
                    enableCreatedAt={false}
                    container={{
                        padding: 0,
                        flex: 1,
                    }}
                />
            </CardComponent>
        );
    }, [subscriptions?.loadingsRef?.current?.find]);

    return {
        renderSubAmount,
        renderTable,
        alert,
    };
};

interface ItemElementProps {
    title: string;
    value: any;
}

export const ItemElement = ({ title, value }: ItemElementProps) => {
    return (
        <div className="flex flex-wrap w-full">
            <span>{title}</span>
            <span className="ml-2 font-semibold">{value}</span>
        </div>
    );
};

interface PaymentMethodSelectorProps {
    onChangeValue: (data: ElementIteration) => void;
}

export const PaymentMethodSelector = ({ onChangeValue }: PaymentMethodSelectorProps) => {
    const paymentMethodData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });
    const [field, setField] = useState<IFormField>({
        field: 'filter',
        label: 'Payment Method',
        placeholder: 'Select a payment method',
        type: TypeFormField.dropdown,
        value: null,
        hint: '',
        validationType: FieldValidationType.none,
        dirty: false,
        valid: false,
        required: true,
        active: true,
        config: {
            dropdown: {
                enableFilter: true,
            },
        },
        extraData: {
            data: [],
        },
    });

    useEffect(() => {
        onGetCatalogPaymentMethod();
    }, []);

    useEffect(() => {
        onFillDropdown();
    }, [paymentMethodData?.dataRef?.current?.data]);

    const onGetCatalogPaymentMethod = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        paymentMethodData.onChangeLoading(true, typeLoading, enableLoading);
        const result = await CatalogController.getCatalogPaymentMethod();
        consoleLog('onGetCatalogPaymentMethod', result);
        paymentMethodData.setData(result);
        paymentMethodData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onFillDropdown = () => {
        let paymentMethodItems = [];
        const auxField = { ...field };
        if (paymentMethodData.existDataList()) {
            paymentMethodItems = paymentMethodData.getDataList().map((item) => ({
                code: item.idDetailCatalog,
                name: item.value,
            }));
        }
        auxField.extraData = { data: paymentMethodItems };
        setField(auxField);
    };

    const onChangeFieldValue = (field: IFormField) => {
        const auxField = { ...field };
        onChangeValue?.(auxField.value);
        setField(auxField);
    };

    return <DropdownComponent field={field} onChangeValue={onChangeFieldValue} />;
};
