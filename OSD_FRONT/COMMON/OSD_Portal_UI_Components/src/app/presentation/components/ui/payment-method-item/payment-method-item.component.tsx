import React from 'react'
import { usePaymentMethodItemHook } from '.'
import { CardComponent } from '../card';
import { PaymentMethodItemProps } from 'shared-types';

export const PaymentMethodItemComponent = (props: PaymentMethodItemProps) => {
    const { renderItem, renderItemLoading } = usePaymentMethodItemHook(props);

    return ( 
        <CardComponent container={{ borderRadius: 5 }}>
            {
                props.loading ?
                renderItemLoading
                :
                renderItem
            }
        </CardComponent>
    );
}