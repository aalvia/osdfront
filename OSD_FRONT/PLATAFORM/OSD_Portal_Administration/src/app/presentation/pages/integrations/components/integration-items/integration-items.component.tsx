import React from 'react'
import { useIntegrationItemsHook } from '.'

export const IntegrationItemsComponent = (props) => {
    const { 
        renderItems, 
        renderFilter
    } = useIntegrationItemsHook(props)

    return ( 
        <div className="grid m-0 p-3">
            <div className="col-12 flex">
                {renderFilter}
            </div>
            {renderItems}
        </div>
    );
}