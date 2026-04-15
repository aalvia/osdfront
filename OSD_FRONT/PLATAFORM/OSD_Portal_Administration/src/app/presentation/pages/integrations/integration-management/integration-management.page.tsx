import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { ButtonIconPosition } from 'shared-types';
import { ButtonComponent } from 'ui_components/button.component';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { colors } from 'ui_components/resources.util';
import { useIntegrationManagementHook } from '.';

export const IntegrationManagementPage = () => {

    const {
        title,
        alert,
        findData,
        textGoBack,
        renderEndContent,
        renderFilters,
        integration,
        urlConnection,
        alertFactor,
        apiData,
        onPressAction,
        onGetListConnection,
        onCancelGetListConnection,
        validateRenderAction,
        goBack,
        renderBodyValue,
    } = useIntegrationManagementHook()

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
                    loading={findData?.loadingsRef?.current?.find || urlConnection?.loadingsRef?.current?.find || apiData?.loadingsRef?.current?.find}
                    data={findData?.getDataList?.()}
                    headerRowFields={['name', 'lastModified', 'statusConnection', 'dataSource', 'api']}
                    headerRowLabels={['Name Connection', 'Last Modified', 'Status', 'Data Source', 'API']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    enableSearch={false}
                    enableCreate
                    renderHeader={renderFilters}
                    validateRenderAction={validateRenderAction}
                    title={title}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    onCancelRequest={onCancelGetListConnection}
                    onRetryRequest={onGetListConnection}
                    emptyReason={findData?.emptyMessage}
                    renderBodyValue={renderBodyValue}
                    excludeSortFields={['api', 'status']}
                    sortData={findData?.sortRef?.current}
                    onSortDataTable={findData?.onSortDataTable}
                />
            </CardComponent>
            {alert.renderAlert}
            {alertFactor.renderAlert}
        </div>
    );
}