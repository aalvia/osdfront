import React from 'react';
import { LandingStyles, useLandingHook } from '.';

export const LandingPage = () => {

    const {
        renderLogo,
        renderVideo,
        renderButtons,
        renderFooter
    } = useLandingHook()

    return (
        <div className={LandingStyles.container}>
            { renderLogo }
            { renderButtons }
            { renderFooter }
            { renderVideo }
        </div>
    );
}