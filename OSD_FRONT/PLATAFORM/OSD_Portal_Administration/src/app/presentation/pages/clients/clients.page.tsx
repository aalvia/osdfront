
import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { colors } from 'ui_components/resources.util';
import { useClientsHook } from '.';

export const ClientsPage = () => {

    const {
        title,
        alert,
        sidebar,
        sidebarPaymentClient,
        alertPaymentClient,
        renderPaymentForm,
        findData,
        onPressAction,
        onPaginateGetAllGoals,
        onGetAllClients,
        onCancelGetAllClients,
        renderStartContent,
        renderEndContent,
        renderFilters,
        renderForm,
        renderBodyValue,
        validateRenderAction
    } = useClientsHook()

    return (
        <div className='mainContainer'>
            <Toolbar
                start={renderStartContent}
                end={renderEndContent}
                style={{
                    backgroundColor: colors.transparent,
                    paddingLeft: 0,
                    paddingRight: 0
                }}
            />
            <CardComponent className='mainContainer'>
                <DataTableComponent
                    loading={findData?.loadingsRef?.current?.find}
                    paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    onPaginate={onPaginateGetAllGoals}
                    headerRowFields={['logo', 'idTax', 'name', 'email', 'phone', 'status']}
                    headerRowLabels={['Image', 'EIN', 'Name', 'Email', 'Phone', 'Status']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    renderBodyValue={renderBodyValue}
                    validateRenderAction={validateRenderAction}
                    renderHeader={renderFilters}
                    enableSearch={false}
                    enableActions
                    title={title}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    onCancelRequest={onCancelGetAllClients}
                    onRetryRequest={onGetAllClients}
                    emptyReason={findData?.emptyMessage}
                    excludeSortFields={['logo', 'status']}
                    sortData={findData?.sortRef?.current}
                    onSortDataTable={findData?.onSortDataTable}
                />
            </CardComponent>
            {
                sidebar.renderSidebarConfirm(
                    renderForm
                )
            }
            {
                sidebarPaymentClient.renderSidebarConfirm(
                    renderPaymentForm,
                    'custom-advance-sidebar'
                )
            }
            {alert.renderAlert}
            {alertPaymentClient.renderAlert}
        </div>
    );
}