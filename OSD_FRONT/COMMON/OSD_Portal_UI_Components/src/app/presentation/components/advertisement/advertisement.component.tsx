import React from 'react'
import { useAdvertisementHook } from '.'

export const AdvertisementComponent = () => {
    const { alert } = useAdvertisementHook();

    return ( 
        <div>
            {alert.renderAlert}
        </div>
    );
}