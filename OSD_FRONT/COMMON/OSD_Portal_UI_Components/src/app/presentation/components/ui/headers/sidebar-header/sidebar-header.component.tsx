import React from 'react';
import { SidebarHeaderComponentProps } from 'shared-types';
import { SidebarHeaderStyles, useSidebarHeaderHook } from '.';
import { colors } from '../../../../../domain';
import { ButtonComponent } from '../../buttons';

export const SidebarHeaderComponent = (props: SidebarHeaderComponentProps) => {

    const {
        collapse,
        breaking,
        onPress,
        renderIcon
    } = useSidebarHeaderHook(props)

    return (
        <div className={SidebarHeaderStyles.container}>
            { renderIcon }
            {
                breaking ? (
                    <ButtonComponent
                        icon={!collapse ? 'pi pi-angle-left' : 'pi pi-angle-right'}
                        rounded={false}
                        container={{
                            color: colors.white,
                            backgroundColor: colors.transparent,
                            padding: 8,
                            paddingLeft: 12,
                            paddingRight: 12,
                            marginLeft: 5,
                            marginRight: 'auto'
                        }}
                        onPressButton={onPress}
                    />
                ) : null
            }
        </div>
    );
}