import React from 'react';
import { AuthCardStyles, useAuthCardHook } from '.';
import { appImages } from '../../../../domain';

export const AuthCardComponent = (props: any) => {
    const { children } = useAuthCardHook(props)

    return (
        <div className={`grid h-full justify-content-center m-0 fadeIn ph-no-capture ${AuthCardStyles.main_container}`} >
            <div className={`justify-content-center align-items-center ${AuthCardStyles.leftSection}`}>
                <iframe src="https://iframes.osdental.io/osd/us" title="OS Dental" />
            </div>
            <div className={`col-12 block md:hidden ${AuthCardStyles.logo_section}`}>
                <img src={appImages.osdentalLogo} className="h-4rem w-full" alt="OSDental" />
            </div>
            <div className={`col-10 md:col-5 ${AuthCardStyles.auth_card_column} flex flex-column justify-content-center align-items-center md:relative`}>
                <div className={`flex flex-column col-12 md:col-12 lg:col-8 h-full sm:h-auto justify-content-between`}>
                    { children }
                </div>
            </div>
        </div>
    );
}