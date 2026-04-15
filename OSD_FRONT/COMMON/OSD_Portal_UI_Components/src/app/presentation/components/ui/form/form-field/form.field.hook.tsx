import React from 'react';
import { DataTableForm, FormFieldComponentProps, IFormField, TypeFormField } from 'shared-types';

import { FormStyles } from '../';
import { getIndexField, onChangeCheckboxTable, onChangeInput, onChangeSelect } from '../../../../../application';
import { CalendarComponent } from '../../calendar';
import { DataTableComponent } from '../../data-table';
import { DropdownComponent } from '../../dropdown';
import { DynamicFieldsComponent } from '../../dynamic-fields';
import { FileUploadComponent } from '../../file';
import { HintComponent } from '../../hint';
import { InputChipComponent, InputOtpComponent, InputTextComponent } from '../../inputs';
import { LabelComponent } from '../../label';
import { MultiselectComponent } from '../../multiselect';
import { PhoneNumberInputComponent } from '../../phone-number-input';
import { PickListComponent } from '../../picklist';
import { RadioButtonComponent } from '../../radio-button';

export const useFormFieldHook = (props: FormFieldComponentProps) => {
    const {
        field,
        form,
        onChangeField,
        fieldContentStyle,
        renderCustomLabel,
        renderTopFieldComponent,
        renderRightFieldComponent,
        renderLeftFieldComponent,
        renderBottomFieldComponent,
        customFieldComponent,
        extraData,
        loading,
    } = { ...props };

    const onChangeFieldComponent = (fields: IFormField[]) => {
        onChangeField?.(fields, extraData, field);
    };

    const renderInput = () => {
        let equalField: IFormField = undefined;
        if (field?.config?.input?.equalField) {
            const indexEqualField = getIndexField(form, field.config.input.equalField) as number;
            equalField = { ...form[indexEqualField] };
        }
        return (
            <InputTextComponent
                field={field}
                equalField={equalField}
                onChangeValue={(value) => onChangeInput(value, form, onChangeFieldComponent)}
            />
        );
    };

    const renderInputOtp = () => {
        return (
            <InputOtpComponent field={field} onChangeValue={(value) => onChangeInput(value, form, onChangeFieldComponent)} />
        );
    };

    const renderInputChip = () => {
        return (
            <InputChipComponent
                field={field}
                onChangeValue={(value) => onChangeInput(value, form, onChangeFieldComponent)}
            />
        );
    };

    const renderDropdown = () => {
        return (
            <DropdownComponent
                field={field}
                onChangeValue={(value) => onChangeSelect(value, form, onChangeFieldComponent)}
                valueTemplate={field.valueTemplate}
                itemTemplate={field.itemTemplate}
            />
        );
    };

    const renderMultiselect = () => {
        return (
            <MultiselectComponent
                field={field}
                onChangeValue={(value) => onChangeSelect(value, form, onChangeFieldComponent)}
            />
        );
    };

    const renderCheckbox = () => {
        return (
            <RadioButtonComponent
                field={field}
                onChangeComplete={(value) => onChangeSelect(value, form, onChangeFieldComponent)}
                contentTextStyle={field?.config?.radio?.contentTextStyle}
                {...field?.config?.radio}
            />
        );
    };

    const onChangeFormTable = (data: DataTableForm[], extraData?: Record<string, any>, moreData?: Record<string, any>) => {
        const auxFields = [...form];
        const index = getIndexField(auxFields, field.field) as number;
        auxFields[index].value = data;
        if (auxFields[index]?.customValidation) {
            auxFields[index] = auxFields[index]?.customValidation(auxFields[index], extraData, moreData);
        }
        onChangeFieldComponent(auxFields);
    };

    const renderTable = () => {
        const config = field?.config?.table;
        const data = field?.extraData?.data?.length > 0 ? field?.extraData?.data : field?.value;
        return (
            <DataTableComponent
                data={data}
                onPressCheckbox={(data, column) => onChangeCheckboxTable(field, data, column, form, onChangeFieldComponent)}
                {...config}
                enableActions={field.disabled || field.readonly ? false : config?.enableActions}
                selectedItems={field?.value}
                onChangeForm={onChangeFormTable}
            />
        );
    };

    const renderFile = () => {
        return (
            <FileUploadComponent
                field={field}
                onChangeValue={(value) => onChangeSelect(value, form, onChangeFieldComponent)}
            />
        );
    };

    const renderCalendar = () => {
        return (
            <CalendarComponent
                field={field}
                onChangeValue={(value) => onChangeSelect(value, form, onChangeFieldComponent)}
            />
        );
    };

    const renderDynamic = () => {
        return (
            <DynamicFieldsComponent
                field={field}
                onChangeValue={(value) => onChangeSelect(value, form, onChangeFieldComponent)}
                loading={loading}
            />
        );
    };

    const renderPickList = () => {
        return (
            <PickListComponent
                field={field}
                onChangeValue={(value) => onChangeSelect(value, form, onChangeFieldComponent)}
            />
        );
    };

    const renderInputPhone = () => {
        return (
            <PhoneNumberInputComponent
                field={field}
                onChangeValue={(value) => onChangeSelect(value, form, onChangeFieldComponent)}
            />
        );
    };

    const renderLabel = () => {
        const component = <LabelComponent label={field.label} required={field?.required} />;
        if (renderCustomLabel) {
            return renderCustomLabel?.(component, field);
        }
        return component;
    };

    const renderComponent = () => {
        let component: JSX.Element = null;
        switch (field.type) {
            case TypeFormField.input:
                component = renderInput();
                break;
            case TypeFormField.otp:
                component = renderInputOtp();
                break;
            case TypeFormField.inputChip:
                component = renderInputChip();
                break;
            case TypeFormField.dropdown:
                component = renderDropdown();
                break;
            case TypeFormField.checkBox:
                component = renderCheckbox();
                break;
            case TypeFormField.table:
                component = renderTable();
                break;
            case TypeFormField.file:
                component = renderFile();
                break;
            case TypeFormField.calendar:
                component = renderCalendar();
                break;
            case TypeFormField.custom:
                component = customFieldComponent?.(field) ?? field.renderComponent?.(field);
                break;
            case TypeFormField.multiselect:
                component = renderMultiselect();
                break;
            case TypeFormField.dynamicFields:
                component = renderDynamic();
                break;
            case TypeFormField.pickList:
                component = renderPickList();
                break;
            case TypeFormField.inputPhone:
                component = renderInputPhone();
                break;
            default:
                break;
        }
        if (component) {
            const existFlexContent = !!renderLeftFieldComponent || !!renderRightFieldComponent;
            return (
                <div style={{ width: '100%' }}>
                    {renderTopFieldComponent?.(field)}
                    {renderLabel()}
                    <div
                        className={FormStyles.fieldContainer}
                        style={{
                            display: field.type === TypeFormField.table || !existFlexContent ? 'contents' : 'flex',
                        }}
                    >
                        {renderLeftFieldComponent?.(field)}
                        <div
                            className={FormStyles.fieldContent}
                            style={{
                                ...fieldContentStyle,
                                width: existFlexContent ? null : '100%',
                            }}
                        >
                            {component}
                            <HintComponent
                                hint={field?.hint}
                                dirty={field?.dirty}
                                valid={field?.valid}
                                required={field?.required}
                            />
                        </div>
                        {renderRightFieldComponent?.(field)}
                    </div>
                    {renderBottomFieldComponent?.(field)}
                </div>
            );
        }
        return null;
    };

    return {
        field,
        renderComponent,
    };
};
