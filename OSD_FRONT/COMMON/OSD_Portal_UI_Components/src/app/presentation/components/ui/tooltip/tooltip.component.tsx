import 'rc-tooltip/assets/bootstrap_white.css';
import './tooltip.scss';

import { Tooltip } from 'primereact/tooltip';
import TooltipV2 from 'rc-tooltip';
import React from 'react';
import { TooltipComponentProps, TooltipPositionV1 } from 'shared-types';

import { useTooltipHook } from './';

export const TooltipComponent = (props: TooltipComponentProps) => {
    const { ref } = useTooltipHook();
    const { version = 'v1', children, content, container = {}, position = TooltipPositionV1.Top } = props;

    if (version === 'v1')
        return (
            <div style={{ ...container }}>
                <Tooltip target={ref} content={content} position={position as any} autoHide={false} />
                <div ref={ref}>{children}</div>
            </div>
        );

    if (version === 'v2')
        return (
            <TooltipV2
                overlay={content}
                placement={position}
                destroyTooltipOnHide
                visible={content ? undefined : false}
                styles={{ body: { opacity: 0.85, ...container } }}
            >
                <div>{children}</div>
            </TooltipV2>
        );
};
