import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { ButtonIconPosition } from 'shared-types';
import { ButtonComponent } from 'ui_components/button.component';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { colors } from 'ui_components/resources.util';
import { useIntegrationConnectionManagementHook } from '.';

export const IntegrationConnectionManagementPage = () => {

    const {
        title,
        textGoBack,
        alert,
        findData,
        renderEndContent,
        renderFilters,
        integration,
        onPressAction,
        onGetAllProviderIntegrations,
        onPaginateGetAllProviderIntegrations,
        onCancelGetAllProviderIntegrations,
        renderBodyValue,
        validateRenderAction,
        goBack,
    } = useIntegrationConnectionManagementHook()

    return (
        <div className='mainContainer'>
            {
                integration?.name &&
                <div className="col-12">
                    <h3 className="m-0">{`${integration?.name}`}</h3>
                </div>
            }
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
                    loading={
                        findData?.loadingsRef?.current?.find
                    }
                    paginate={findData?.loadingsRef?.current?.page}
                    data={findData?.getDataList?.()}
                    onPaginate={onPaginateGetAllProviderIntegrations}
                    headerRowFields={['nameConnection', 'dataSource', 'api',]}
                    headerRowLabels={['Name Connection', 'Data Source', 'Api']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    validateRenderAction={validateRenderAction}
                    renderBodyValue={renderBodyValue}
                    renderHeader={renderFilters}
                    enableSearch={false}
                    title={title}
                    enableCreatedAt={false}
                    enableUpdatedAt={true}
                    container={{
                        flex: 1,
                        padding: 0
                    }}
                    onCancelRequest={onCancelGetAllProviderIntegrations}
                    onRetryRequest={onGetAllProviderIntegrations}
                    emptyReason={findData?.emptyMessage}
                    excludeSortFields={['api', 'status']}
                    sortData={findData?.sortRef?.current}
                    onSortDataTable={findData?.onSortDataTable}
                />
            </CardComponent>
            {alert.renderAlert}
        </div>
    );
}