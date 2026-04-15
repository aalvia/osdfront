import React from 'react'
import { OrderHistoryStyles, useOrderHistoryHook } from '.'
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';

export const OrderHistoryPage = () => {
    const {findData } = useOrderHistoryHook()

    return ( 
        <CardComponent className='mainContainer'>
            <div className={`${OrderHistoryStyles.container} `}>
                <DataTableComponent
                    loading={findData?.loadingsRef?.current?.find}
                    //paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    headerRowFields={['orderNo', 'customer', 'unitPrice', 'quantity', 'subTotal', 'iva', 'total']}
                    headerRowLabels={['N. Order', 'Customer', 'Unit Price', 'Quantity', 'Subtotal', 'IVA', 'Total']}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    //renderBodyValue={renderBodyValue}
                    enableActions={false}
                    enableSearch={false}
                    title={'Order History'}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                />
            </div>
        </CardComponent> 
    );
}