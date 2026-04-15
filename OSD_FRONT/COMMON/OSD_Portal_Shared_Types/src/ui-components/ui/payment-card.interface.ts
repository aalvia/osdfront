
export interface PaymentCardProps {
    handleSubmit: (paymentMethod: PaymentMethodResult) => Promise<void>;
    loading?: boolean
}

export interface PaymentMethodResult {
    id:              string;
    object?:          string;
    allow_redisplay?: string;
    billing_details: BillingDetails;
    card?:            Card;
    created?:         number;
    customer?:        string;
    livemode?:        boolean;
    radar_options?:   RadarOptions;
    type:            string;
    card_name?:       string;
}

export interface BillingDetails {
    address: Address;
    email:   string;
    name:    string;
    phone:   string;
}

export interface Address {
    city:        string;
    country:     string;
    line1:       string;
    line2:       string;
    postal_code: string;
    state?:       string;
}

export interface Card {
    brand:                string;
    checks:               Checks;
    country:              string;
    display_brand?:       string;
    exp_month:            number;
    exp_year:             number;
    funding:              string;
    generated_from?:       null;
    last4:                string;
    networks?:             Networks;
    regulated_status?:     string;
    three_d_secure_usage?: ThreeDSecureUsage;
    wallet?:               { [k: string]: any; };
}

export interface Checks {
    address_line1_check:       string;
    address_postal_code_check: string;
    cvc_check:                 string;
}

export interface Networks {
    available: string[];
    preferred: string;
}

export interface ThreeDSecureUsage {
    supported: boolean;
}

export interface RadarOptions {
}
