import React, { useContext, useMemo } from 'react';
import { PortalContext } from '../../providers';
import { MenuItemComponent } from '../ui';
import { ElementIteration, MainMenuPageProps } from 'shared-types';
import { useLocation } from 'react-router-dom';

export const useMainMenuHook = (props: MainMenuPageProps) => {
    const { className } = props;
    const { selectedModuleRef } = useContext(PortalContext);
    const { pathname } = useLocation();
    const item = findChildrenByPath(selectedModuleRef?.current, pathname);

    const renderMenuItems = useMemo(() => {
        if (item) {
            return item.extraData.children.map((menu) => {
                return (
                    <div className="col-12 md:col-3" key={menu.code} style={{ height: 300 }}>
                        <MenuItemComponent {...menu} />
                    </div>
                );
            });
        }
        return [];
    }, [selectedModuleRef.current]);

    return {
        renderMenuItems,
        className,
    };
};

function findChildrenByPath(node: ElementIteration<Record<string, any>>, targetPath: string) {
    if (node?.extraData?.url === targetPath) {
        return node;
    }

    const children = node?.extraData?.children ?? [];
    for (const child of children) {
        const result = findChildrenByPath(child, targetPath);
        if (result !== null) {
            return result;
        }
    }

    return null;
}
