import React, { useContext, useEffect, useMemo, useState } from 'react';
import { consoleLog } from 'services/console-log.helper';
import { DataTableActions, PaymentMethodResult, PaymentMethodData, PaymentMethodsResponse, ResponseCodeDB, ToastActionId, TypeLoading, UserProfileType, PaletteColors, IconFamily, AlertAction, CreateCustomerRequest } from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { ButtonComponent } from "ui_components/button.component";
import { CardComponent } from 'ui_components/card.component';
import { PaymentCardComponent } from 'ui_components/payment-card.component';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { PaymentMethodsStyles } from '.';
import { PaymentController } from 'services/payment.controller';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { ToastContext } from 'ui_components/toast.provider';
import { onCancelCreateSubscription, onCancelGetAllPaymentMethods } from 'services/payment.use-cases';
import { PaymentMethodItemComponent } from 'ui_components/payment-method-item.component';
import { colors } from 'ui_components/resources.util';
import { IconComponent } from 'ui_components/icon.component';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';

const toastId = ToastActionId.endpoints

export const usePaymentMethodsHook = () => {
    const { hasPermissionProfile } = useActivePermission()
    const { showToast } = useContext(ToastContext)
    const createCustomer = useLoadingData()
    const findData = useLoadingData<PaymentMethodsResponse, PaymentMethodData>({ dataKey: 'data' });
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethodData>(null);

    const onCancelRequestSidebar = () => {
        onCancelCreateSubscription?.();
    }

    const sidebar = useSidebarContentHook({
        onClose: onCancelRequestSidebar
    });

    useEffect(() => {
        onGetInitData()
        return () => {
            onCancelGetAllPaymentMethods?.()
        }
    }, []);

    const onGetInitData = () => {
        onGetAllPaymentMethods()
    }

    const onGetAllPaymentMethods = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PaymentController.getAllPaymentMethods();
        consoleLog('onGetAllPaymentMethods', result, paymentMethod)
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPressAction = (action: DataTableActions) => {
        consoleLog('onPressAction', action)

        if (action === DataTableActions.create) {
            sidebar.onChangeDisplay(true, {
                title: 'Card Information'
            });
        }
    }

    const onDeletePaymentMethod = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PaymentController.inactivePaymentMethod({
            idPaymentMethod: paymentMethod?.idPaymentMethod
        })
        consoleLog('onDeletePaymentMethod', result, paymentMethod)
        showToast({
            id: toastId,
            title: "Payment Method",
            subtitle: result?.message,
            resultCode: result?.status
        })
        if (result.status === ResponseCodeDB.success) {
            await onGetAllPaymentMethods(false)
            findData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }
    }

    const onDelete = (action?: AlertAction) => {
        if (action === AlertAction.confirm) {
            onDeletePaymentMethod()
        }
    }

    const alert = useAlertConfirmHook({
        onClose: onDelete
    });

    const onConfirmDeletePayment = (data: PaymentMethodData) => {
        setPaymentMethod(data);
        const tint = colors.warning as PaletteColors
        alert.onChangeDisplay(true, {
            title: 'Are you sure to pay this element',
            message: 'This action cannot be reversed',
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
            extraData: {
                colorClassName: 'warning'
            }
        });
    }

    const renderPaymentMethodsItems = useMemo(() => {
        if (findData?.data?.data && Array.isArray(findData?.data?.data)) {
            return findData?.data?.data.map((payment: PaymentMethodData) => {
                return (
                    <div className="col-12 sm:col-5 md:col-4 lg:col-4" key={payment.idPaymentMethod}>
                        <PaymentMethodItemComponent
                            paymentMethod={payment}
                            onDelete={onConfirmDeletePayment} />
                    </div>
                );
            });
        }
        return null;
    }, [findData]);

    const renderItemsBank = useMemo(() => {
        const hasPermission = (hasPermissionProfile(UserProfileType.SPAU) || hasPermissionProfile(UserProfileType.OSDMK) || hasPermissionProfile(UserProfileType.ADEX));
        if (!hasPermission) return null;
        return (
            <ButtonAdd
            />
        );
    }, []);

    const renderItemsCard = useMemo(() => {
        const hasPermission = (hasPermissionProfile(UserProfileType.SPAU) || hasPermissionProfile(UserProfileType.OSDMK) || hasPermissionProfile(UserProfileType.ADEX) || hasPermissionProfile(UserProfileType.OSDA));
        if (!hasPermission) return null;
        return (
            <div className="grid">
                <div className="col-12 sm:col-5 md:col-4 lg:col-4">
                    <ButtonAdd
                        onClick={() => onPressAction(DataTableActions.create)}
                        items={findData?.data?.data} />
                </div>
                {
                    findData?.loadingsRef?.current?.find ?
                        <div className="col-12 sm:col-5 md:col-4 lg:col-4">
                            <PaymentMethodItemComponent
                                loading={true} />
                        </div>
                        :
                        renderPaymentMethodsItems
                }
            </div>
        );
    }, [findData]);

    const handleSubmit = async (paymentMethod: PaymentMethodResult) => {
        const request: CreateCustomerRequest = {
            card_name: paymentMethod?.card_name,
            name: paymentMethod?.billing_details?.name,
            email: paymentMethod?.billing_details?.email,
            phone: paymentMethod?.billing_details?.phone,
            paymentMethod: paymentMethod.id,
            country: paymentMethod.billing_details.address?.country,
            line1: paymentMethod.billing_details.address?.line1,
            postal_code: paymentMethod.billing_details?.address.postal_code,
            display_brand: paymentMethod.card?.display_brand,
            exp_month: paymentMethod.card?.exp_month,
            exp_year: paymentMethod.card?.exp_year,
            funding: paymentMethod.card?.funding,
            last4: paymentMethod.card?.last4,
            state: paymentMethod.billing_details.address?.state,
         
        }
        createCustomer.onChangeLoading(
            true
        )
        const result = await PaymentController.createCustomer(request);
        consoleLog('handleSubmit', result)
        createCustomer.setData(result)
        createCustomer.onChangeLoading(
            false
        )
        consoleLog('createCustomer', result, request)
        showToast({
            id: toastId,
            title: 'Subscription',
            subtitle: result?.message,
            resultCode: result?.status
        })

        if (result.status === ResponseCodeDB.success) {
            sidebar.onChangeDisplay(false);
            onGetAllPaymentMethods();
        }
    }


    const renderForm = useMemo(() => {
        return (
            <PaymentCardComponent
                handleSubmit={handleSubmit}
                loading={createCustomer?.loadingsRef?.current?.find} />
        );
    }, [createCustomer?.loadingsRef?.current?.find]);

    return {
        renderItemsBank,
        renderItemsCard,
        sidebar,
        renderForm,
        alert
    }
}

interface ButtonAddProps {
    onClick?: () => void;
    items?: PaymentMethodData[]
}

function ButtonAdd({ onClick, items }: Readonly<ButtonAddProps>) {

    return (
        <CardComponent className={`${(items?.length === 0) ? 'h-14rem' : 'h-full'} ${PaymentMethodsStyles.card_container}`} container={{ borderRadius: 5 }} >
            <div className="w-full h-full flex flex-wrap justify-content-center align-items-center">
                <ButtonComponent
                    rounded={false}
                    onPressButton={onClick}
                    icon='pi pi-plus'
                    className={`${PaymentMethodsStyles.button_transparent}`}
                    container={{
                        borderRadius: 5
                    }}
                />
            </div>
        </CardComponent>
    );
}