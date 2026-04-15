import { consoleLog, getUUIDKeys } from 'library-generic';
import _ from 'lodash';
import {
    CatalogData,
    DynamicForm,
    ElementIteration,
    FormResult,
    IFormField,
    InputChangeValueProps,
    InputModeChange,
    InputNumberMode,
    TypeFormField,
} from 'shared-types';

import { getIndexField, stringToDate, validateFieldValue } from './';

const DEFAULT_FIELDS_DATA_FILL = [TypeFormField.dropdown, TypeFormField.multiselect];

export const getStatusForm = (form: IFormField[]) => {
    let valid = false;
    const errors = form.filter((field) => field?.active && !field?.valid && field?.required);
    if (errors?.length === 0) {
        valid = true;
    }
    return valid;
};

export const changeStatusForm = (form: IFormField[]) => {
    const auxForm = [...form];
    auxForm.forEach((field) => {
        if (field.required && field?.active && !field.valid) {
            field.dirty = true;
        }
    });
    return auxForm;
};

const getDataTable = (field: IFormField) => {
    if (field?.config?.table?.form) {
        return [...field.value].map((item) => ({
            id: item?.id,
            ...getDataObjectForm(item.fields),
        }));
    } else {
        return [...field.value];
    }
};

export const getDataObjectForm = (form: IFormField[], onlyActive = false) => {
    let body: any = {};
    const arrayFields = onlyActive ? form.filter((f) => f.active) : form;
    for (const field of arrayFields) {
        switch (field.type) {
            case TypeFormField.dropdown:
                if (typeof field.value === 'string') {
                    body[field.field] = field.value;
                } else {
                    body[field.field] = { ...field.value };
                }
                break;
            case TypeFormField.multiselect:
                body[field.field] = [...field.value];
                break;
            case TypeFormField.checkBox:
                body[field.field] = [...field.value];
                break;
            case TypeFormField.dropdownCheckBox:
                body[field.field] = [...field.value];
                break;
            case TypeFormField.button:
                body[field.field] = { ...field.value };
                break;
            case TypeFormField.table:
                body[field.field] = getDataTable(field);
                break;
            default:
                body[field.field] = field.value;
                break;
        }
    }
    return body;
};

export const getFieldsetForm = (form: IFormField[]) => {
    let fieldset = [];
    const fields = form.filter((field) => field.fieldset && field.active);
    if (fields.length > 0) {
        fields.forEach((field) => {
            if (!fieldset.some((item) => item.code === field?.fieldset?.code)) {
                fieldset.push(field?.fieldset);
            }
        });
    }
    return fieldset;
};

export const getFieldsetGroup = (form: IFormField[]) => {
    let group = [];
    const fields = form.filter((field) => field.group && field.active);
    if (fields.length > 0) {
        fields.forEach((field) => {
            if (!group.some((item) => item.code === field?.group?.code)) {
                group.push(field?.group);
            }
        });
    }
    return group;
};

export const handlerSubmitForm = (form: IFormField[], onlyActive = false) => {
    const valid = getStatusForm(form);
    let auxData: FormResult = {
        raw: [],
        data: null,
        valid,
    };
    if (valid) {
        auxData.raw = [...form];
        auxData.data = getDataObjectForm(form, onlyActive);
    } else {
        auxData.raw = changeStatusForm(form);
    }
    return auxData;
};

export const resetForm = (form: IFormField[], clearExtraData = false) => {
    const auxFields = [...form];
    auxFields.forEach((field) => {
        if (field.active) {
            if (field?.extraData?.data && Array.isArray(field?.extraData?.data) && clearExtraData) {
                field.extraData.data = null;
            }
            field.dirty = false;
            field.valid = false;
            switch (field.type) {
                case TypeFormField.dropdown:
                    field.value = null;
                    break;
                case TypeFormField.table:
                    field.extraData['data'] = [];
                    break;
                case TypeFormField.inputChip:
                    field.value = [];
                    field.extraData['data'] = [];
                    break;
                case TypeFormField.checkBox:
                case TypeFormField.file:
                case TypeFormField.multiselect:
                    field.value = [];
                    break;
                default:
                    field.value = null;
                    break;
            }
        }
    });
    return auxFields;
};

export const onChangeInput = (
    value: InputChangeValueProps,
    auxFields: IFormField[],
    callback: (fields: IFormField[]) => void
) => {
    const indexField = getIndexField(auxFields, value.field.field);
    auxFields[indexField] = { ...value.field };
    if (value?.equalField?.field) {
        const indexEqualField = getIndexField(auxFields, value.equalField.field);
        auxFields[indexEqualField] = { ...value.equalField };
    }
    callback?.(auxFields);
};

export const onChangeSelect = (field: IFormField, form: IFormField[], callback: (fields: IFormField[]) => void) => {
    const auxFields = [...form];
    const indexField = getIndexField(auxFields, field.field);
    auxFields[indexField] = { ...field };
    callback?.(auxFields);
};

export const onChangeCheckboxTable = (
    field: IFormField,
    data: any,
    column: string,
    form: IFormField[],
    callback: (fields: IFormField[]) => void
) => {
    const auxFields = [...form];
    const indexField = getIndexField(auxFields, field.field);
    const id = field.config.table.idRow;
    field.extraData = {
        data: field.extraData.data.map((item) => ({
            ...item,
            [column]: data[id] === item[id] ? !item[column] : item[column],
        })),
    };
    field.value = field?.extraData?.data ?? [];
    auxFields[indexField] = { ...field };
    callback?.(auxFields);
};

export const parseDynamicForm = (data: FormResult) => {
    return getUUIDKeys(data.data).map((i) => {
        const index = getIndexField(data.raw, i);
        const embedded = !!data.raw?.[index]?.extraData?.embedded;
        return {
            formType: data.raw[index].field,
            embedded,
            fields: embedded
                ? []
                : [...data.data[i]].map((field) => {
                      const auxField = {
                          ...field,
                          type: field.extraData.type,
                          validationType: field.extraData.validationType,
                      };
                      delete auxField?.extraData;
                      return auxField;
                  }),
        };
    }) as DynamicForm[];
};

export const strategyFillForm = (
    form: IFormField[],
    field: Record<string, any>,
    data: Record<string, ElementIteration[]>,
    defaultFieldsData: TypeFormField[] = DEFAULT_FIELDS_DATA_FILL
) => {
    const setValidDirty = (value: any, condition?: boolean) => {
        const valid = condition ?? !!value;
        return { value, valid, dirty: valid };
    };

    const getDefaultValue = (isNumber: boolean, value: any) => {
        if (isNumber) {
            return typeof value === 'number' ? value : 12;
        }
        return typeof value === 'string' ? value : '';
    };

    const defaultStrategy = (f: IFormField): IFormField => {
        const value = field?.[f.field] ?? null;
        return { ...f, ...setValidDirty(value) };
    };

    const strategies: Record<string, (f: IFormField) => IFormField> = {
        [TypeFormField.checkBox]: (f) => {
            const value = field?.[f.field] ? f.extraData.data : [];
            return { ...f, ...setValidDirty(value, value?.length > 0) };
        },
        [TypeFormField.input]: (f) => {
            const isNumber = f?.config?.input?.isNumber;
            const defaultValue = getDefaultValue(isNumber, f?.value);
            const value = field?.[f.field] ?? defaultValue;
            return isNumber ? { ...f, value } : { ...f, ...setValidDirty(value) };
        },
        [TypeFormField.date]: (f) => {
            const value = field?.[f.field] ? stringToDate(field[f.field], 'YYYY-MM-DD') : '';
            return { ...f, ...setValidDirty(value) };
        },
    };

    return form.map((f) => {
        if (defaultFieldsData.includes(f.type)) {
            const value =
                data?.[f.field]?.find?.((i: any) => i?.code === field?.[f.field] || i.name === field?.[f.field]) ?? null;
            return { ...f, ...setValidDirty(value, !!value?.code) };
        }
        return (strategies[f.type] ?? defaultStrategy)(f);
    });
};

export const mapFieldConfig = (form: IFormField[]) => {
    return form.map((item) => {
        const { type, ...rest } = item;
        const configEntries = Object.entries(rest).filter(([key]) => key.startsWith('config'));
        const configObj: Partial<IFormField> = {};
        const regex = /^config([A-Z][a-z]+)(.+)$/;
        configEntries.forEach(([key, value]) => {
            const match = regex.exec(key);
            if (match) {
                const [, subType, subKey] = match;
                const subTypeLower = subType.charAt(0).toLowerCase() + subType.slice(1);
                const subKeyLower = subKey.charAt(0).toLowerCase() + subKey.slice(1);
                _.set(configObj, [subTypeLower, subKeyLower], value);
            }
        });
        return {
            ..._.omit(
                item,
                configEntries.map(([k]) => k)
            ),
            config: {
                [type]: configObj[type] || {},
            },
        } as IFormField;
    });
};

export const normalizeClientValue = (value: any, type: TypeFormField) => {
    if (type === TypeFormField.multiselect) {
        if (!value) return [];
        return Array.isArray(value) ? value : [value];
    }
    if (type === TypeFormField.dropdown) {
        if (!value) return null;
        return Array.isArray(value) ? (value[0] ?? null) : value;
    }
    return value;
};

export const assignExtraData = (fields: any[], dataMap: Record<number, any>) => {
    for (const [index, data] of Object.entries(dataMap)) {
        const idx = Number(index);
        fields[idx] = {
            ...fields[idx],
            extraData: { ...fields[idx].extraData, data },
        };
    }
};

const fillCheckbox = (field: IFormField, data: any, mappingRules: Record<string, ElementIteration>) => {
    if (typeof data[field.field] === 'string') {
        field = fillDropdownField(field, data, mappingRules);
        field.value = [field.value];
        return field;
    }
    field.value = data[field.field] ? field.extraData.data : [];
    field.valid = field.value.length > 0;
    return field;
};

export const fillFieldValue = (field: any, data: any, mappingRules?: Record<string, ElementIteration>) => {
    let newField = { ...field, dirty: true };
    switch (field.type) {
        case TypeFormField.calendar:
            newField.value = data?.[field.field] ? stringToDate(data?.[field.field], 'YYYY-MM-DD') : field.value;
            newField.valid = !!newField.value;
            break;
        case TypeFormField.input:
            newField.value = data[field.field] ?? field.value;
            newField.valid = validateFieldValue(newField.validationType, newField.value);
            newField = validateNumber(newField);
            newField = validateLength(newField);
            break;
        case TypeFormField.checkBox:
            return fillCheckbox(newField, data, mappingRules);
        case TypeFormField.dropdown:
        case TypeFormField.multiselect:
            return fillDropdownField(newField, data, mappingRules);
        case TypeFormField.inputChip:
            newField.value = data[field.field];
            newField.valid = newField?.value?.length > 0;
            break;
        default:
            newField.value = data[field.field];
            break;
    }
    return newField;
};

export const fillDropdownField = (
    field: any,
    data: Record<string, any>,
    mappingRules?: Record<string, ElementIteration>
) => {
    const dataList = field?.extraData?.data ?? [];
    const rule = mappingRules?.[field.field];
    const key = rule?.code ?? field.field;
    let item = null;
    let valid = false;
    let value = null;
    if (Array.isArray(data?.[key])) {
        item = dataList.filter((i: any) =>
            data?.[key]?.some((j) => {
                let exist = j === i?.code;
                if (j?.[field.field]) {
                    exist = j?.[field.field] === i?.code;
                }
                return exist;
            })
        );
        valid = item?.length > 0;
        value = item.map((element) => ({ code: element.code, name: element.name }));
    } else {
        value = dataList.find((i: any) => i?.code === data?.[key]);
        valid = Boolean(value);
    }
    return { ...field, value, valid };
};

export const fillFields = (
    fields: IFormField[],
    data: Record<string, any>,
    mappingRules?: Record<string, ElementIteration>
) => {
    for (let idx = 0; idx < fields.length; idx++) {
        const field = fields[idx];
        if (!field.active) continue;
        const updatedField = fillFieldValue(field, data, mappingRules);
        fields[idx] = updatedField;
    }
};

export const validateNumber = (field: IFormField) => {
    const min = field?.config?.input?.min ?? 0;
    const max = field?.config?.input?.max ?? Infinity;
    if (field?.config?.input?.isNumber) field.valid = typeof field.value === 'number';
    if (typeof field.value === 'number' && typeof min === 'number') {
        field.valid = field.value >= min && field.value <= max;
        field.hint = `Min: ${min}, Max: ${max}`;
    }
    return field;
};

export const validateLength = (field: IFormField) => {
    const minLength = field?.config?.input?.minLength ?? 0;
    const maxLength = field?.config?.input?.maxLength ?? Infinity;
    if (`${field.value}`.length < minLength || `${field.value}`.length > maxLength) {
        field.valid = false;
        field.hint = `Min: ${minLength}, Max: ${maxLength}`;
    }
    return field;
};

export const getCatalogDetail = (idDetail: string, catalog: CatalogData[]) => {
    return catalog.find((item) => item.idDetail === idDetail);
};

export const changeInputNumberMode = (
    fields: IFormField[],
    field: string,
    dataType: Record<string, string>,
    prevValue: number = Infinity
): IFormField[] => {
    const index = getIndexField(fields, field);
    if (index === -1) return fields;
    const updatedFields = [...fields];
    const [mode = InputModeChange.count] = Object.keys(dataType) as InputModeChange[];

    const baseInputConfig = {
        ...fields[index]?.config?.input,
        minFractionDigits: 2,
        maxFractionDigits: 2,
    };

    const inputConfigByMode: Record<InputModeChange, Partial<typeof baseInputConfig>> = {
        [InputModeChange.percentage]: {
            currency: undefined,
            mode: InputNumberMode.decimal,
            suffix: '%',
            locale: undefined,
            max: prevValue === Infinity ? 100 : prevValue,
        },
        [InputModeChange.currency]: {
            currency: 'USD',
            mode: InputNumberMode.currency,
            suffix: undefined,
            max: prevValue,
        },
        [InputModeChange.count]: {
            currency: undefined,
            mode: InputNumberMode.decimal,
            suffix: undefined,
            max: prevValue,
            minFractionDigits: 0,
            maxFractionDigits: 0,
        },
    };

    updatedFields[index] = {
        ...updatedFields[index],
        label: dataType[mode],
        config: {
            ...updatedFields[index].config,
            input: {
                ...baseInputConfig,
                ...(inputConfigByMode[mode] ?? inputConfigByMode[InputModeChange.count]),
            },
        },
    };

    return updatedFields;
};

export const getFileExtension = (fileName: string) => {
    const lastDotIndex = fileName.lastIndexOf('.');

    if (lastDotIndex === -1) {
        return '';
    }

    return fileName.substring(lastDotIndex + 1);
};

export const getFileSubstring = (value: string, search = '.', index = 1): string => {
    const parts = value.split(search);
    return parts.length > 1 ? parts[parts.length - index] : 'unknown';
};
