import React from 'react';
import { AuthCardStyles, useAuthCardHook } from '.';
import { appImages } from '../../../../domain';

export const AuthCardComponent = (props: any) => {

    const {
        children,
        descriptionLogo
    } = useAuthCardHook(props)

    return (
        <div className={`${AuthCardStyles.container} fadeIn`}>
            <div className={AuthCardStyles.card}>
                <div className={AuthCardStyles.image}>
                    <img src={appImages.logo} alt="OSDental Logo" width={150} />
                    <span className={AuthCardStyles.textImg}>{descriptionLogo}</span>
                </div>
                <div className={AuthCardStyles.form}>
                    { children }
                </div>
            </div>
        </div>
    );
}