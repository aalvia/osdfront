
import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { FormComponent } from 'ui_components/form.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { ResourcesBIStyles, useResourcesBIHook } from '.';

export const ResourcesBIPage = () => {

    const {        
        title,
        alert,
        sidebar,        
        filtersRef,
        onChangeFilters,        
        renderForm,
        reportsResourcesBI,
        renderCreateButton,
        renderBodyValue,
        onPressAction,        
    } = useResourcesBIHook()

    return (
        <div className='mainContainer'>
            <CardComponent className='mainContainer'>
                <div className={ResourcesBIStyles.container}>
                    <FormComponent
                        fields={filtersRef.current}
                        containerStyle={{
                            padding: 0,
                            flex: 1
                        }}
                        renderBottomSubmitForm={() => <></>}
                        onChangeField={onChangeFilters}
                    />
                    { renderCreateButton() }
                </div>
                <DataTableComponent
                    loading={reportsResourcesBI?.loadingsRef?.current?.find}
                    data={reportsResourcesBI?.getDataList?.()}
                    headerRowFields={['prefix', 'name', 'url', 'icon']}
                    headerRowLabels={['Prefix', 'Menu', 'Url', 'Icon']}
                    classNameContainer='mainContainer'
                    className='unstyle-data-table'
                    title={title}
                    container={{
                        padding: 0,
                        flex: 1
                    }}
                    enableActions={true}
                    renderBodyValue={renderBodyValue}
                    onPressAction={onPressAction}                    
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