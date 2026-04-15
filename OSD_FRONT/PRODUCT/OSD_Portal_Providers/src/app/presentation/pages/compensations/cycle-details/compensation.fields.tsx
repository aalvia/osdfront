import React, { useContext, useRef, useState } from 'react';
import { FieldValidationType, IFormField, InputIconPosition, InputNumberMode, TypeFormField } from 'shared-types';
import { CompensationField, CompensationsDownloadField } from 'shared-types-product';
import { DictionaryContext } from 'ui-components';

export const useCompensationFieldsHook = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const {
        deductionsLabel,
        adminNotesLabel,
        adminNotesHint,
        providerNotesLabel,
        compensationColumnsLabel,
        detailsColumnsLabel,
        columnsMultiselectPlaceholder,
        columnsMultiselectHint,
        selectedColumnsLabel,
        closeDateLabel,
    } = getLabelLanguage('providers.compensations');
    const { dateHint, datePlaceholder } = getLabelLanguage('uiComponents.calendar');

    const [editCompFields, setEditCompFields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            readonly: true,
            label: deductionsLabel,
            type: TypeFormField.input,
            field: CompensationField.Deductions,
            validationType: FieldValidationType.decimal,
            config: {
                input: {
                    isNumber: true,
                    currency: 'USD',
                    locale: 'en-US',
                    minFractionDigits: 2,
                    maxFractionDigits: 2,
                    enableIconInput: true,
                    mode: InputNumberMode.currency,
                    iconPosition: InputIconPosition.right,
                },
            },
        },
        {
            value: null,
            active: true,
            hint: adminNotesHint,
            label: adminNotesLabel,
            type: TypeFormField.input,
            field: CompensationField.AdminNotes,
            config: {
                input: {
                    rows: 5,
                    isTextArea: true,
                },
            },
        },
        {
            value: null,
            active: true,
            readonly: true,
            label: providerNotesLabel,
            type: TypeFormField.input,
            field: CompensationField.ProviderNotes,
            config: {
                input: {
                    rows: 5,
                    isTextArea: true,
                },
            },
        },
    ]);

    const editCompFieldsRef = useRef<IFormField[]>(editCompFields);

    const [downloadCompFields, setDownloadCompFields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            required: true,
            hint: columnsMultiselectHint,
            label: compensationColumnsLabel,
            placeholder: columnsMultiselectPlaceholder,
            type: TypeFormField.multiselect,
            field: CompensationsDownloadField.CompensationColumns,
            config: {
                multiselect: {
                    dataKey: 'code',
                    display: 'comma',
                    maxSelectedLabels: 6,
                    virtualScrollEnabled: false,
                    selectedItemsLabel: selectedColumnsLabel,
                },
            },
        },
        {
            value: null,
            active: true,
            label: detailsColumnsLabel,
            placeholder: columnsMultiselectPlaceholder,
            type: TypeFormField.multiselect,
            field: CompensationsDownloadField.DetailsColumns,
            config: {
                multiselect: {
                    dataKey: 'code',
                    display: 'comma',
                    maxSelectedLabels: 6,
                    virtualScrollEnabled: false,
                    selectedItemsLabel: selectedColumnsLabel,
                },
            },
        },
    ]);

    const downloadCompFieldsRef = useRef<IFormField[]>(downloadCompFields);

    const [closeCompFields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            required: true,
            hint: dateHint,
            label: closeDateLabel ?? 'Close Date',
            type: TypeFormField.calendar,
            field: CompensationField.ClosedAt,
            placeholder: datePlaceholder,
            config: {
                calendar: {
                    dateFormat: 'mm/dd/yy',
                },
            },
        },
    ]);

    const closeCompFieldsRef = useRef(closeCompFields);

    return {
        editCompFields,
        setEditCompFields,
        editCompFieldsRef,
        downloadCompFields,
        downloadCompFieldsRef,
        setDownloadCompFields,
        closeCompFieldsRef,
    };
};
