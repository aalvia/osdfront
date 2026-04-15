import { SubscriptionStatusResponse } from "../library-generic";


export interface SubscriptionContextProps {
    subscription: SubscriptionStatusResponse,
    onGetSubscriptionStatus: () => void
}