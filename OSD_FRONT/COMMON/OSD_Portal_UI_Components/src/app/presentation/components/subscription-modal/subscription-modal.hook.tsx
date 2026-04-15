import { readSessionStorage, useNavigation, writeSessionStorage } from "library-generic";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { AlertAction, NavigationPage, SessionStorageKey, SubscriptionStatusResponse, SubscriptionStatusType, UserProfileType } from "shared-types";
import { useActivePermission, useAlertConfirmHook } from "../../hooks";
import { SubscriptionContext, UserContext } from "../../providers";

export const useSubscriptionModalHook = () => {
    const { subscription } = useContext(SubscriptionContext);
    const { onCloseSession } = useContext(UserContext)
    const { navigateTo } = useNavigation();
    const { hasPermissionProfile } = useActivePermission();
    const [isOpenAds, setIsOpenAds] = useState(false);

    const onCloseAlert = (action: AlertAction) => {
        if (action === AlertAction.confirm) {
            hideModal()
        }
    }
    const alert = useAlertConfirmHook({ onClose: onCloseAlert });

    useEffect(() => {
        if (subscription && (subscription?.data?.status === SubscriptionStatusType.WARN || subscription?.data?.status === SubscriptionStatusType.EXPD)) {
            if (readSessionStorage(SessionStorageKey.subscriptionModalShowed) !== 'S' || subscription?.data?.status === SubscriptionStatusType.EXPD) {
                alert.onChangeDisplay(true, {
                    message: renderAdvertisement(subscription),
                    extraData: {
                        colorClassName: 'secondary',
                        className: `col-12 sm:col-10 p-0 h-15rem`,
                        contentClassName: 'flex flex-column justify-content-center',
                        enableClose: false,
                        enableCancel: false,
                        enableConfirm: true
                    },
                    textConfirm: getButtonMessage()
                });
                if (subscription?.data?.status === SubscriptionStatusType.WARN) {
                    writeSessionStorage(SessionStorageKey.subscriptionModalShowed, 'S');
                }
            }
        } else if (subscription) {
            setIsOpenAds(true);
        }
    }, [subscription]);

    const getButtonMessage = () => {
        let message = '';
        if (subscription?.data?.status === SubscriptionStatusType.WARN) {
            message = 'Accept'
        } else if (subscription?.data?.status === SubscriptionStatusType.EXPD && hasPermissionProfile(UserProfileType.ADEX)) {
            message = 'Pay Now'
        } else {
            message = 'Logout'
        }
        return message
    }

    const hideModal = () => {
        if (hasPermissionProfile(UserProfileType.ADEX) && subscription?.data?.status === SubscriptionStatusType.EXPD) {
            navigateTo(NavigationPage.paymentManagement);
            setIsOpenAds(true);
        } else if (subscription?.data?.status === SubscriptionStatusType.EXPD) {
            onCloseSession?.();
        }
    }

    const renderAdvertisement = useCallback((subscription: SubscriptionStatusResponse) => {
        return (
            <div className="grid col-12 m-0 justify-content-center align-items-center">
                <div className="flex flex-column align-items-center justify-content-center">
                    <span style={{ textAlign: "center" }}>{subscription?.data?.message}</span>
                </div>
            </div>
        );
    }, [subscription]);

    return {
        alert,
        isOpenAds
    }
}