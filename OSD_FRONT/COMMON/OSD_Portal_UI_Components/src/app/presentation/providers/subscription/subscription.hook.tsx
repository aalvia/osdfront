import { consoleLog, PaymentController } from "library-generic";
import { useContext, useEffect, useState } from "react";
import { SubscriptionStatusResponse } from "shared-types";
import { UserContext } from "../user";

const useSubscriptionProvider = () => {
    const [subscription, setSubscription] = useState<SubscriptionStatusResponse>(null);
    const { userData } = useContext(UserContext)

    useEffect(() => {
        onGetSubscriptionStatus();
    }, [userData]);

    const onGetSubscriptionStatus = async () => {
        if (userData) {
            const result: SubscriptionStatusResponse = await PaymentController.getStatusSubscription();
            consoleLog('onGetSubscriptionStatus', result)
            setSubscription(result);
        }
    }



    return {
        subscription,
        onGetSubscriptionStatus
    }
}

export default useSubscriptionProvider