import { useContext, useRef, useState } from 'react';
import { DateField, IFormField, TypeFormField } from 'shared-types';
import { ContractField } from 'shared-types-product';
import { dateRangeValidation, DictionaryContext } from 'ui-components';

import { useRuleFieldsHook } from './rule.fields';

export const useContractFieldsHook = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const {
        contractTypeLabel,
        contractTypePlaceholder,
        contractTypeHint,
        compensationTypeLabel,
        compensationTypePlaceholder,
        compensationTypeHint,
    } = getLabelLanguage('providers.managements');

    const {
        descriptionLabel,
        descriptionHint,
        descriptionPlaceholder,
        cycleTypeLabel,
        cycleTypePlaceholder,
        cycleTypeHint,
    } = getLabelLanguage('providers.common');

    const { startDateLabel, startDateHint, startDatePlaceholder, endDateLabel, endDateHint, endDatePlaceholder } =
        getLabelLanguage('uiComponents.calendar');

    const customDateValidation = (field: IFormField, fields: IFormField[] = fieldsRef.current) => {
        return dateRangeValidation(field, fields, getLabelLanguage, false, false);
    };

    const { ruleFields } = useRuleFieldsHook();

    const [fields, setFields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            required: true,
            type: TypeFormField.input,
            field: ContractField.Description,
            hint: descriptionHint,
            label: descriptionLabel,
            placeholder: descriptionPlaceholder,
            config: {
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
        },
        {
            value: null,
            active: true,
            required: true,
            hint: contractTypeHint,
            label: contractTypeLabel,
            type: TypeFormField.dropdown,
            field: ContractField.Type,
            placeholder: contractTypePlaceholder,
            config: {
                dropdown: {
                    clearable: false,
                    dataKey: 'idDetail',
                    optionLabel: 'value',
                    optionValue: 'idDetail',
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
        },
        {
            value: null,
            active: true,
            required: true,
            hint: cycleTypeHint,
            label: cycleTypeLabel,
            type: TypeFormField.dropdown,
            field: ContractField.Frequency,
            placeholder: cycleTypePlaceholder,
            config: {
                dropdown: {
                    clearable: false,
                    dataKey: 'idDetail',
                    optionLabel: 'value',
                    optionValue: 'idDetail',
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
        },
        {
            value: null,
            active: true,
            required: true,
            hint: compensationTypeHint,
            label: compensationTypeLabel,
            type: TypeFormField.dropdown,
            field: ContractField.Compensation,
            placeholder: compensationTypePlaceholder,
            config: {
                dropdown: {
                    clearable: false,
                    dataKey: 'idDetail',
                    optionLabel: 'value',
                    optionValue: 'idDetail',
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
        },
        {
            value: null,
            active: true,
            hint: startDateHint,
            label: startDateLabel,
            type: TypeFormField.calendar,
            field: DateField.StartDate,
            placeholder: startDatePlaceholder,
            customValidation: customDateValidation,
            config: {
                calendar: {
                    dateFormat: 'mm/dd/yy',
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
        },
        {
            value: null,
            active: true,
            hint: endDateHint,
            label: endDateLabel,
            type: TypeFormField.calendar,
            field: DateField.EndDate,
            placeholder: endDatePlaceholder,
            customValidation: customDateValidation,
            config: {
                calendar: {
                    dateFormat: 'mm/dd/yy',
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
        },
        {
            value: [],
            active: true,
            type: TypeFormField.table,
            field: ContractField.Rules,
            config: {
                table: {
                    form: true,
                    enableEdit: false,
                    enableHeader: false,
                    enableActions: false,
                    container: { padding: 0 },
                    className: 'unstyle-data-table',
                    classNameContainer: 'condensed-rows',
                    actionContentStyles: { justifyContent: 'center' },
                    headerMinWidth: [150, 75, 110, 110, 110, 150, 150, 150],
                    headerRowFields: ruleFields.map((field) => field.field),
                    headerRowLabels: ruleFields.map((field) => field.label),
                    dataKey: 'id', // UI Component Bug (Editable table field) - accesing directly "id" instead of using dataKey prop
                },
            },
        },
    ]);
    const fieldsRef = useRef<IFormField[]>([]);
    fieldsRef.current = fields;

    return {
        fields,
        setFields,
        fieldsRef,
        customDateValidation,
    };
};
