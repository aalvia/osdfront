import React from 'react'
import { PaymentMethodsStyles, usePaymentMethodsHook } from '.'
import { CardComponent } from 'ui_components/card.component';
import { Fieldset } from 'primereact/fieldset';

export const PaymentMethodsPage = () => {
    const {
        renderItemsCard,
        sidebar,
        alert,
        renderForm
    } = usePaymentMethodsHook()

    return ( 
        <>
            <CardComponent className='mainContainer'>
                <div className={`${PaymentMethodsStyles.container} `}>
                    <Fieldset legend="Card" className="w-full">
                        {renderItemsCard}
                    </Fieldset>
                    {/* <Fieldset legend="Banking" className="w-full">
                        <div className="grid">
                            <div className="col-12 sm:col-5 md:col-4 lg:col-3">
                                {renderItemsBank}
                            </div>
                        </div>
                    </Fieldset> */}
                </div>
            </CardComponent>
            {
                sidebar.renderSidebarConfirm(
                    renderForm
                )
            }
            {alert.renderAlert}
        </>
    );
}