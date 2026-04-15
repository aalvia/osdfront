import { FilterMatchMode } from 'primereact/api';
import { AutoComplete } from 'primereact/autocomplete';
import { DataTableFilterMeta } from 'primereact/datatable';
import { InputIcon } from 'primereact/inputicon';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Password } from 'primereact/password';
import { ProgressSpinner } from 'primereact/progressspinner';
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    FieldValidationType,
    IconFamily,
    IFormField,
    InputIconPosition,
    InputNumberMode,
    InputTextComponentProps,
} from 'shared-types';
import {
    capitalizeText,
    getErrorMessageRegularExpression,
    validateFieldValue,
    validateLength,
    validateNumber,
} from '../../../../../application';
import { colors } from '../../../../../domain';
import { DictionaryContext } from '../../../../providers';
import { IconComponent } from '../../icon';

export const useInputTextHook = (props: InputTextComponentProps) => {
    const { field, equalField, onChangeValue } = { ...props };

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { config } = { ...field };

    const { input = {} } = { ...config };

    const {
        minLength = 0,
        maxLength = Infinity,
        isSearch,
        enableIconInput,
        iconPosition = InputIconPosition.left,
        icon = <IconComponent family={IconFamily.ion5} name="IoHelpOutline" container={{ padding: 0 }} />,
        timeOutSearch = 0,
        enableCapitalize = false,
    } = input;

    const inputProps = (({
        prefix = '',
        suffix = '',
        locale = '',
        mode = InputNumberMode.decimal,
        currency,
        currencyDisplay,
        useGrouping = false,
        minFractionDigits = 0,
        maxFractionDigits = 0,
        min,
        max = Infinity,
        autoResize = true,
        rows = 1,
        toggleMask = true,
    }) => ({
        prefix,
        suffix,
        mode,
        currency,
        locale,
        currencyDisplay,
        useGrouping,
        minFractionDigits,
        maxFractionDigits,
        min,
        max,
        autoResize,
        rows,
        toggleMask,
    }))(input);

    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    const [inputField, setInputField] = useState<IFormField>(null);
    const inputFieldRef = useRef<IFormField>(null);
    inputFieldRef.current = inputField;

    const [inputEqualField, setInputEqualField] = useState<IFormField>(null);
    const inputEqualFieldRef = useRef<IFormField>(null);
    inputEqualFieldRef.current = inputEqualField;

    const [filters, setFilters] = useState<DataTableFilterMeta>({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });
    const filtersRef = useRef<DataTableFilterMeta>({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });
    filtersRef.current = filters;

    const [searchTimeOut, setSearchTimeOut] = useState(500);

    const [handlerSearch, setHandlerSearch] = useState<NodeJS.Timeout>(null);

    const [filteredItems, setFilteredItems] = useState([]);

    useEffect(() => {
        setInputField({ ...field });
    }, [field, field?.value]);

    useEffect(() => {
        if (equalField?.field) setInputEqualField({ ...equalField });
    }, [equalField]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [inputFieldRef?.current?.value, textareaRef.current]);

    useEffect(() => {
        const nextSearchTimeOut = getPropTimeOut();
        setSearchTimeOut(nextSearchTimeOut);
        return () => {
            clearTimeout(handlerSearch);
        };
    }, [timeOutSearch]);

    const getPropTimeOut = () => {
        return typeof timeOutSearch === 'number' ? timeOutSearch * 1000 : 1000;
    };

    const onChangeFilterValue = (auxInputField: IFormField) => {
        if (isSearch) {
            auxInputField.config = {
                ...config,
                input: {
                    ...input,
                    loading: true,
                },
            };
            auxInputField.extraData = {
                filters: {
                    global: { value: auxInputField.value, matchMode: FilterMatchMode.CONTAINS },
                },
            };
        }
        return auxInputField;
    };

    const validateEquals = useCallback(
        (auxInputField: IFormField, value: any) => {
            let auxEqualField = { ...inputEqualFieldRef.current };
            if (!auxEqualField.dirty) return { auxInputField, auxEqualField };
            const isPasswordValid = auxEqualField.value === value;
            auxInputField.valid = isPasswordValid;
            auxInputField.hint = getLabelLanguage(
                getErrorMessageRegularExpression(auxInputField?.config?.input?.validationTypeEquals)
            );
            auxEqualField.dirty = true;
            auxEqualField.valid = isPasswordValid;
            auxEqualField.hint = getLabelLanguage(
                getErrorMessageRegularExpression(auxEqualField?.config?.input?.validationTypeEquals)
            );
            if (auxEqualField?.customValidation) {
                auxEqualField = auxEqualField.customValidation(auxEqualField);
            }

            setInputEqualField(auxEqualField);
            return {
                auxInputField,
                auxEqualField,
            };
        },
        [inputFieldRef?.current, inputEqualFieldRef?.current]
    );

    const onChange = useCallback(
        (value: any) => {
            switch (typeof value) {
                case 'string':
                    value = value.trimStart?.().substring(0, maxLength || value.length);
                    break;
                case 'number':
                    break;
                default:
                    break;
            }

            let auxInputField = { ...inputFieldRef.current };
            if (auxInputField?.config?.input?.isPassword) value = value?.trim?.();
            if (auxInputField?.validationType === FieldValidationType.emailFormat) value = value.replace(/\s+/g, '').trim();
            if (
                !auxInputField?.config?.input?.isNumber &&
                enableCapitalize &&
                !auxInputField?.config?.input?.isPassword &&
                auxInputField?.validationType !== FieldValidationType.emailFormat
            ) {
                value = capitalizeText(value);
            }

            const valid = validateFieldValue(auxInputField.validationType, value);
            auxInputField.value = value;
            auxInputField.dirty = true;
            auxInputField.valid = valid;
            const auxValidationType = value ? auxInputField.validationType : FieldValidationType.none;
            auxInputField.hint = getLabelLanguage(getErrorMessageRegularExpression(auxValidationType));

            auxInputField = validateNumber(auxInputField);
            auxInputField = validateLength(auxInputField);
            let auxEqualField = undefined;
            if (auxInputField?.config?.input?.validateEquals) {
                if (valid) {
                    const auxFields = validateEquals(auxInputField, value);
                    auxInputField = auxFields.auxInputField;
                    auxEqualField = auxFields.auxEqualField;
                }
            }
            if (auxInputField?.customValidation) {
                auxInputField = auxInputField.customValidation(auxInputField);
            }
            auxInputField = onChangeFilterValue(auxInputField);
            setInputField(auxInputField);
            const valuesField = {
                field: auxInputField,
                equalField: auxEqualField,
                dirty: true,
            };
            if (isSearch) {
                clearTimeout(handlerSearch);
                const handler = setTimeout(() => {
                    onChangeValue?.(valuesField);
                }, searchTimeOut);
                setHandlerSearch(handler);
            } else {
                onChangeValue?.(valuesField);
            }
        },
        [inputFieldRef?.current, inputEqualFieldRef?.current]
    );

    const onChangeSelect = (value: string) => {
        let auxInputField = { ...inputFieldRef.current };
        /** if (auxInputField?.config?.input?.autocomplete) {
            const valuesArray = auxInputField.value ? auxInputField.value.split(', ') : [];
            if (!valuesArray.includes(value)) {
                valuesArray.push(value);
                value = valuesArray.join(', ')
            }
        } */
        const valid = validateFieldValue(auxInputField.validationType, value);
        auxInputField.value = value;
        auxInputField.dirty = true;
        auxInputField.valid = valid;
        const auxValidationType = value ? auxInputField.validationType : FieldValidationType.none;
        auxInputField.hint = getLabelLanguage(getErrorMessageRegularExpression(auxValidationType));
        const valuesField = {
            field: auxInputField,
            dirty: true,
        };
        onChangeValue?.(valuesField);
    };

    const renderSearchActions = useMemo(() => {
        if (inputFieldRef?.current?.value?.trim?.()?.length > 0) {
            if (inputFieldRef?.current?.config?.input?.loading) {
                return <ProgressSpinner strokeWidth="5" animationDuration=".5s" className="custom-input-spinner" />;
            } else if (inputFieldRef?.current?.value?.trim?.()?.length > 0) {
                return (
                    <span onClick={() => onChange('')}>
                        <IconComponent
                            family={IconFamily.fontAwesome6}
                            name="FaXmark"
                            container={{
                                paddingTop: 0,
                                paddingBottom: 0,
                            }}
                            color={colors.darkLight}
                        />
                    </span>
                );
            }
        }
        return icon;
    }, [icon, inputFieldRef?.current]);

    const renderIcon = useCallback(
        (position: InputIconPosition) => {
            if (enableIconInput && icon) {
                if (position !== iconPosition) return <></>;
                return <InputIcon>{isSearch ? renderSearchActions : icon}</InputIcon>;
            }
            return <></>;
        },
        [enableIconInput, iconPosition, icon, isSearch, inputFieldRef?.current]
    );

    const searchItems = useCallback(
        async (event) => {
            let suggestions = inputFieldRef?.current?.config?.input?.autocompleteItems ?? [];
            if (inputFieldRef?.current?.config?.input?.callback) {
                suggestions = await inputFieldRef?.current?.config?.input?.callback(inputFieldRef?.current);
                setFilteredItems(suggestions);
            } else {
                setFilteredItems(suggestions.filter((item) => item.toLowerCase().includes(event.query.toLowerCase())));
            }
        },
        [inputFieldRef?.current?.config?.input?.autocompleteItems, inputFieldRef?.current?.config?.input?.callback]
    );

    const renderComponent = useMemo(() => {
        let component = null;
        switch (true) {
            case inputFieldRef?.current?.config?.input?.isTextArea:
                component = (
                    <InputTextarea
                        ref={textareaRef}
                        id={inputFieldRef?.current?.field}
                        name={inputFieldRef?.current?.field}
                        placeholder={inputFieldRef?.current?.placeholder}
                        value={inputFieldRef?.current?.value || ''}
                        variant={inputFieldRef?.current?.config?.input?.type as any}
                        onChange={(e) => onChange(e.target.value)}
                        autoResize={inputProps.autoResize}
                        disabled={inputFieldRef?.current?.disabled}
                        readOnly={inputFieldRef?.current?.readonly}
                        rows={inputProps.rows}
                        style={{ display: 'flex', maxHeight: '100px' }}
                    />
                );
                break;
            case inputFieldRef?.current?.config?.input?.isPassword:
                component = (
                    <Password
                        value={inputFieldRef?.current?.value}
                        id={inputFieldRef?.current?.field}
                        name={inputFieldRef?.current?.field}
                        placeholder={inputFieldRef?.current?.placeholder}
                        feedback={false}
                        toggleMask={inputProps?.toggleMask}
                        disabled={inputFieldRef?.current?.disabled}
                        readOnly={inputFieldRef?.current?.readonly}
                        onChange={(e) => onChange(e.target.value)}
                    />
                );
                break;
            case inputFieldRef?.current?.config?.input?.isNumber:
                component = (
                    <InputNumber
                        value={inputFieldRef?.current?.value}
                        id={inputFieldRef?.current?.field}
                        name={inputFieldRef?.current?.field}
                        placeholder={inputFieldRef?.current?.placeholder}
                        disabled={inputFieldRef?.current?.disabled}
                        readOnly={inputFieldRef?.current?.readonly}
                        onValueChange={(e) => onChange(e?.value)}
                        onChange={(e) => onChange(e?.value)}
                        mode={inputProps?.mode}
                        locale={inputProps?.locale}
                        currency={inputProps?.currency}
                        minFractionDigits={inputProps?.minFractionDigits}
                        maxFractionDigits={inputProps?.maxFractionDigits}
                        suffix={inputProps?.suffix}
                        prefix={inputProps?.prefix}
                    />
                );
                break;
            case inputFieldRef?.current?.config?.input?.autocomplete:
                component = (
                    <AutoComplete
                        value={inputFieldRef?.current?.value}
                        id={inputFieldRef?.current?.field}
                        name={inputFieldRef?.current?.field}
                        placeholder={inputFieldRef?.current?.placeholder}
                        disabled={inputFieldRef?.current?.disabled}
                        readOnly={inputFieldRef?.current?.readonly}
                        onChange={(e) => onChange(e?.target?.value)}
                        suggestions={filteredItems}
                        panelClassName="shadowContent"
                        completeMethod={searchItems}
                        onSelect={(e) => onChangeSelect(e?.value)}
                    />
                );
                break;
            default:
                component = (
                    <InputText
                        id={inputFieldRef?.current?.field}
                        name={inputFieldRef?.current?.field}
                        placeholder={inputFieldRef?.current?.placeholder}
                        value={inputFieldRef?.current?.value || ''}
                        variant={inputFieldRef?.current?.config?.input?.type as any}
                        disabled={inputFieldRef?.current?.disabled}
                        readOnly={inputFieldRef?.current?.readonly}
                        onChange={(e) => onChange(e.target.value)}
                    />
                );
                break;
        }
        return component;
    }, [inputFieldRef?.current, filteredItems]);

    return {
        inputFieldRef,
        iconPosition,
        renderIcon,
        renderComponent,
    };
};
