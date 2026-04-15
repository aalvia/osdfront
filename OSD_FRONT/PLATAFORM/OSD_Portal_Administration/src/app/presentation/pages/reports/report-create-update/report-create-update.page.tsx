import { Toolbar } from 'primereact/toolbar';
import React from 'react';
import { CardComponent } from 'ui_components/card.component';
import { DataTableComponent } from 'ui_components/data-table.component';
import { FormComponent } from 'ui_components/form.component';
import { colors } from 'ui_components/resources.util';
import { useReportCreateUpdateHook } from '.';

export const ReportCreateUpdatePage = () => {

    const {
        formRef,
        loading,
        fieldsRef,
        textSubmit,
        table,
        disabled,
        onChangeField,
        onPressCheckboxTable,
        onPressAllColumnCheckboxTable,
        renderStartContent,
        renderEndContent,
        renderAlert
    } = useReportCreateUpdateHook()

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
                    handlerSubmitText={textSubmit}
                    onChangeField={onChangeField}
                    renderBottomSubmitForm={() => <></>}
                    loadingView={loading}
                    containerStyle={{ backgroundColor: colors.white, padding: 0 }}
                    disabled={disabled}
                />
                <DataTableComponent
                    loading={loading}
                    data={table.value}
                    headerRowFields={table.config.table.headerRowFields}
                    headerRowLabels={table.config.table.headerRowLabels}
                    onPressCheckbox={onPressCheckboxTable}
                    enableActions={table.config.table.enableActions}
                    className={table.config.table.className}
                    classNameContainer={table.config.table.classNameContainer}
                    container={table.config.table.container}
                    enableCheckAllColumn
                    onSelectAllColumn={onPressAllColumnCheckboxTable}
                />
                { renderAlert }
            </CardComponent>
        </div>
    );
}