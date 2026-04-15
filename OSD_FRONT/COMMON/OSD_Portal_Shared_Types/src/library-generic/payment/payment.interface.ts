import {
    PaymentLocationControllerInterface,
    PaymentLocationInterface,
    PaymentRateControllerInterface,
    PaymentRateInterface,
    PaymentSettingControllerInterface,
    PaymentSettingInterface,
    PaymentStripeControllerInterface,
    PaymentStripeInterface
} from '.';


export interface PaymentControllerInterface extends
    PaymentStripeControllerInterface,
    PaymentSettingControllerInterface,
    PaymentRateControllerInterface,
    PaymentLocationControllerInterface
{}

export interface PaymentInterface extends
    PaymentStripeInterface,
    PaymentSettingInterface,
    PaymentRateInterface,
    PaymentLocationInterface
{}