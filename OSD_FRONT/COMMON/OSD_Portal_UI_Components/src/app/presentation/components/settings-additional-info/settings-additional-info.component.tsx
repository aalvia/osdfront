import React from 'react'
import { useSettingsAdditionalInfoHook } from '.'
import { Fieldset } from 'primereact/fieldset';

export const SettingsAdditionalInfoComponent = () => {
    const {
        renderPersonalInfo,
        renderCompanyInfo
    } = useSettingsAdditionalInfoHook()

    return (
        <>
            <Fieldset legend="Personal Info">
                {renderPersonalInfo}
            </Fieldset>
            <Fieldset legend="Company Info">
                {renderCompanyInfo}
            </Fieldset>
        </> 
    );
}