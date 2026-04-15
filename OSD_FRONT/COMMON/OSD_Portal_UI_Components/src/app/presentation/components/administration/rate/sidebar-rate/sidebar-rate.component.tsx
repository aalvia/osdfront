import React from 'react'
import DataTableRatecomponent from '../data-table-rate/data-table.component'
import { FormRateComponent } from '../form-rate/form-rate.component'
import { UseSidebarRateHook } from './sidebar-rate.hook'
import { LoadingComponent } from '../../../ui'

export const SideBarRateComponent = (props: Record<string, any>) => {

    const { callback } = {...props}

    const { clients, ratesList, isDataLoaded } = UseSidebarRateHook()


    return !isDataLoaded ? ( 
        <LoadingComponent
            display={true}
            container={{
                position: "relative",
                height: "auto",
                backgroundColor: "transparent",
            }}
        />
    ) : (
        <div className="overflow-auto px-1 pb-1 h-full">
          <FormRateComponent props={clients} callback={callback} />
          <DataTableRatecomponent props={ratesList} list={clients} />
        </div>
      

    );
    
    
}