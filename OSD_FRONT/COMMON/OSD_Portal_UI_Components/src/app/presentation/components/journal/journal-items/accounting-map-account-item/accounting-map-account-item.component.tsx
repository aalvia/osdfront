import React from 'react';
import { AccountingMapAccountItemComponentProps } from 'shared-types';
import { useAccountingMapAccountItemHook } from '.';

export const AccountingMapAccountItemComponent = (props: AccountingMapAccountItemComponentProps) => {

    const {
        sourceAccountLabel,
        parentAccountLabel,
        childAccountLabel,
        gchildAccountLabel,
        getAccountLabel
    } = useAccountingMapAccountItemHook(props)

    return ( 
        <div>
            <p><strong>{sourceAccountLabel}: </strong>{getAccountLabel('oName')}</p>
            <p><strong>{parentAccountLabel}: </strong>{getAccountLabel('l0Name')}</p>
            <p><strong>{childAccountLabel}: </strong>{getAccountLabel('l1Name')}</p>
            <p><strong>{gchildAccountLabel}: </strong>{getAccountLabel('l2Name')}</p>
        </div>
    );
}