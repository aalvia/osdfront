import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { colors } from 'ui_components/resources.util';
import { useGoalManagementHook } from '.';
import { ButtonComponent } from 'ui_components/button.component';
import { ButtonIconPosition, UserProfileType } from 'shared-types';

export const GoalManagementPage = () => {

    const {
        title,
        textGoBack,
        alert,
        sidebar,
        findData,
        renderForm,
        renderEndContent,
        renderFilters,
        goBack,
        onPressAction,
        onPaginateGetAllGoals,
        onCancelGetAllGoals,
        onGetAllGoals,
        renderBodyValue,
        validateRenderAction,
        hasPermissionProfile
    } = useGoalManagementHook()

    return (
        <div className='mainContainer'>
            <Toolbar
                start={
                    <div style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center'
                    }}>
                        <ButtonComponent
                            textButton={textGoBack}
                            rounded={false}
                            onPressButton={goBack}
                            icon='pi pi-arrow-left'
                            iconPos={ButtonIconPosition.left}
                            className='btn-white btn-icon'
                            container={{
                                borderRadius: 5
                            }}
                        />
                    </div>
                }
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
                    headerRowFields={['clientName', 'providerGroupName', 'locationName', 'goalType', 'selectedDate', 'amount']}
                    headerRowLabels={['Client', 'Provider Group', 'Location', 'Type', 'Mount', 'Amount']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    enableSearch={false}
                    renderHeader={renderFilters}
                    renderBodyValue={renderBodyValue}
                    validateRenderAction={validateRenderAction}
                    title={title}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['clientName']}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Client']}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    onCancelRequest={onCancelGetAllGoals}
                    onRetryRequest={onGetAllGoals}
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
        </div>
    );
}