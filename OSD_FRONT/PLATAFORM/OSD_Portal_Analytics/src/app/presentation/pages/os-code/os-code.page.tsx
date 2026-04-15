import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { colors } from 'ui_components/resources.util';
import { OsCodeField, useOsCodeManagementHook, OsCodeProvider } from '.';
import { ButtonComponent } from 'ui_components/button.component';
import { ButtonIconPosition, UserProfileType } from 'shared-types';

export const OsCodePage = () => {

    return (
        <OsCodeProvider>
            <OsCodePageChild />
        </OsCodeProvider>
    );
}

export const OsCodePageChild = () => {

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
        onCancelGetAllKpis,
        onGetAllKpis,
        onPaginateGetAllKpis,
        validateRenderAction,
        hasPermissionProfile,
        renderBodyValue
    } = useOsCodeManagementHook()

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
                    dataKey="idKpi"
                    loading={findData?.loadingsRef?.current?.find}
                    paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    onPaginate={onPaginateGetAllKpis}
                    headerRowFields={[OsCodeField.category, OsCodeField.codes]}
                    headerRowLabels={['Category', 'Codes']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions={false}
                    enableSearch={false}
                    renderHeader={renderFilters}
                    validateRenderAction={validateRenderAction}
                    title={title}
                    excludeHeaderRowFields={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['clientName']}
                    excludeHeaderRowLabels={hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) ? [] : ['Client']}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    onCancelRequest={onCancelGetAllKpis}
                    onRetryRequest={onGetAllKpis}
                    emptyReason={findData?.emptyMessage}
                    renderBodyValue={renderBodyValue}
                    headerWidth={[50, 120]}
                    headerMinWidth={[50, 120]}
                    tableStyles={{ tableLayout: 'fixed', minWidth: '50rem' }}
                    excludeSortFields={['codes']}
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