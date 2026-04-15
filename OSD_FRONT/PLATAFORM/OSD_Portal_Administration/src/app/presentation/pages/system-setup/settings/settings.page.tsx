import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { SettingsAdditionalInfoComponent } from 'ui_components/settings-additional-info';
import { SettingsStyles, useSettingsHook } from '.';

export const SettingsPage = () => {

    const {
        sidebar,
        alert,
        alertAccount,
        renderAdsForm,
        renderAuthForm,
        renderMaintenancForm,
        renderPowerBiForm,
        renderDeleteAccountSection,
        renderSecuritySection,
        renderMarketingForm
    } = useSettingsHook()

    return (
        <>
            <CardComponent container={{
                borderTopLeftRadius: 0
            }}>
                <div className={`${SettingsStyles.container} `}>
                    <div className="w-full">
                        {renderDeleteAccountSection}
                        <SettingsAdditionalInfoComponent />
                    </div>
                    {renderPowerBiForm}
                    {renderMarketingForm}
                    {renderAuthForm}
                    {renderMaintenancForm}
                    {renderSecuritySection}
                </div>
            </CardComponent>
            {
                sidebar.renderSidebarConfirm(
                    renderAdsForm
                )
            }
            { alert.renderAlert }
            { alertAccount.renderAlert }
        </>
    );
}