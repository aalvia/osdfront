
import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { DataTableUsersAction, IconFamily, UserProfileType } from 'shared-types';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { IconComponent } from 'ui_components/icon.component';
import { colors } from 'ui_components/resources.util';
import { useUsersHook } from '.';

export const UsersPage = () => {

    const {
        title,
        alert,
        limitedProfileAlert,
        sidebar,
        findData,
        forcePasswordChangeData,
        userBlockedChangeData,
        renderForm,
        renderEndContent,
        renderFilters,
        hasPermissionProfile,
        onPressAction,
        onPaginateGetAllUsersPage,
        onCancelGetAllUsersPage,
        onGetAllUsersPage,
        renderBodyValue,
        validateRenderAction
    } = useUsersHook()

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
                    loading={
                        findData?.loadingsRef?.current?.find ||
                        forcePasswordChangeData?.loadingsRef?.current?.find ||
                        userBlockedChangeData?.loadingsRef?.current?.find
                    }
                    paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    onPaginate={onPaginateGetAllUsersPage}
                    headerRowFields={['avatar', 'firstName', 'lastName', 'profileName', 'client', 'reportName', 'status']}
                    headerRowLabels={['Image', 'First Name', 'Last Name', 'Profile', 'Client', 'Report', 'Status']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    renderHeader={renderFilters}
                    renderBodyValue={renderBodyValue}
                    validateRenderAction={validateRenderAction}
                    enableSearch={false}
                    title={title}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    filterFields={["firstName", "lastName", "email"]}
                    deleteActionInLastPosition={true}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['client']}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Client']}
                    moreActionItems={[
                        {
                            code: DataTableUsersAction.blockUser,
                            name: 'Block User',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiLock' />
                            },
                            active: true
                        },
                        {
                            code: DataTableUsersAction.unBlockUser,
                            name: 'Unblock User',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiUnlock' />
                            },
                            active: true
                        },
                        {
                            code: DataTableUsersAction.forcePasswordChange,
                            name: 'Force Password Change',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name='FiKey' />
                            },
                            active: true
                        },
                    ]}
                    onCancelRequest={onCancelGetAllUsersPage}
                    onRetryRequest={onGetAllUsersPage}
                    emptyReason={findData?.emptyMessage}
                    excludeSortFields={['avatar', 'status']}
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