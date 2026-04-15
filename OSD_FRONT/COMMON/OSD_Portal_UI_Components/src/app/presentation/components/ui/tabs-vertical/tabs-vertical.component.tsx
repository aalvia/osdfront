import React from 'react'
import { useTabsVerticalHook } from '.'
import { TabsVerticalComponentProps } from 'shared-types';

export const TabsVerticalComponent = (props: TabsVerticalComponentProps) => {
    const { renderTabView } = useTabsVerticalHook(props)

    return (
        <>
            {renderTabView}
        </>
    );
}