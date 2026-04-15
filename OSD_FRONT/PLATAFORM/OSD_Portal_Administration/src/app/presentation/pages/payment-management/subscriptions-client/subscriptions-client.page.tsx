import React from 'react'
import { SubscriptionsClientStyles, useSubscriptionsClientHook } from '.'
import { CardComponent } from 'ui_components/card.component';
import { colors } from 'ui_components/resources.util';
import { useCardSettingsHook } from './card-setting.hook';

export const SubscriptionsClientPage = () => {


    const {
        sidebar,
        cardSidebar,
        renderSidebarContent,
        renderPaymentCardForm,
        pendingValues,
        alert_,
        openSidebar,
        onGetPendingValues
    } = useCardSettingsHook();

    const {
        renderSubAmount,
        renderTable,
        alert
    } = useSubscriptionsClientHook({ pendingValues, openSettingsSidebar: openSidebar, onGetPendingValues })

    return (

        <>
            <CardComponent className='mainContainer' container={{
                borderTopLeftRadius: 0
            }}>
                <div className={`${SubscriptionsClientStyles.container} grid justify-content-center`}>
                    <div className="col-12 md:col-10 flex flex-column gap-5">
                        <CardComponent className={`flex flex-wrap relative`} container={{ padding: "20px", color: colors.secondary }}>
                            {renderSubAmount}
                        </CardComponent>
                        {renderTable}
                    </div>
                </div>
                {alert.renderAlert}
                {alert_.renderAlert}    
            </CardComponent>

            {
                sidebar.renderSidebarConfirm(renderSidebarContent)
            }
            {
                cardSidebar.renderSidebarConfirm(renderPaymentCardForm, 'card-sidebar')
            }

        </>
    );
}