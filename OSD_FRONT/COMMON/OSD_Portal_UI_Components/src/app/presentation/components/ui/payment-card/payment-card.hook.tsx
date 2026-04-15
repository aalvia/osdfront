import React, { useContext, useMemo, useState } from 'react';
import {
    useStripe,
    useElements,
    CardNumberElement,
    CardExpiryElement,
    CardCvcElement,
    AddressElement
} from "@stripe/react-stripe-js";
import { InputText } from 'primereact/inputtext';
import { LabelComponent } from '../label';
import { ButtonComponent } from '../buttons';
import { ButtonTypeEvent, PaymentCardProps, PaymentMethodResult } from 'shared-types';
import { HintComponent } from '../hint';
import { UserContext } from '../../../providers';

export const usePaymentCardHook = ({ handleSubmit, loading }: PaymentCardProps) => {

    const renderForm = useMemo(() => {
        return (
            <CheckoutForm
                handleSubmit={handleSubmit}
                isLoading={loading} />
        );
    }, [handleSubmit, loading]);

    return {
        renderForm
    }
}

interface CheckoutFormProps {
    handleSubmit: (paymentMethod: PaymentMethodResult) => Promise<void>;
    isLoading?: boolean
}

function CheckoutForm({ handleSubmit, isLoading }: Readonly<CheckoutFormProps>) {
    const stripe = useStripe();
    const elements = useElements();
    const { userData } = useContext(UserContext)
    const [email, setEmail] = useState(userData?.userInfo?.email || '');
    const [cardName, setCardName] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState<any>({});

    const validateForm = () => {
        let errors: any = {};


        if (!cardName.trim()) {
            errors.cardName = "CardName is required";
        } else if (cardName.length < 3) {
            errors.cardName = "CardName should be 3 characters or more";
        }

        if (!email.trim()) {
            errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.email = "Invalid email";
        }

        return errors;
    };

    const validateStripeFields = (fields) => {
        let errors: any = {};

        if (!fields?.name?.trim()) {
            errors.fullName = "FullName is required";
        } else if (fields?.name?.length < 3) {
            errors.fullName = "FullName should be 3 characters or more";
        }

        if (!fields?.phone?.trim()) {
            errors.phone = "Phone is required";
        } else if (fields?.phone?.length < 3) {
            errors.phone = "Phone should be 3 characters or more";
        }

        return errors;
    }


    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage("");

        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setLoading(false);
            return;
        }

        if (!stripe || !elements) return;

        const cardNumberElement = elements.getElement(CardNumberElement);
        const addressElement = elements.getElement(AddressElement);
        const addressData = await addressElement.getValue();
        const fields = addressData?.value;
        const phone = fields?.phone;

        const validationStripeErrors = validateStripeFields(fields);
        if (Object.keys(validationStripeErrors).length > 0) {
            setErrors(validationStripeErrors);
            setMessage(validationStripeErrors[Object.keys(validationStripeErrors)[0]]);
            setLoading(false);
            return;
        }

        const { paymentMethod, error } = await stripe.createPaymentMethod({
            type: "card",
            card: cardNumberElement,
            billing_details: { name: fields?.name, email, phone, address: fields?.address }
        });

        if (error) {
            setMessage(error.message);
        } else {
            const paymentMethodAux: PaymentMethodResult = {
                ...paymentMethod,
                card_name: cardName
            }
            handleSubmit(paymentMethodAux);
        }

        setLoading(false);
    };

    return (
        <form onSubmit={onSubmit}>
            <div className="grid">
                <div className="col-12">
                    <LabelComponent label='Card Number' />
                    <CardNumberElement className="p-inputtext p-component" options={{ showIcon: true }} />
                </div>
                <div className="col-12">
                    <LabelComponent label='Card Name' />
                    <InputText
                        type="text"
                        placeholder="Card Name"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        required
                    />
                    {
                        errors.cardName &&
                        <HintComponent
                            hint={errors.cardName}
                            dirty={true}
                            valid={false}
                            required={true}
                        />
                    }
                </div>
                <div className="col-12 md:col-6">
                    <LabelComponent label='Expiry Date' />
                    <CardExpiryElement className="p-inputtext p-component" />
                </div>
                <div className="col-12 md:col-6">
                    <LabelComponent label='CVC' />
                    <CardCvcElement className="p-inputtext p-component" />
                </div>
                <div className="col-12">
                    <h3 className="m-0">Billing Details</h3>
                </div>
                <div className="col-12">
                    <AddressElement
                        options={{
                            mode: 'billing',
                            fields: {
                                phone: "always"
                            },
                            validation: {
                                phone: {
                                    required: "always"
                                }
                            }
                        }} />
                </div>
                <div className="col-12">
                    <LabelComponent label='Email' />
                    <InputText
                        type="text"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled
                    />
                    {
                        errors.email &&
                        <HintComponent
                            hint={errors.email}
                            dirty={true}
                            valid={false}
                            required={true}
                        />
                    }
                </div>

            </div>
            <div className="grid justify-content-center p-3">
                <ButtonComponent className="w-full" type={ButtonTypeEvent.submit} onPressButton={onSubmit} disable={loading || isLoading}>
                    {(loading || isLoading) ? "Processing..." : "Save"}
                </ButtonComponent>
            </div>
            <div className="grid justify-content-center">
                <div className="col-12 flex justify-content-center">
                    {
                        message &&
                        <HintComponent
                            hint={message}
                            dirty={true}
                            valid={false}
                            required={true}
                        />
                    }
                </div>
            </div>
        </form>
    )
}