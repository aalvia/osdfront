
import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { DataTableLocationAction, IconFamily, UserProfileType } from 'shared-types';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { colors } from 'ui_components/resources.util';
import { useLocationsHook } from '.';
import { IconComponent } from 'ui_components/icon.component';

export const LocationsPage = () => {

    const {
        title,
        alert,
        limitedProfileAlert,
        sidebar,
        findData,
        renderForm,
        renderStartContent,
        renderEndContent,
        renderFilters,
        hasPermissionProfile,
        onPressAction,
        onGetAllLocations,
        onCancelGetAllLocations,
        onPaginateGetAllLocations,
        renderBodyValue,
        validateRenderAction
    } = useLocationsHook()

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
                    onPaginate={onPaginateGetAllLocations}
                    headerRowFields={['clientName', 'name', 'practiceName', 'preferedName', 'practiceType', 'group', 'address', 'zipcode', 'status']}
                    headerRowLabels={['Client', 'Location', 'Practice', 'Preferred', 'Type', 'Group', 'Address', 'Zip Code', 'Status']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    renderBodyValue={renderBodyValue}
                    validateRenderAction={validateRenderAction}
                    renderHeader={renderFilters}
                    enableSearch={false}
                    title={title}
                    enableCreatedAt={false}
                    container={{
                        flex: 1,
                        padding: 0
                    }}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['clientName']}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Client']}
                    moreActionItems={[
                        {
                            code: DataTableLocationAction.viewConnections,
                            name: 'Connections',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiExternalLink' />
                            },
                            active: true
                        }
                    ]}
                    onCancelRequest={onCancelGetAllLocations}
                    onRetryRequest={onGetAllLocations}
                    emptyReason={findData?.emptyMessage}
                    excludeSortFields={['status']}
                    sortData={findData?.sortRef?.current}
                    onSortDataTable={findData?.onSortDataTable}
                />
            </CardComponent>
            {
                sidebar.renderSidebarConfirm(
                    renderForm
                )
            }
            {limitedProfileAlert.renderAlert}
            {alert.renderAlert}
        </div>
    );
}