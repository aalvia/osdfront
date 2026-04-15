import { ProgressSpinner } from 'primereact/progressspinner';
import React, { useContext, useState } from 'react';
import {
    DateField,
    FieldValidationType,
    IFormField,
    InputIconPosition,
    InputNumberMode,
    TypeFormField,
} from 'shared-types';
import { CompensationField, CycleField, DeductionField } from 'shared-types-product';
import { DictionaryContext } from 'ui-components';

export const useDeductionsFieldsHook = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const {
        descriptionHint,
        descriptionLabel,
        descriptionPlaceholder,
        amountHint,
        amountLabel,
        amountPlaceholder,
        totalAmountLabel,
        percentagePlaceholder,
        attatchmentLabel,
        originalLocationLabel,
        locationLabel,
        vendorLabel,
        locationHint,
        vendorPlaceholder,
        locationPlaceholder,
        attachPlaceholder,
    } = getLabelLanguage('providers.common');
    const { ruleTypeHint, ruleTypeLabel, ruleTypePlaceholder } = getLabelLanguage('providers.managements');
    const {
        providerGroupLabel,
        providerGroupPlaceholder,
        originalNameLabel,
        originalRuleTypeLabel,
        ruleAmountLabel,
        rulePercentageShortLabel,
    } = getLabelLanguage('providers.compensations');
    const { dateHint, dateLabel, datePlaceholder } = getLabelLanguage('uiComponents.calendar');

    const [rowFields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            readonly: true,
            label: originalNameLabel,
            type: TypeFormField.input,
            field: DeductionField.OriginalName,
        },
        {
            value: null,
            active: true,
            label: providerGroupLabel,
            type: TypeFormField.dropdown,
            field: CompensationField.Id,
            placeholder: providerGroupPlaceholder,
            config: {
                dropdown: {
                    clearable: false,
                    dataKey: CompensationField.Id,
                    optionValue: CompensationField.Id,
                    optionLabel: CompensationField.ProviderName,
                },
            },
        },
        {
            value: null,
            active: true,
            readonly: true,
            label: originalRuleTypeLabel,
            type: TypeFormField.input,
            field: DeductionField.OriginalRuleType,
        },
        {
            value: null,
            active: true,
            required: true,
            hint: ruleTypeHint,
            label: ruleTypeLabel,
            type: TypeFormField.dropdown,
            field: DeductionField.CalculationRuleType,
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
            required: true,
            hint: dateHint,
            label: dateLabel,
            type: TypeFormField.calendar,
            field: DateField.Date,
            placeholder: datePlaceholder,
            config: {
                calendar: {
                    dateFormat: 'mm/dd/yy',
                },
            },
        },
        {
            value: null,
            active: true,
            required: true,
            hint: descriptionHint,
            label: descriptionLabel,
            type: TypeFormField.input,
            field: DeductionField.Description,
            placeholder: descriptionPlaceholder,
            config: {
                input: {
                    isSearch: true,
                    timeOutSearch: 1,
                },
            },
        },
        {
            value: null,
            active: true,
            required: true,
            hint: amountHint,
            label: amountLabel,
            type: TypeFormField.input,
            field: DeductionField.Amount,
            placeholder: amountPlaceholder,
            validationType: FieldValidationType.decimal,
            config: {
                input: {
                    min: -Infinity,
                    isSearch: true,
                    isNumber: true,
                    currency: 'USD',
                    locale: 'en-US',
                    timeOutSearch: 1,
                    minFractionDigits: 2,
                    maxFractionDigits: 2,
                    mode: InputNumberMode.currency,
                },
            },
        },
        {
            value: null,
            active: true,
            readonly: true,
            hint: amountHint,
            label: ruleAmountLabel,
            type: TypeFormField.input,
            field: DeductionField.RuleAmount,
            placeholder: amountPlaceholder,
            validationType: FieldValidationType.decimal,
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
            readonly: true,
            label: rulePercentageShortLabel,
            type: TypeFormField.input,
            field: DeductionField.RulePerc,
            placeholder: percentagePlaceholder,
            config: {
                input: {
                    suffix: '%',
                    isNumber: true,
                },
            },
        },
        {
            value: null,
            active: true,
            readonly: true,
            hint: amountHint,
            label: totalAmountLabel,
            type: TypeFormField.input,
            field: DeductionField.TotalAmount,
            placeholder: amountPlaceholder,
            validationType: FieldValidationType.decimal,
            config: {
                input: {
                    isNumber: true,
                    currency: 'USD',
                    locale: 'en-US',
                    minFractionDigits: 2,
                    maxFractionDigits: 2,
                    mode: InputNumberMode.currency,
                    iconPosition: InputIconPosition.right,
                    icon: <ProgressSpinner strokeWidth="5" animationDuration=".5s" className="custom-input-spinner" />,
                },
            },
        },
        {
            value: null,
            active: true,
            readonly: true,
            label: originalLocationLabel,
            type: TypeFormField.input,
            field: DeductionField.OriginalLocation,
        },

        {
            value: null,
            active: true,
            required: true,
            hint: locationHint,
            label: locationLabel,
            type: TypeFormField.dropdown,
            field: DeductionField.IdLocation,
            placeholder: locationPlaceholder,
            config: {
                dropdown: {
                    clearable: false,
                },
            },
        },
        {
            value: null,
            active: true,
            label: vendorLabel,
            type: TypeFormField.input,
            field: DeductionField.Vendor,
            placeholder: vendorPlaceholder,
        },
        {
            value: null,
            active: true,
            label: attatchmentLabel,
            type: TypeFormField.file,
            field: DeductionField.File,
            placeholder: attachPlaceholder,
            config: {
                file: {
                    maxSize: 5 * 1024 * 1024, // 5 MB
                },
            },
        },
    ]);

    const [fields, setFields] = useState<IFormField[]>([
        {
            value: [],
            active: true,
            type: TypeFormField.table,
            field: CycleField.DeductionsTable,
            config: {
                table: {
                    form: true,
                    enableEdit: false,
                    enableHeader: false,
                    enableActions: false,
                    container: { padding: 0 },
                    classNameContainer: 'condensed-rows',
                    tableStyles: { tableLayout: 'initial' },
                    actionContentStyles: { justifyContent: 'center' },
                    headerRowFields: rowFields.map((field) => field.field),
                    headerRowLabels: rowFields.map((field) => field.label),
                    headerMinWidth: [250, 140, 130, 120, 150, 160, 100, 100, 100, 110, 150, 150, 130, 180],
                    dataKey: 'id', // UI Component Bug (Editable table field) - accesing directly "id" instead of using dataKey prop
                },
            },
        },
    ]);

    const fieldsRef = React.useRef(fields);

    return {
        fieldsRef,
        setFields,
        rowFields,
    };
};
