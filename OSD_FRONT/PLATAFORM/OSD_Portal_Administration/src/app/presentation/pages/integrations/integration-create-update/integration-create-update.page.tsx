import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { IntegrationCreateUpdateStyles, useIntegrationCreateUpdateHook } from '.';

export const IntegrationCreateUpdatePage = () => {
    const {
        renderForm,
        renderStartContent,
        renderEndContent,
        alert
    } = useIntegrationCreateUpdateHook()

    return ( 
        <div className='mainContainer'>
            <div className="grid m-0 justify-content-between align-items-center">
                <div className="col-12 md:col-5 pl-0">
                    {renderStartContent}
                </div>
                <div className="col-12 md:col-7 pr-0">
                    {renderEndContent}
                </div>
            </div>
            <CardComponent className='mainContainer'>
                <div className={`${IntegrationCreateUpdateStyles.container} `}>
                    <div className='col-12 p-0'>
                        {renderForm}
                    </div>                    
                </div>
            </CardComponent>
            {alert.renderAlert}
        </div>
    );
}