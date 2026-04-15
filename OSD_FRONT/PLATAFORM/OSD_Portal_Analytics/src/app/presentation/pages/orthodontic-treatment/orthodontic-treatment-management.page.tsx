import React from 'react';
import { UserProfileType } from 'shared-types';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { useOrthodonticTreatmentManagementHook } from '.';

export const OrthodonticTreatmentManagementPage = () => {

    const {
        renderFilters,
        findData,
        onPressAction,
        validateRenderAction,
        title,
        alert,
        sidebar,
        renderForm,
        hasPermissionProfile,
        onPaginateGetAllOrthodonticTreatments,
        onCancelGetAllOrthodonticTreatments,
        onGetAllOrthodonticTreatments
    } = useOrthodonticTreatmentManagementHook()

    return (
        <div className='mainContainer'>
            <CardComponent className='mainContainer'>
                <DataTableComponent
                    loading={findData?.loadingsRef?.current?.find}
                    paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    onPaginate={onPaginateGetAllOrthodonticTreatments}
                    headerRowFields={['client', 'description', 'type', 'age', 'insurance', 'duration']}
                    headerRowLabels={['Client', 'Description', 'Type', 'Age', 'Insurance Type', 'Duration']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    enableSearch={false}
                    renderHeader={renderFilters}
                    validateRenderAction={validateRenderAction}
                    title={title}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['client']}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Client']}
                    onCancelRequest={onCancelGetAllOrthodonticTreatments}
                    onRetryRequest={onGetAllOrthodonticTreatments}
                    emptyReason={findData?.emptyMessage}
                    sortData={findData?.sortRef?.current}
                    onSortDataTable={findData?.onSortDataTable}
                />
            </CardComponent>

            {alert.renderAlert}

            {
                sidebar.renderSidebarConfirm(
                    renderForm
                )
            }
        </div>
    );
}