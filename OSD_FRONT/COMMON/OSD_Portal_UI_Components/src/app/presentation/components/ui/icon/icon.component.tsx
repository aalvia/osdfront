import React, { Suspense } from 'react';
import { IconComponentProps } from 'shared-types';
import { IconStyles, useIconHook } from '.';

export const IconComponent = (props: IconComponentProps) => {
    const { Icon, size, color, container } = useIconHook(props);

    return (
        <Suspense fallback={<span>.</span>}>
            {Icon && (
                <div className={IconStyles.container} style={container}>
                    <Icon size={size} color={color} />
                </div>
            )}
        </Suspense>
    );
};
