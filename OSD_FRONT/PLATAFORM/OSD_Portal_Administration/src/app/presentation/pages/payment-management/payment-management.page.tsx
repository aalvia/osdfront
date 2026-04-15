import React from 'react'
import { usePaymentManagementHook } from '.'
import { TabsComponent } from 'ui_components/tabs.component';

export const PaymentManagementPage = () => {
    const {
        sectionItems
    } = usePaymentManagementHook()

    return ( 

        <div className='mainContainer' style={{ overflow: 'auto', height: "100%" }}>

            <TabsComponent
                tabs={sectionItems}
                className='shadowContent mainContainer'
            />
        </div>
    );
}