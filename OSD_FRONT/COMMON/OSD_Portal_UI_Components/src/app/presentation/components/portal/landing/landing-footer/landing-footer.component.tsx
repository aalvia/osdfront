import React from 'react';
import { LandingFooterStyles, useLandingFooter } from '.';
import { colors } from '../../../../../domain';
import { FooterProps } from 'shared-types';

export const LandingFooterComponent = ({ className }: FooterProps) => {

    const {
        renderButtons
    } = useLandingFooter()

    return (
        <div className={`${LandingFooterStyles.container} ${className}`}>
            <div className={`${LandingFooterStyles.copyrightContainer}`}>
                <span style={{
                    color: colors.zambezi,
                    fontWeight: 300
                }}>Copyright © 2024. OSDental.</span>
            </div>
            { renderButtons }
        </div>
    );
}