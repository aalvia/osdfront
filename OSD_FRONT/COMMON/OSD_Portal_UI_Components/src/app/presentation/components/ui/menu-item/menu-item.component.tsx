import React, { useContext, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { ElementIteration, SubscriptionStatusType } from 'shared-types';
import { MenuItemStyles } from '.';
import { CardComponent } from '../card';
import { ImageComponent } from '../image';
import { SubscriptionContext } from '../../../providers';

export const MenuItemComponent = ({ name, extraData }: ElementIteration) => {
    const { subscription } = useContext(SubscriptionContext);
    const size = 64
    const url = useMemo(() => {
        let newUrl = extraData?.url;
        if (subscription?.data?.status === SubscriptionStatusType.EXPD && name.toLowerCase() !== 'payments') {
            newUrl = '#';
        }
        return newUrl;
    }, [subscription]);

    return ( 
        <CardComponent className='w-full h-full flex justify-content-center align-items-center bg-white'>
            <NavLink className={`w-full h-full flex flex-wrap justify-content-center align-items-center ${MenuItemStyles.menu_item}`} to={url}>
                <div className="grid flex flex-wrap justify-content-center">
                    <div className="col-12 flex justify-content-center">
                        <ImageComponent
                            width={`${size}`}
                            height={`${size}`}
                            source={extraData?.iconImage}
                            style={{
                                objectFit: 'contain'
                            }}
                            container={{
                                height: size,
                                width: size
                            }}
                        />
                    </div>
                    <div className="col-12 flex justify-content-center">
                        <span>{name}</span>
                    </div>
                </div>
            </NavLink>
        </CardComponent>
    );
}