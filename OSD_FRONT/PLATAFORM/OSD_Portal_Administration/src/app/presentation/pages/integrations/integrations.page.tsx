import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { LoadingComponent } from 'ui_components/loading.component';
import { TabsComponent } from 'ui_components/tabs.component';
import { IntegrationsStyles, useIntegrationsHook } from '.';

export const IntegrationsPage = () => {
    const { 
        currentIndex, 
        sectionItems,
        integrations 
    } = useIntegrationsHook();

    return (
        <CardComponent className='h-full'>
            <div className={`${IntegrationsStyles.container} `}>
                {
                    integrations.loadingsRef.current.find ?
                    <LoadingComponent 
                        display={integrations.loadingsRef.current.find} />
                    :
                    <TabsComponent
                        tabs={sectionItems}
                        currentIndex={currentIndex}
                />
                }
            </div>
        </CardComponent>
    );
}