import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { FormComponent } from 'ui_components/form.component';
import { colors } from 'ui_components/resources.util';
import { useProfileCreateUpdateHook } from '.';

export const ProfileCreateUpdatePage = () => {

    const {
        formRef,
        loadingView,
        loading,
        fieldsRef,
        table,
        isCreateByProfile,
        disabled,
        resources,
        onChangeField,
        onPressCheckboxTable,
        onPressAllColumnCheckboxTable,
        onGetAllProfileResources,
        onCancelGetAllProfileResources,
        renderStartContent,
        renderEndContent,
        renderAlert
    } = useProfileCreateUpdateHook()

    return (
        <div className='mainContainer'>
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
                <FormComponent
                    ref={formRef}
                    fields={fieldsRef.current}
                    handlerSubmitText={null}
                    onChangeField={onChangeField}
                    renderBottomSubmitForm={() => <></>}
                    loadingView={loadingView}
                    containerStyle={{ backgroundColor: colors.white, padding: 0 }}
                    disabled={disabled}
                />
                <DataTableComponent
                    loading={loading || resources?.loadingsRef?.current?.find}
                    data={table.value}
                    headerRowFields={table.config.table.headerRowFields}
                    headerRowLabels={table.config.table.headerRowLabels}
                    excludeHeaderRowFields={isCreateByProfile ? table.config.table.excludeHeaderRowFields : []}
                    excludeHeaderRowLabels={isCreateByProfile ? table.config.table.excludeHeaderRowLabels : []}
                    onPressCheckbox={onPressCheckboxTable}
                    enableActions={table.config.table.enableActions}
                    className={table.config.table.className}
                    classNameContainer={table.config.table.classNameContainer}
                    container={table.config.table.container}
                    enableCheckAllColumn
                    onSelectAllColumn={onPressAllColumnCheckboxTable}
                    onRetryRequest={onGetAllProfileResources}
                    onCancelRequest={onCancelGetAllProfileResources}
                    emptyReason={resources?.emptyMessage}
                />
                {renderAlert}
            </CardComponent>
        </div>
    );
}