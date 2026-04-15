import { TieredMenu } from 'primereact/tieredmenu';
import React from 'react';
import { ActionsComponentProps, IconFamily } from 'shared-types';
import { useActionsHook } from '.';
import { IconComponent } from '..';
import { colors } from '../../../../domain';

export const ActionsComponent = (props: ActionsComponentProps) => {
    const { menus, menuActionsRef } = useActionsHook(props);

    const onClick = (e) => {
        e.preventDefault();
        menuActionsRef.current.toggle(e);
    };

    return (
        <div
            style={{
                alignSelf: 'center',
            }}
        >
            <TieredMenu
                model={menus}
                popup
                ref={menuActionsRef}
                id="popup_menu_left"
                className="btn-icon-menu"
                appendTo={() => document.body}
            />
            <span onClick={onClick}>
                <IconComponent
                    family={IconFamily.ion5}
                    name="IoEllipsisVerticalSharp"
                    container={{
                        paddingTop: 0,
                        paddingBottom: 0,
                    }}
                    color={colors.darkLight}
                />
            </span>
        </div>
    );
};
