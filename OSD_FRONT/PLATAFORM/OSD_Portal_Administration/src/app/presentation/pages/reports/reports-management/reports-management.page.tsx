
import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { UserProfileType } from 'shared-types';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { colors } from 'ui_components/resources.util';
import { useReportsManagementHook } from '.';

export const ReportsManagementPage = () => {

    const {
        title,
        alert,
        findData,
        renderStartContent,
        renderEndContent,
        renderFilters,
        onGetAllReports,
        onCancelGetAllReports,
        onPaginateGetAllReports,
        hasPermissionProfile,
        onPressAction,
        validateRenderAction,
        renderBodyValue
    } = useReportsManagementHook()

    return (
        <div className='mainContainer'>
            <Toolbar
                start={renderStartContent}
                end={renderEndContent}
                style={{
                    backgroundColor: colors.transparent,
                    paddingLeft: 0,
                    paddingRight: 0,

                }}
            />
            <CardComponent className='mainContainer'>
                <DataTableComponent
                    loading={findData?.loadingsRef?.current?.find}
                    paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    onPaginate={onPaginateGetAllReports}
                    headerRowFields={['externalName', 'abbreviation', 'name', 'description', 'status']}
                    headerRowLabels={['Client', 'Abbreviation', 'Report', 'Description', 'Status']}
                    onPressAction={onPressAction}
                    container={{ flex: 1, padding: 0 }}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    enableSearch={false}
                    renderHeader={renderFilters}
                    validateRenderAction={validateRenderAction}
                    renderBodyValue={renderBodyValue}
                    title={title}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['externalName']}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Client']}
                    onCancelRequest={onCancelGetAllReports}
                    onRetryRequest={onGetAllReports}
                    emptyReason={findData?.emptyMessage}
                    excludeSortFields={['status']}
                    sortData={findData?.sortRef?.current}
                    onSortDataTable={findData?.onSortDataTable}
                />
                {alert.renderAlert}
            </CardComponent>
        </div>
    );
}