import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { usePayorManagementHook } from '.';
import { UserProfileType } from 'shared-types';


export const PayorManagementPage = () => {

    const {
        alert,
        alertForm,
        title,
        findData,
        renderFilters,
        validateRenderAction,
        onPaginateGetAllPayors,
        onCancelGetAllPayors,
        onGetAllPayors,
        onPressAction,
        renderForm,
        sidebar,
        hasPermissionProfile
    } = usePayorManagementHook()

    return (
        <div className='mainContainer'>
            <CardComponent className='mainContainer'>
                <DataTableComponent
                    loading={findData?.loadingsRef?.current?.find}
                    paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    onPaginate={onPaginateGetAllPayors}
                    headerRowFields={['externalEnterpriseName', 'nameServerEndpoint', 'payorName', 'osdPayor']}
                    headerRowLabels={['Client', 'Server Name', 'Payor Name', 'OSD Payor']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    enableSearch={false}
                    renderHeader={renderFilters}
                    validateRenderAction={validateRenderAction}
                    filterFields={["externalEnterpriseName", "nameServerEndpoint", "payorName", "osdPayor"]}
                    title={title}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['externalEnterpriseName']}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Client']}
                    onCancelRequest={onCancelGetAllPayors}
                    onRetryRequest={onGetAllPayors}
                    emptyReason={findData?.emptyMessage}
                    sortData={findData?.sortRef?.current}
                    onSortDataTable={findData?.onSortDataTable}
                />
            </CardComponent>
            {
                sidebar.renderSidebarConfirm(
                    renderForm
                )
            }
            {alert.renderAlert}
            {alertForm.renderAlert}
        </div>
    );
}