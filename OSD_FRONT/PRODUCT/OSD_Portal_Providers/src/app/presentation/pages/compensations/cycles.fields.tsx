import { Message } from 'primereact/message';
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    DateField,
    DropdownFields,
    FieldValidationType,
    IFormField,
    InputNumberMode,
    TypeFormField,
} from 'shared-types';
import { CatalogKey, CycleField } from 'shared-types-product';
import { dateRangeValidation, DictionaryContext, getFieldValue, getIndexField } from 'ui-components';

export const useCyclesFieldsHook = (props) => {
    const { catalogs, filteredClient, getProviderGroups, getCatalogs, getGroupTypeCycle } = props;
    const { getLabelLanguage } = useContext(DictionaryContext);

    const {
        cycleTypesLabel,
        cycleTypesHint,
        cycleTypesPlaceholder,
        selectedTypesLabel,
        providerGroupsLabel,
        providerGroupsHint,
        providerGroupsPlaceholder,
        selectedProviderGroupsLabel,
        payrollLabel,
        payrollHint,
        payrollPlaceholder,
        calculationTypeLabel,
        calculationTypeHint,
        calculationTypePlaceholder,
        paidToDateAmountLabel,
        paidToDateAmountHint,
        messageDefaultCalculationRules,
        rangeTypeHint,
        rangeTypeLabel,
        rangeTypePlaceholder,
    } = getLabelLanguage('providers.compensations');
    const { descriptionHint, descriptionLabel, descriptionPlaceholder, amountPlaceholder } =
        getLabelLanguage('providers.common');
    const { startDateHint, startDateLabel, startDatePlaceholder, endDateHint, endDateLabel, endDatePlaceholder } =
        getLabelLanguage('uiComponents.calendar');

    const renderAlertMessage = useCallback(() => {
        return <Message className="form-info-message" text={messageDefaultCalculationRules} />;
    }, [messageDefaultCalculationRules]);

    const customDateValidation = (field: IFormField) => {
        return dateRangeValidation(field, fieldsRef.current, getLabelLanguage);
    };

    const [fields, setFields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            required: true,
            hint: descriptionHint,
            label: descriptionLabel,
            type: TypeFormField.input,
            field: CycleField.Description,
            placeholder: descriptionPlaceholder,
        },
        {
            value: null,
            active: true,
            required: true,
            hint: cycleTypesHint,
            label: cycleTypesLabel,
            field: CycleField.Types,
            type: TypeFormField.multiselect,
            placeholder: cycleTypesPlaceholder,
            config: {
                multiselect: {
                    enableFilter: true,
                    dataKey: 'idDetail',
                    optionLabel: 'code',
                    optionValue: 'idDetail',
                    scrollHeight: '300px',
                    optionGroupLabel: 'code',
                    virtualScrollEnabled: false,
                    optionGroupChildren: 'options',
                    onRetryRequest: getGroupTypeCycle,
                    selectedItemsLabel: selectedTypesLabel,
                },
            },
        },
        {
            value: null,
            active: true,
            required: true,
            hint: payrollHint,
            label: payrollLabel,
            type: TypeFormField.dropdown,
            field: CycleField.PayrollType,
            placeholder: payrollPlaceholder,
            config: {
                dropdown: {
                    dataKey: 'idDetail',
                    optionLabel: 'value',
                    optionValue: 'idDetail',
                    onRetryRequest: getCatalogs,
                },
            },
        },
        {
            value: null,
            hint: calculationTypeHint,
            label: calculationTypeLabel,
            type: TypeFormField.dropdown,
            field: CycleField.CalculationType,
            placeholder: calculationTypePlaceholder,
            config: {
                dropdown: {
                    dataKey: 'idDetail',
                    optionLabel: 'value',
                    optionValue: 'idDetail',
                    onRetryRequest: getCatalogs,
                },
            },
        },
        {
            value: null,
            type: TypeFormField.custom,
            field: CycleField.AlertMessage,
            renderComponent: renderAlertMessage,
        },
        {
            value: null,
            hint: paidToDateAmountHint,
            label: paidToDateAmountLabel,
            type: TypeFormField.input,
            field: CycleField.PaidToDate,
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
            hint: rangeTypeHint,
            label: rangeTypeLabel,
            type: TypeFormField.dropdown,
            field: CycleField.RangeType,
            placeholder: rangeTypePlaceholder,
            config: {
                dropdown: {
                    clearable: false,
                    dataKey: 'idDetail',
                    optionLabel: 'value',
                    optionValue: 'idDetail',
                    onRetryRequest: getCatalogs,
                },
            },
        },
        {
            value: null,
            active: true,
            required: true,
            hint: startDateHint,
            label: startDateLabel,
            type: TypeFormField.calendar,
            field: DateField.StartDate,
            placeholder: startDatePlaceholder,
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
            hint: endDateHint,
            label: endDateLabel,
            type: TypeFormField.calendar,
            field: DateField.EndDate,
            placeholder: endDatePlaceholder,
            config: {
                calendar: {
                    dateFormat: 'mm/dd/yy',
                },
            },
        },
        {
            value: [],
            active: true,
            required: true,
            hint: providerGroupsHint,
            label: providerGroupsLabel,
            field: CycleField.ProviderGroups,
            type: TypeFormField.multiselect,
            placeholder: providerGroupsPlaceholder,
            config: {
                multiselect: {
                    enableFilter: true,
                    scrollHeight: '300px',
                    virtualScrollEnabled: false,
                    dataKey: DropdownFields.Id,
                    optionValue: DropdownFields.Id,
                    optionLabel: DropdownFields.Name,
                    optionGroupLabel: DropdownFields.Name,
                    optionGroupChildren: DropdownFields.Options,
                    selectedItemsLabel: selectedProviderGroupsLabel,
                },
            },
        },
    ]);

    const fieldsRef = useRef<IFormField[]>([]);
    fieldsRef.current = fields;

    const indexPayrollType = getIndexField(fieldsRef.current, CycleField.PayrollType);
    const indexCalculationType = getIndexField(fieldsRef.current, CycleField.CalculationType);
    const indexRangeType = getIndexField(fieldsRef.current, CycleField.RangeType);
    const indexProviderGroups = getIndexField(fieldsRef.current, CycleField.ProviderGroups);

    const selectedStartDate = getFieldValue(fieldsRef.current, DateField.StartDate);
    const selectedEndDate = getFieldValue(fieldsRef.current, DateField.EndDate);
    const selectedTypes = getFieldValue(fieldsRef.current, CycleField.Types);

    const selectedPayrollType = useMemo(() => {
        const catalog = catalogs[CatalogKey.payroll] ?? [];
        if (catalog.length === 0) return null;
        const payrollTypeValue = getFieldValue(fieldsRef.current, CycleField.PayrollType);
        return catalog.find((p) => p.idDetail === payrollTypeValue);
    }, [fields[indexPayrollType].value, catalogs]);

    const selectedCalculationType = useMemo(() => {
        const catalog = catalogs[CatalogKey.payrollCalculationType] ?? [];
        if (catalog.length === 0) return null;
        const calculationTypeValue = getFieldValue(fieldsRef.current, CycleField.CalculationType);
        return catalog.find((p) => p.idDetail === calculationTypeValue);
    }, [fields[indexCalculationType].value, catalogs]);

    const selectedRangeType = useMemo(() => {
        const catalog = catalogs[CatalogKey.cycleTypesForTrueUp] ?? [];
        if (catalog.length === 0) return null;
        const rangeTypeValue = getFieldValue(fieldsRef.current, CycleField.RangeType);
        return catalog.find((p) => p.idDetail === rangeTypeValue);
    }, [fields[indexRangeType].value, catalogs]);

    useEffect(() => {
        // Set onRetryRequest when enabled and on params change
        if (!fieldsRef.current[indexProviderGroups].active || fieldsRef.current[indexProviderGroups].disabled) return;
        fieldsRef.current[indexProviderGroups].config.multiselect.onRetryRequest = getProviderGroups;
    }, [
        filteredClient,
        selectedStartDate,
        selectedEndDate,
        selectedTypes,
        selectedPayrollType,
        selectedRangeType,
        fieldsRef.current[indexProviderGroups].active,
        fieldsRef.current[indexProviderGroups].disabled,
    ]);

    return {
        setFields,
        fieldsRef,
        filteredClient,
        selectedStartDate,
        selectedEndDate,
        selectedTypes,
        selectedRangeType,
        selectedPayrollType,
        selectedCalculationType,
        customDateValidation,
    };
};
