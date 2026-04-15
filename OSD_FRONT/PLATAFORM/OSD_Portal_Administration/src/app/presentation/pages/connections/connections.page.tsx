
import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { colors } from 'ui_components/resources.util';
import { useConnectionsHook } from '.';
import { DataTableConnectionAction, IconFamily } from 'shared-types';
import { IconComponent } from 'ui_components/icon.component';

export const ConnectionsPage = () => {

    const {
        title,
        filterSearch,
        sidebarConnection,
        findData,
        onPressAction,
        renderConnectionForm,
        renderStartContent,
        renderEndContent,
        alertFactor,
        alertConnection,
        location,
        sidebarConnectionDetail,
        renderConnectionDetailForm,
        renderFilters,
        renderBodyValue,
        validateRenderAction,
        onGetAllProviderByLocation,
        onPaginateGetAllProviderByLocation,
        onCancelGetAllProviderByLocation
    } = useConnectionsHook()

    return (
        <div className='mainContainer'>
            {
                location?.name &&
                <div className="col-12">
                    <h3 className="m-0">{`${location?.name}, ${location?.clientName}`}</h3>
                </div>
            }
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
                    onPaginate={onPaginateGetAllProviderByLocation}
                    headerRowFields={['typeConnection', 'name', 'api', 'status']}
                    headerRowLabels={['Type Connection', 'Connection Name', 'APIs', 'Status']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    renderBodyValue={renderBodyValue}
                    validateRenderAction={validateRenderAction}
                    title={title}
                    renderHeader={renderFilters}
                    enableSearch={false}
                    search={filterSearch}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    moreActionItems={[
                        {
                            code: DataTableConnectionAction.viewDetail,
                            name: 'View detail',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiEye' />
                            },
                            active: true
                        },
                        {
                            code: DataTableConnectionAction.createDetail,
                            name: 'Add detail',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiPlus' />
                            },
                            active: true
                        },
                        {
                            code: DataTableConnectionAction.updateDetail,
                            name: 'Edit detail',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiEdit' />
                            },
                            active: true
                        }
                    ]}
                    onCancelRequest={onCancelGetAllProviderByLocation}
                    onRetryRequest={onGetAllProviderByLocation}
                    emptyReason={findData?.emptyMessage}
                    excludeSortFields={['api', 'status']}
                    sortData={findData?.sortRef?.current}
                    onSortDataTable={findData?.onSortDataTable}
                />
            </CardComponent>
            {
                sidebarConnection.renderSidebarConfirm(
                    renderConnectionForm
                )
            }
            {
                sidebarConnectionDetail.renderSidebarConfirm(
                    renderConnectionDetailForm
                )
            }
            {alertFactor.renderAlert}
            {alertConnection.renderAlert}
        </div>
    );
}