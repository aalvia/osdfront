import React from 'react';
import { IconFamily, UserProfileType } from 'shared-types';
import { ButtonComponent } from 'ui_components/button.component';
import { IconComponent } from 'ui_components/icon.component';
import { useAccountingNotMapSidebarHook } from '.';

export const AccountingNotMapComponent = () => {

    const {
        alert,
        hasPermissionProfile,
        onDisplayAlert    
    } = useAccountingNotMapSidebarHook()

    if (hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) {
        return (
            <div>
                <ButtonComponent
                    rounded={false}
                    onPressButton={onDisplayAlert}
                    icon={<IconComponent family={IconFamily.ion5} name='IoSettingsOutline' size={25} />}
                    className='btn-secondary btn-icon'
                    isText
                    container={{
                        borderRadius: 100,
                        marginRight: '0.5rem',
                        padding: 0
                    }}
                />
                { alert.renderAlert }
            </div>
        );
    }
    return null;
}
