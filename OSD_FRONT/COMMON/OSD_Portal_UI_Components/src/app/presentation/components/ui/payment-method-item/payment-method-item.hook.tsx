import { Skeleton } from "primereact/skeleton";
import React, { useMemo } from "react"
import { PaymentMethodItemProps } from "shared-types"
import { ButtonComponent } from "../buttons";
import { PaymentMethodItemStyles } from ".";
import { StatusComponent } from "../status";


export const usePaymentMethodItemHook = ({ paymentMethod, loading, onDelete } : PaymentMethodItemProps) => {

    const renderItem = useMemo(() => {
        if (loading) return null;
        return (
            <div className={`col-12 pl-4 pr-4 relative ${PaymentMethodItemStyles.container}`}>
                <h2>{paymentMethod?.nameCard}</h2>
                <h3>{`**** **** **** ${paymentMethod.last4Card}`}</h3>
                
                <div className="col-12 flex flex-wrap justify-content-between">
                    <div className="flex flex-column">
                        <span className="font-bold">{paymentMethod.displayBrand}</span>
                        <StatusComponent value={paymentMethod.status}  className={PaymentMethodItemStyles.status_container} />
                    </div>
                    <div className="flex flex-column">
                        <p>Mont/Year</p>
                        <span>{`${paymentMethod.expMonth}/${paymentMethod.expYear}`}</span>
                    </div>
                </div>
                {
                    (paymentMethod?.status?.trim?.()?.toLowerCase?.() !== 'deleted') &&
                    <div>
                        <ButtonComponent
                            rounded={false}
                            outlined={false}
                            isText
                            icon="pi pi-trash"
                            className={`btn-warning btn-icon ${PaymentMethodItemStyles.delete_btn}`}
                            container={{
                                margin: 5,
                                borderRadius: 4,
                                padding: 0
                            }}
                            onPressButton={() => onDelete(paymentMethod)}
                        />
                    </div>  
                }  
            </div>    
        );
    }, [paymentMethod]);

    const renderItemLoading = useMemo(() => {
        return (
            <div className="col-12 p-4">
                <Skeleton height="2rem" className="mb-2"></Skeleton>
                <Skeleton className="mb-2"></Skeleton>
                
                <div className="col-12 flex flex-wrap justify-content-between">
                    <div>
                        <Skeleton width="5rem" className="mb-2"></Skeleton>
                    </div>
                    <div className="flex flex-column">
                        <Skeleton width="5rem" className="mb-2"></Skeleton>
                    </div>
                </div>    
            </div>    
        );
    }, [paymentMethod]);

    return {
        renderItem,
        renderItemLoading
    }
}