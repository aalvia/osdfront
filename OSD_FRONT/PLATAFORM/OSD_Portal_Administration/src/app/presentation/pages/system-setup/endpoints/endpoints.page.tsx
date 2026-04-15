import React from 'react'
import { EndpointsStyles, useEndpointsHook } from '.'
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';

export const EndpointsPage = () => {
    const {
        title,
        sidebar, 
        renderForm, 
        renderEndContent,
        findData,
        alertFactor,
        onPressAction,
        renderBodyValue,
        onPaginateGetEndpoints,
        validateRenderAction
    } = useEndpointsHook()

    return (
        <>
            <CardComponent className='mainContainer'>
                <div className={`w-full flex flex-wrap justify-content-end p-3 ${EndpointsStyles.card_content}`}>
                    {renderEndContent}
                </div>
                <div className={`${EndpointsStyles.container} `}>
                    <DataTableComponent
                        loading={findData?.loadingsRef?.current?.find}
                        paginate={findData?.loadingsRef?.current?.page}
                        data={findData?.getDataList?.()}
                        headerRowFields={['idClinicServer', 'name', 'payors', 'procedureCode', 'provider', 'status', 'activeApi']}
                        headerRowLabels={['ClinicServerId', 'Name', 'Payors', 'Procedures Code', 'Providers', 'Status', 'APIs']}
                        onPressAction={onPressAction}
                        classNameContainer='mainContainer'
                        className='unstyle-data-table'
                        renderBodyValue={renderBodyValue}
                        onPaginate={onPaginateGetEndpoints}
                        validateRenderAction={validateRenderAction}
                        enableActions
                        title={title}
                        container={{
                            padding: 0,
                            flex: 1
                        }}
                    />
                </div>
            </CardComponent>
            {
                sidebar.renderSidebarConfirm(
                    renderForm
                )
            }
            {alertFactor.renderAlert}
        </> 
    );
}