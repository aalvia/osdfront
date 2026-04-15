import React from 'react';
import { TabsComponent } from 'ui_components/tabs.component';
import { useSystemSetupHook } from '.';

export const SystemSetupPage = () => {

    const {
        sectionItems,
        currentIndexRef,
        onChangeTab
    } = useSystemSetupHook()

    return (
        <div className='mainContainer' style={{ overflow: 'auto', height: "100%" }}>
            <TabsComponent
                tabs={sectionItems}
                currentIndex={currentIndexRef.current}
                className='shadowContent mainContainer'
                onChangeTab={onChangeTab}
            />
        </div>
    );
}