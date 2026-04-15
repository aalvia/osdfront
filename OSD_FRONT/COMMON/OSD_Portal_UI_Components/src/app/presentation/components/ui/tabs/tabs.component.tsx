import { TabView } from 'primereact/tabview';
import React from 'react';
import { TabsComponentProps } from 'shared-types';
import { useTabsHook } from '.';

export const TabsComponent = (props: TabsComponentProps) => {

    const {
        displayTabs,
        scrollable,
        activeIndexRef,
        container,
        onChange,
        renderTabs,
        className
    } = useTabsHook(props)

    return (
        <TabView
            className={`${className} ${!displayTabs ? 'mainContainer custom-tab-nav-container' : 'mainContainer'}`}
            activeIndex={activeIndexRef.current}
            onTabChange={onChange}
            scrollable={scrollable}
            renderActiveOnly
            style={{ ...container }}
        >
            {renderTabs}
        </TabView>
    );
}