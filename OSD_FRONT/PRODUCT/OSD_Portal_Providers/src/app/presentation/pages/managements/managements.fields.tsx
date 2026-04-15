import React, { useContext, useRef, useState } from 'react';
import { DateField, DropdownFields, IconFamily, IFormField, TypeFormField } from 'shared-types';
import { ContractField, GroupAction, ManagementData, ManagementField } from 'shared-types-product';
import {
    dateRangeValidation,
    DictionaryContext,
    IconComponent,
    TextEllipsisComponent,
    truncateText,
} from 'ui-components';

export const useManagementFieldsHook = (props: any) => {
    const { getCatalogsData, getUsersByGroup } = props;
    const { getLabelLanguage } = useContext(DictionaryContext);

    const {
        providerHint,
        providerLabel,
        providerPlaceholder,
        specialtyHint,
        specialtyLabel,
        specialtyPlaceholder,
        referenceHint,
        referenceLabel,
        referencePlaceholder,
        selectedGroupLabel,
        selectedGroupPlaceholder,
    } = getLabelLanguage('providers.managements');

    const {
        nameLabel,
        groupLabel,
        groupNameHint,
        groupNameLabel,
        groupNamePlaceholder,
        notesHint,
        notesLabel,
        notesPlaceholder,
        userHint,
        userLabel,
        userPlaceholder,
        contractLabel,
        typeLabel,
        frequencyLabel,
        compensationLabel,
        statusLabel,
    } = getLabelLanguage('providers.common');

    const { startDateLabel, startDateHint, startDatePlaceholder, endDateLabel, endDateHint, endDatePlaceholder } =
        getLabelLanguage('uiComponents.calendar');

    const customDateValidation = (field: IFormField) => {
        return dateRangeValidation(field, fieldsRef.current, getLabelLanguage, false, false);
    };

    const [fields, setFields] = useState<IFormField[]>([
        {
            value: null,
            active: true,
            required: true,
            hint: groupNameHint,
            label: groupNameLabel,
            type: TypeFormField.input,
            field: ManagementField.Group,
            placeholder: groupNamePlaceholder,
            config: {
                input: {
                    autocomplete: true,
                    autocompleteItems: [],
                },
            },
        },
        {
            value: null,
            active: true,
            required: true,
            hint: providerHint,
            label: providerLabel,
            type: TypeFormField.dropdown,
            field: ManagementField.Type,
            placeholder: providerPlaceholder,
            config: {
                dropdown: {
                    dataKey: 'idDetail',
                    optionLabel: 'code', // Wrong in DB, should be 'value'
                    optionValue: 'idDetail',
                    onRetryRequest: getCatalogsData,
                },
            },
        },
        {
            value: null,
            active: true,
            required: true,
            hint: specialtyHint,
            label: specialtyLabel,
            type: TypeFormField.dropdown,
            field: ManagementField.Specialty,
            placeholder: specialtyPlaceholder,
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
            hint: referenceHint,
            label: referenceLabel,
            type: TypeFormField.input,
            field: ManagementField.Reference,
            placeholder: referencePlaceholder,
        },
        {
            value: null,
            active: true,
            hint: notesHint,
            label: notesLabel,
            type: TypeFormField.input,
            field: ManagementField.Notes,
            placeholder: notesPlaceholder,
            config: {
                input: {
                    isTextArea: true,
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
            },
        },
        {
            value: null,
            active: true,
            hint: userHint,
            label: userLabel,
            type: TypeFormField.dropdown,
            field: ManagementField.IdUser,
            placeholder: userPlaceholder,
            config: {
                dropdown: {
                    enableFilter: true,
                    dataKey: DropdownFields.Id,
                    optionValue: DropdownFields.Id,
                    optionLabel: DropdownFields.Name,
                    onRetryRequest: getUsersByGroup,
                },
            },
        },
        {
            value: null,
            active: false,
            label: selectedGroupLabel,
            type: TypeFormField.dropdown,
            field: ManagementField.SelectedGroup,
            placeholder: selectedGroupPlaceholder,
            config: {
                dropdown: {},
            },
        },
        {
            value: null,
            active: true,
            type: TypeFormField.table,
            field: ManagementField.SelectedItems,
            extraData: {},
            config: {
                table: {
                    enableView: false,
                    enableEdit: false,
                    enableSearch: false,
                    enableHeader: false,
                    enableActions: false,
                    dataKey: ManagementField.Id,
                    className: 'unstyle-data-table',
                    classNameContainer: 'mainContainer',
                    headerRowLabels: [nameLabel, groupLabel],
                    headerRowFields: [ManagementField.FullName, ManagementField.Group],
                    container: {
                        display: 'grid',
                        padding: 0,
                    },
                    moreActionItems: [
                        {
                            code: GroupAction.Add,
                            name: 'Add Group',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name="FiPlus" />,
                                className: `btn-secondary btn-icon`,
                                action: () => {},
                            },
                        },
                        {
                            code: GroupAction.Edit,
                            name: 'Edit Group',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name="FiEdit2" />,
                                className: `btn-secondary btn-icon`,
                            },
                        },
                        {
                            code: GroupAction.Ungroup,
                            name: 'Ungroup',
                            extraData: {
                                icon: <IconComponent family={IconFamily.feather} name="FiXSquare" />,
                                className: `btn-secondary btn-icon`,
                            },
                        },
                    ],
                    renderBodyValue: (data: ManagementData, field: any) => {
                        const value = data[field] ?? '-';
                        return <TextEllipsisComponent rawText={value} text={truncateText(value)} numberLines={1} />;
                    },
                },
            },
        },
        {
            value: null,
            active: false,
            field: ManagementField.Contracts,
            type: TypeFormField.table,
            extraData: {},
            config: {
                table: {
                    headerRowFields: [
                        ContractField.Description,
                        ContractField.Type,
                        ContractField.Frequency,
                        ContractField.Compensation,
                        ContractField.Status,
                    ],
                    headerRowLabels: [contractLabel, typeLabel, frequencyLabel, compensationLabel, statusLabel],
                    enableActions: false,
                    enableSearch: false,
                    enableView: false,
                    dataKey: ContractField.Id,
                    headerMinWidth: [100, 75, 100, 135, 75],
                    classNameContainer: 'mainContainer',
                    className: 'datatable-providers unstyle-data-table',
                    container: {
                        display: 'grid',
                        padding: 0,
                    },
                },
            },
        },
    ]);
    const fieldsRef = useRef<IFormField[]>([]);
    fieldsRef.current = fields;

    return {
        fieldsRef,
        setFields,
    };
};
