import React from 'react';
import { appImages } from '../../../domain';
import { NotFoundPageStyles } from '.';

export const NotFoundPageComponent = () => {
    return (
        <div className={NotFoundPageStyles.container}>
            <div className={NotFoundPageStyles.imageContainer}>
                <img src={appImages.icon} alt="OSDental Logo" />
            </div>
            <div className={NotFoundPageStyles.textContainer}>
                <div className={NotFoundPageStyles.titleContainer}>
                    <span className={NotFoundPageStyles.title}>404 - Page not found.</span>
                </div>
                <div className={NotFoundPageStyles.descriptionContainer}>
                    <span className={NotFoundPageStyles.description}>The page you are looking for does not exist. Return to the main page.</span>
                </div>
            </div>
        </div>
    );
}