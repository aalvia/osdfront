
import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { FormComponent } from 'ui_components/form.component';
import { ParametersStyles, useParametersHook } from '.';

export const ParametersPage = () => {

    const {
        title,
        alert,
        sidebar,
        parameter,
        filtersRef,
        renderForm,
        onChangeFilters,
        onPressAction,
        renderCreateUpdateButton,
        renderBodyValue
    } = useParametersHook()

    return (
        <div className='mainContainer'>
            <CardComponent className='mainContainer'>
                <div className={ParametersStyles.container}>
                    <FormComponent
                        fields={filtersRef.current}
                        loading={parameter?.loadingsRef?.current?.find}
                        containerStyle={{
                            padding: 0,
                            flex: 1
                        }}
                        renderBottomSubmitForm={() => <></>}
                        onChangeField={onChangeFilters}
                    />
                    { renderCreateUpdateButton() }
                </div>
                <DataTableComponent
                    loading={parameter?.loadingsRef?.current?.find}
                    data={parameter?.getDataList?.()}
                    headerRowFields={['name', 'value', 'level', 'orderLevel', 'status']}
                    headerRowLabels={['Name', 'Value', 'Level', 'Order Level', 'Status']}
                    onPressAction={onPressAction}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    title={title}
                    renderBodyValue={renderBodyValue}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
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