import { PaymentMethodData } from "../../library-generic";

export interface PaymentMethodItemProps {
    onDelete?: (paymentMethod: PaymentMethodData) => void,
    paymentMethod?: PaymentMethodData,
    loading?: boolean
}