import { useContext, useRef, useState } from 'react';
import { DateField, FieldValidationType, IFormField, InputNumberMode, TypeFormField } from 'shared-types';
import { ContractRuleField } from 'shared-types-product';
import { DictionaryContext } from 'ui-components';

export const useRuleFieldsHook = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const { ruleTypeHint, ruleTypeLabel, ruleTypePlaceholder } = getLabelLanguage('providers.managements');

    const {
        percentageShortLabel,
        percentagePlaceholder,
        amountHint,
        amountLabel,
        amountPlaceholder,
        minHint,
        minLabel,
        maxHint,
        maxLabel,
        frequencyHint,
        frequencyLabel,
        frequencyPlaceholder,
    } = getLabelLanguage('providers.common');

    const { startDateHint, startDateLabel, startDatePlaceholder, endDateHint, endDateLabel, endDatePlaceholder } =
        getLabelLanguage('uiComponents.calendar');

    const [fields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            required: true,
            hint: ruleTypeHint,
            label: ruleTypeLabel,
            type: TypeFormField.dropdown,
            field: ContractRuleField.Type,
            placeholder: ruleTypePlaceholder,
            config: {
                dropdown: {
                    clearable: false,
                    dataKey: 'idDetail',
                    optionLabel: 'value',
                    optionValue: 'idDetail',
                },
            },
        },
        {
            value: null,
            active: true,
            disabled: true,
            label: percentageShortLabel,
            type: TypeFormField.input,
            field: ContractRuleField.Percentage,
            placeholder: percentagePlaceholder,
            config: {
                input: {
                    min: 0.01,
                    suffix: '%',
                    isNumber: true,
                },
            },
        },
        {
            value: null,
            active: true,
            disabled: true,
            hint: amountHint,
            label: amountLabel,
            type: TypeFormField.input,
            field: ContractRuleField.Amount,
            placeholder: amountPlaceholder,
            validationType: FieldValidationType.decimal,
            config: {
                input: {
                    min: 0.01,
                    isNumber: true,
                    currency: 'USD',
                    locale: 'en-US',
                    minFractionDigits: 2,
                    maxFractionDigits: 2,
                    mode: InputNumberMode.currency,
                },
            },
        },
        {
            value: null,
            active: true,
            disabled: true,
            hint: minHint,
            label: minLabel,
            type: TypeFormField.input,
            field: ContractRuleField.Min,
            placeholder: amountPlaceholder,
            config: {
                input: {
                    isNumber: true,
                    currency: 'USD',
                    locale: 'en-US',
                    minFractionDigits: 2,
                    maxFractionDigits: 2,
                    mode: InputNumberMode.currency,
                },
            },
        },
        {
            value: null,
            active: true,
            disabled: true,
            hint: maxHint,
            label: maxLabel,
            type: TypeFormField.input,
            field: ContractRuleField.Max,
            placeholder: amountPlaceholder,
            config: {
                input: {
                    isNumber: true,
                    currency: 'USD',
                    locale: 'en-US',
                    minFractionDigits: 2,
                    maxFractionDigits: 2,
                    mode: InputNumberMode.currency,
                },
            },
        },
        {
            value: null,
            active: true,
            disabled: true,
            hint: frequencyHint,
            label: frequencyLabel,
            type: TypeFormField.dropdown,
            field: ContractRuleField.Frequency,
            placeholder: frequencyPlaceholder,
            config: {
                dropdown: {
                    dataKey: 'idDetail',
                    optionLabel: 'value',
                    optionValue: 'idDetail',
                },
            },
        },
        {
            value: null,
            active: true,
            disabled: true,
            hint: startDateHint,
            label: startDateLabel,
            type: TypeFormField.calendar,
            field: DateField.StartDate,
            placeholder: startDatePlaceholder,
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
            disabled: true,
            hint: endDateHint,
            label: endDateLabel,
            type: TypeFormField.calendar,
            field: DateField.EndDate,
            placeholder: endDatePlaceholder,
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
    ]);

    const fieldsRef = useRef<IFormField[]>([]);
    fieldsRef.current = fields;

    return {
        ruleFields: fieldsRef.current,
    };
};
