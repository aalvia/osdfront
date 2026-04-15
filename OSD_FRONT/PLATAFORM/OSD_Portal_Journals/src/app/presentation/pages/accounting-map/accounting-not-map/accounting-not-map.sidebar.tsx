import { Fieldset } from 'primereact/fieldset';
import React, { useMemo } from "react";
import { PaletteColors } from 'shared-types';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { colors } from 'ui_components/resources.util';
import { AccountForm, AccountingNotMapDataTable, AssignAccountForm, AccountNotMapProvider } from ".";
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useIsMobile } from 'ui_components/screen.hook';


export const useAccountingNotMapSidebarHook = () => {
    const alert = useAlertConfirmHook()
    const {
        hasPermissionProfile
    } = useActivePermission()
    const isMobile = useIsMobile();

    const onDisplayAlert = () => {
        const tint = colors.secondary as PaletteColors
        alert.onChangeDisplay(true, {
            message: renderForm,
            color: tint,
            extraData: {
                colorClassName: 'secondary',
                enableClose: true,
                maximizable: true,
                className: 'custom-dialog-maximized',
                headerStyle: {
                    textAlign: 'left'
                },
                renderAction: () => null
            },
            containerStyles: {
                height: '100vh',
                overflow: isMobile ? 'auto' : 'hidden'
            }
        })
    }

    const renderForm = useMemo(() => {
        return (
            <AccountNotMapProvider>
                <div style={{ height: isMobile ? 'auto' : '100%', overflowX: "hidden", padding: 5 }} className='mainContainer'>
                    <Fieldset legend="Create Account" className="w-full">
                        <AccountForm />
                    </Fieldset>
                    <Fieldset legend="Assign Account" className="w-full">
                        <AssignAccountForm />
                    </Fieldset>
                    <AccountingNotMapDataTable />
                </div>
            </AccountNotMapProvider>
        );
    }, [isMobile])

    return {
        alert,
        hasPermissionProfile,
        onDisplayAlert
    }
}