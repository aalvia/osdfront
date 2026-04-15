
import React from 'react';
import { DataTableComponent } from 'ui_components/data-table.component';
import { useProfilesManagementHook } from '.';
import { CardComponent } from 'ui_components/card.component';
import { Toolbar } from 'primereact/toolbar';
import { colors } from 'ui_components/resources.util';
import { UserProfileType } from 'shared-types';

export const ProfilesManagementPage = () => {

    const {
        title,
        alert,
        findData,
        renderFilters,
        renderEndContent,
        hasPermissionProfile,
        onPressAction,
        onPaginateGetAllProfiles,
        onGetAllProfiles,
        onCancelGetAllProfiles,
        renderBodyValue,
        validateRenderAction
    } = useProfilesManagementHook()

    return (
        <div className='mainContainer'>
            <Toolbar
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
                    data={findData?.getDataList?.()}
                    paginate={findData?.loadingsRef?.current?.page}
                    onPaginate={onPaginateGetAllProfiles}
                    headerRowFields={['ExternalEnterprise', 'name', 'abbreviation', 'description', 'status']}
                    headerRowLabels={['Clients', 'Name', 'Abbreviation', 'Description', 'Status']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    enableSearch={false}
                    renderHeader={renderFilters}
                    validateRenderAction={validateRenderAction}
                    renderBodyValue={renderBodyValue}
                    title={title}
                    container={{ padding: 0, flex: 1 }}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['ExternalEnterprise']}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Clients']}
                    onCancelRequest={onCancelGetAllProfiles}
                    onRetryRequest={onGetAllProfiles}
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