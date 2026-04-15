import React, { useMemo } from "react"
import { AccessType, ElementIteration, NavigationPage, PermissionType } from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { OrderHistoryPage, PaymentMethodsPage, SubscriptionsClientPage } from "."

export const usePaymentManagementHook = () => {
    const {
        hasAccessPermission
    } = useActivePermission()

    const sectionItems: ElementIteration[] = useMemo(() => [
            {
                code: 'SUBSCRIPTIONS',
                name: 'Subscriptions',
                extraData: {
                    component: <SubscriptionsClientPage />
                },
                active: hasAccessPermission(PermissionType.resource, NavigationPage.paymentManagement, AccessType.consult)
            },
            {
                code: 'ORDER_HISTORY',
                name: 'Order History',
                extraData: {
                    component: <OrderHistoryPage />
                },
                active: false
            },
            {
                code: 'PAYMENT_METHODS',
                name: 'Payment Methods',
                extraData: {
                    component: <PaymentMethodsPage />
                },
                active: false
            }
        ].filter(item => item?.active), [])

    return {
        sectionItems
    }
}