import { MenuItem } from 'primereact/menuitem';
import { useMemo, useRef, useState } from 'react';
import { ActionsComponentProps, ElementIteration } from 'shared-types';

export const useActionsHook = (props: ActionsComponentProps) => {
    const { actions, onChangeOpen } = { ...props };

    const menuActionsRef = useRef(null);
    const [open, setOpen] = useState(false);
    const openRef = useRef(false);
    openRef.current = open;

    const processMenuItems = (actions: ElementIteration[]): MenuItem[] => {
        if (!actions || actions.length === 0) return [];

        const auxActions = actions.map((action) => {
            const menuItem: MenuItem = {
                id: action.code,
                label: action.name,
                icon: action?.extraData?.icon,
                disabled: action?.extraData?.disabled || false,
                command: ({ item }) => action?.extraData?.action?.(item.id),
            };
            if (Array.isArray(action?.extraData?.data) && action.extraData.data.length > 0) {
                menuItem.items = processMenuItems(action.extraData.data);
            }

            return menuItem;
        });
        return auxActions;
    };

    const menus: MenuItem[] = useMemo(() => {
        let auxMenus = [];
        if (actions?.length > 0) {
            auxMenus = processMenuItems(actions);
        }
        return auxMenus;
    }, [actions]);

    return {
        menus,
        menuActionsRef,
        onChangeOpen,
        openRef,
        setOpen,
    };
};
