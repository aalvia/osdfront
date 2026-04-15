import React from 'react'
import { usePaymentCardHook } from '.'
import { loadStripe } from "@stripe/stripe-js"
import { 
    Elements
} from "@stripe/react-stripe-js";
import { PaymentCardProps } from 'shared-types';

//colocar en variable de entorno
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_KEY); 

export const PaymentCardComponent = (props: PaymentCardProps) => {
    const { renderForm } = usePaymentCardHook(props)

    return ( 
        <Elements stripe={stripePromise}>
            {renderForm}
        </Elements>
    );
}