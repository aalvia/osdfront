import React from 'react';
import { Menu } from 'react-pro-sidebar';
import { useSidebarMenuHook } from '.';

export const SidebarMenuComponent = (props: any) => {

    const {
        menuItemStyles,
        renderMenuItems,
    } = useSidebarMenuHook(props)

    return (
        <Menu
            menuItemStyles={menuItemStyles}
        >
            {renderMenuItems()}
        </Menu>
    );
}