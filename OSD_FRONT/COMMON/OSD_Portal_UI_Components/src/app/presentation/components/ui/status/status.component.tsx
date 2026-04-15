import React from 'react';
import { StatusComponentProps } from 'shared-types';
import { StatusStyles, useStatusHook } from '.';

export const StatusComponent = (props: StatusComponentProps) => {

    const {
        statusClass,
        value,
        className,
        /**color */
    } = useStatusHook(props)

    return (
        <span className={`${className} ${StatusStyles.status} ${StatusStyles[statusClass]}`}>
            {value}
        </span>
    );

    /**return (
        <div style={{
            display: 'flex'
        }}>
            <div style={{
                backgroundColor: `${color}30`,
                
            }}>
                <IconComponent
                    family={IconFamily.github}
                    name='GoDotFill'
                    size={10}
                    color={color}
                    container={{
                        padding: 0,
                        paddingRight: 2
                    }}
                />
                <span style={{
                    color,
                    fontSize: '0.7rem'
                }}>{value}</span>
            </div>
        </div>
    )*/
}