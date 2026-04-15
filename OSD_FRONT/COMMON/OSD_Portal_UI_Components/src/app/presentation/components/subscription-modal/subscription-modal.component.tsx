import React from 'react'
import { useSubscriptionModalHook } from '.'
import { AdvertisementComponent } from '../advertisement';

export const SubscriptionModalComponent = () => {
    const { alert, isOpenAds } = useSubscriptionModalHook()

    return ( 
        <div>
            {alert.renderAlert}
            {
                isOpenAds &&
                <AdvertisementComponent />
            }
        </div>
    );
}