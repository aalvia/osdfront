import React from 'react'
import { useSidebarMenuItemHook } from '.';
import { MenuItem } from 'react-pro-sidebar';
import { NavLink } from 'react-router-dom';
import { SidebarMenuComponent } from '../sidebar-menu';

export const SidebarMenuItemComponent = (props) => {

    const {
        item
    } = useSidebarMenuItemHook(props)

    if (item?.extraData?.children?.length > 0) {
        return <SidebarMenuComponent item={item} />
    }

    return (
        <NavLink to="/management/account/profile" className="menu-item">
            <MenuItem>
                Perfil
            </MenuItem>
        </NavLink>
    );
}