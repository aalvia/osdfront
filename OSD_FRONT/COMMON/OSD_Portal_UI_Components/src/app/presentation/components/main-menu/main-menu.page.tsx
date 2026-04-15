import React from 'react';
import { useMainMenuHook } from '.';
import { MainMenuPageProps } from 'shared-types';

export const MainMenuPage = (props: MainMenuPageProps) => {
    const { renderMenuItems, className } = useMainMenuHook(props);

    return (
        <div
            className={`${className} grid align-items-center h-full ${
                renderMenuItems.length < 4 ? 'justify-content-center' : ''
            }`}
        >
            {renderMenuItems}
        </div>
    );
};
