import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DashboardCardItemComponent } from 'ui_components/dashboard-card-item.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { FormComponent } from 'ui_components/form.component';
import { GridComponent } from 'ui_components/grid.component';
import { useDashboardHook } from '.';

export const DashboardPage = () => {

    const {
        alert,
        formRef,
        filtersRef,
        dashboardCardItems,
        auditLogData,
        onPaginateGetAuditLog,
        onChangeField,
        onPressAction
    } = useDashboardHook()

    return ( 
        <div className='mainContainer'>
            <GridComponent
                items={dashboardCardItems}
                renderItem={(item) => <DashboardCardItemComponent item={{...item}} />}
                container={{
                    overflowX: 'auto',
                    whiteSpace: 'nowrap',
                    flexWrap: 'nowrap',
                    height: 160,
                    justifyContent: 'start',
                    overflowY: 'hidden',
                    position: 'relative'
                }}
                content={{
                    paddingLeft: 0
                }}
            />
            <CardComponent className='mainContainer'>
                <DataTableComponent
                    loading={auditLogData?.loadingsRef?.current?.find}
                    paginate={auditLogData?.loadingsRef?.current?.page}
                    data={auditLogData?.getDataList?.()}
                    dataKey='idMessageLog'
                    onPaginate={onPaginateGetAuditLog}
                    headerRowFields={[
                        'idMessageLog',
                        'type',
                        'dateExecution',
                        'microServiceName',
                        'serviceName',
                        'httpResponseCode',
                        'errorProducer'
                    ]}
                    headerRowLabels={[
                        'Id Message Log',
                        'Type',
                        'Execution',
                        'Microservice',
                        'Service',
                        'Http Response Code',
                        'Error Producer'
                    ]}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    enableActions
                    enableDelete={false}
                    enableEdit={false}
                    enableView
                    enableSearch={false}
                    onPressAction={onPressAction}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    renderHeader={
                        <FormComponent
                            ref={formRef}
                            fields={filtersRef.current}
                            containerStyle={{
                                padding: 0,
                                width: '100%'
                            }}
                            renderBottomSubmitForm={() => <></>}
                            onChangeField={onChangeField}
                            loading={auditLogData?.loadingsRef?.current?.search}
                        />
                    }
                />
            </CardComponent>
            { alert.renderAlert }
        </div>
    );
}