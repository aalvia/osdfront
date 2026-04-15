import React from 'react'
import { DashboardCardItemComponentProps } from 'shared-types';
import { DashboardCardItemStyles, useDashboardCardItemHook } from '.';
import { TextEllipsisComponent } from '../../../ui';

export const DashboardCardItemComponent = (props: DashboardCardItemComponentProps) => {

    const {item} = useDashboardCardItemHook(props)

    return ( 
        <div className={`shadowContent ${DashboardCardItemStyles.container}`}>
            <TextEllipsisComponent
                numberLines={Infinity}
                text={item.name}
                container={{ textAlign: 'center' }}
                textStyle={{fontWeight: 'bold', fontSize: 16}}
            />
            <div className={DashboardCardItemStyles.content}>
                <div className={DashboardCardItemStyles.subContent}>
                    <span>Active: <span className={DashboardCardItemStyles.activeValue}>{ item.extraData.active }</span></span>
                    <span>Inactive: <span  className={DashboardCardItemStyles.inactiveValue}>{ item.extraData.inactive }</span></span>
                </div>
                <div className={DashboardCardItemStyles.total}>
                    <span className={DashboardCardItemStyles.totalText}>{ item.extraData.active + item.extraData.inactive }</span>
                </div>
            </div>
        </div>
    );
}