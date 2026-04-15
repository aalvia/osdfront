import { consoleLog, generateUuid, onCancelToken } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import cloneDeep from 'lodash/cloneDeep';
import { useContext, useEffect, useMemo, useRef } from 'react';
import {
    CatalogData,
    DataTableActions,
    DataTableForm,
    DateField,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IFormField,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField
} from 'shared-types';
import {
    CatalogKey,
    ContractDetailData,
    ContractDetailRequest,
    ContractDetailResponse,
    ContractField,
    ContractRule,
    ContractRuleField,
    CreateUpdateContractRequest,
    ManagementField,
    QueryContext
} from 'shared-types-product';
import {
    DictionaryContext,
    getCatalogDetail,
    getFieldValue,
    getIndexField,
    handlerSubmitForm,
    stringToDate,
    ToastContext,
    useLoadingData
} from 'ui-components';

import { MIN_TABLE_HEIGHT } from '../../../utils';
import { ContractRuleType, ContractType } from './contract.enum';
import { useContractFieldsHook } from './contract.fields';
import { useRuleFieldsHook } from './rule.fields';

const toastId = ToastActionId.createUpdateContracts;

export const useContractFormHook = (props: Record<string, any>) => {
    const { contract, idGroup, catalogs, callback } = props;

    const { hideToast, showToast } = useContext(ToastContext);
    const { getLabelLanguage } = useContext(DictionaryContext);

    const { createLabel, updateLabel } = getLabelLanguage('providers.common');

    const { addContractRuleLabel, contractEditionLabel, contractCreationLabel, emptyMessageContractRules } =
        getLabelLanguage('providers.managements');

    const { fields, setFields, fieldsRef, customDateValidation } = useContractFieldsHook();

    const { ruleFields: originalRuleFields } = useRuleFieldsHook();
    const ruleFields = useMemo(
        () =>
            cloneDeep(originalRuleFields).map((field: IFormField) => {
                // Remove labels because of table header
                field.label = null;
                return field;
            }),
        [originalRuleFields]
    );

    const createUpdateData = useLoadingData();
    const contractInfo = useLoadingData<ContractDetailResponse, ContractDetailData>({ dataKey: 'data' });

    const isUpdate = useMemo(() => !!contractInfo.data?.data?.[ContractField.Id], [contractInfo.data]);
    const submitText = useMemo(() => (isUpdate ? updateLabel : createLabel), [isUpdate]);
    const title = useMemo(() => (isUpdate ? contractEditionLabel : contractCreationLabel), [isUpdate]);

    const formRef = useRef<FormComponentPropsRef>(null);

    const contractType = useMemo(() => {
        const idDetail = fields[getIndexField(fields, ContractField.Type)]?.value;
        if (idDetail && catalogs[CatalogKey.contract]) {
            return catalogs[CatalogKey.contract].find((item) => item.idDetail === idDetail)?.code;
        }
    }, [fields, catalogs]);

    const isHourlyContract = useMemo(() => {
        return contractType?.toUpperCase()?.includes(ContractType.Hourly);
    }, [contractType]);

    const isTrueUpContract = useMemo(() => {
        return contractType === ContractType.TrueUp;
    }, [contractType]);

    const isDeductionContract = useMemo(() => {
        return contractType === ContractType.Deduction;
    }, [contractType]);

    const isNormalContract = useMemo(() => {
        return !isHourlyContract && !isTrueUpContract && !isDeductionContract;
    }, [isHourlyContract, isTrueUpContract, isDeductionContract]);

    const contractData = useMemo(() => contractInfo.data?.data, [contractInfo.data]);
    const rulesFormTable: DataTableForm[] = getFieldValue(fieldsRef.current, ContractField.Rules);

    const canAddRules = useMemo(() => {
        if (!contractType) {
            return false;
        }
        if (rulesFormTable.length === 0) {
            return true;
        } else if (isHourlyContract || isTrueUpContract) {
            return false;
        } else if (isNormalContract) {
            // Can have only one Minimum rule at the end
            const lastRule = rulesFormTable.at(-1);
            const idDetail = lastRule.fields.find((f) => f.field === ContractRuleField.Type)?.value;
            const lastRuleType = getCatalogDetail(idDetail, catalogs[CatalogKey.contractRule]);
            return lastRuleType?.code !== ContractRuleType.Minimum;
        } else if (isDeductionContract) {
            return rulesFormTable.length < 3; // Max 3 rules: Align, Laboratory, Other
        }
        return false;
    }, [
        contractType,
        isHourlyContract,
        isTrueUpContract,
        isDeductionContract,
        isNormalContract,
        catalogs,
        rulesFormTable,
    ]);

    useEffect(() => {
        if (contract?.[ContractField.Id]) getContractById();
        return () => {
            onCancelToken?.(QueryContext.getContractById);
        };
    }, [contract]);

    useEffect(() => {
        if (catalogs && Object.keys(catalogs).length > 0) fillFormFields();
    }, [catalogs, contractInfo.loadingsRef.current.find]);

    useEffect(() => {
        if (catalogs && Object.keys(catalogs).length > 0) fillCycleFrequencyField();
    }, [catalogs, contractType, isTrueUpContract]);

    useEffect(() => {
        if (!rulesFormTable || !catalogs) return;
        onChangeRuleFormTable();
    }, [rulesFormTable, catalogs, isHourlyContract, isTrueUpContract, isDeductionContract, isNormalContract]);

    const resetForm = (fields: IFormField[], omit: string[] = []) => {
        omit.push(ContractRuleField.Type);
        for (const field of fields) {
            if (omit.includes(field.field)) continue;
            const originalField = ruleFields.find((rf) => rf.field === field.field);
            field.disabled = originalField.disabled;
            field.required = originalField.required;
            field.value = originalField.value;
            field.valid = originalField.valid;
            field.dirty = originalField.dirty;
        }
    };

    const isRuleTypeAllowed = (
        ruleType: string,
        ruleIndex: number,
        prevRuleMax: number,
        prevRuleType?: CatalogData
    ): boolean => {
        switch (ruleType) {
            case ContractRuleType.Standard:
                return ruleIndex === 0 && isNormalContract;
            case ContractRuleType.StandardLimit:
                return (ruleIndex === 0 && isNormalContract) || (prevRuleType?.code === ruleType && prevRuleMax > 0);
            case ContractRuleType.Minimum:
                return ruleIndex > 0 && prevRuleMax === 0 && isNormalContract;
            case ContractRuleType.Hourly:
                return isHourlyContract;
            case ContractRuleType.TrueUp:
            case ContractRuleType.TrueDown:
                return isTrueUpContract;
            case ContractRuleType.Align:
            case ContractRuleType.Laboratory:
            case ContractRuleType.Other:
                return (
                    isDeductionContract &&
                    // Cannot have duplicate types
                    !rulesFormTable.some((rule, index) => {
                        const idDetail = rule.fields.find((f) => f.field === ContractRuleField.Type)?.value;
                        const existingRuleType = getCatalogDetail(idDetail, catalogs[CatalogKey.contractRule]);
                        return existingRuleType?.code === ruleType && index !== ruleIndex;
                    })
                );
            default:
                return false;
        }
    };

    const configureRuleFields = (
        rule: DataTableForm,
        selectedRuleType: CatalogData,
        prevRuleMax: number,
        indexes: Record<string, number>
    ) => {
        const { indexPerc, indexAmount, indexMin, indexMax, indexFreq, indexStart, indexEnd } = indexes;
        const hasPercValue = !!rule.fields[indexPerc].value && rule.fields[indexPerc].value > 0;
        const hasAmountValue = !!rule.fields[indexAmount].value && rule.fields[indexAmount].value > 0;

        const enablePercentageOrAmount = () => {
            if (hasPercValue) {
                rule.fields[indexPerc].config.input.min = 0.01;
                rule.fields[indexPerc].disabled = false;
                rule.fields[indexPerc].required = true;
                rule.fields[indexAmount].disabled = true;
                rule.fields[indexAmount].required = false;
                rule.fields[indexAmount].value = null;
            } else if (hasAmountValue) {
                rule.fields[indexAmount].disabled = false;
                rule.fields[indexAmount].required = true;
                rule.fields[indexPerc].disabled = true;
                rule.fields[indexPerc].required = false;
                rule.fields[indexPerc].value = null;
            } else {
                // Has no value, enable both fields
                rule.fields[indexPerc].config.input.min = 0.01;
                rule.fields[indexPerc].disabled = false;
                rule.fields[indexPerc].required = true;
                rule.fields[indexPerc].dirty = true;
                rule.fields[indexAmount].disabled = false;
                rule.fields[indexAmount].required = true;
                rule.fields[indexAmount].dirty = true;
            }
        };

        switch (selectedRuleType?.code) {
            case ContractRuleType.Standard:
                rule.fields[indexPerc].disabled = false;
                rule.fields[indexPerc].required = true;
                rule.fields[indexPerc].config.input.min = null;
                resetForm(rule.fields, [ContractRuleField.Percentage]);
                break;
            case ContractRuleType.StandardLimit:
                rule.fields[indexPerc].disabled = false;
                rule.fields[indexMax].disabled = false;
                rule.fields[indexPerc].required = true;
                rule.fields[indexPerc].config.input.min = null;
                resetForm(rule.fields, [ContractRuleField.Percentage, ContractRuleField.Max]);
                break;
            case ContractRuleType.Minimum:
                rule.fields[indexAmount].disabled = false;
                rule.fields[indexFreq].disabled = false;
                rule.fields[indexStart].disabled = false;
                rule.fields[indexEnd].disabled = false;
                rule.fields[indexAmount].required = true;
                rule.fields[indexFreq].required = true;
                rule.fields[indexFreq].dirty = true;
                rule.fields[indexMin].value = prevRuleMax + (prevRuleMax ? 0.01 : 0);
                resetForm(rule.fields, [
                    ContractRuleField.Amount,
                    ContractRuleField.Frequency,
                    DateField.StartDate,
                    DateField.EndDate,
                ]);
                break;
            case ContractRuleType.Hourly:
                rule.fields[indexAmount].disabled = false;
                rule.fields[indexStart].disabled = false;
                rule.fields[indexEnd].disabled = false;
                rule.fields[indexAmount].required = true;
                rule.fields[indexAmount].dirty = true;
                resetForm(rule.fields, [ContractRuleField.Amount, DateField.StartDate, DateField.EndDate]);
                break;
            case ContractRuleType.TrueUp:
            case ContractRuleType.TrueDown:
                enablePercentageOrAmount();
                rule.fields[indexStart].disabled = false;
                rule.fields[indexEnd].disabled = false;
                resetForm(rule.fields, [
                    ContractRuleField.Percentage,
                    ContractRuleField.Amount,
                    DateField.StartDate,
                    DateField.EndDate,
                ]);
                break;
            case ContractRuleType.Align:
            case ContractRuleType.Laboratory:
            case ContractRuleType.Other:
                enablePercentageOrAmount();
                resetForm(rule.fields, [ContractRuleField.Percentage, ContractRuleField.Amount]);
                break;
        }
    };

    const processRule = (
        rule: DataTableForm,
        ruleIndex: number,
        indexes: Record<string, number>,
        prevRuleMax: number,
        prevRuleType: CatalogData
    ): { prevRuleMax: number; prevRuleType: CatalogData; shouldContinue: boolean } => {
        const { indexType, indexMax, indexStart, indexEnd } = indexes;

        // Set custom date validation for start and end date fields
        rule.fields[indexStart].customValidation = (field) => customDateValidation(field, rule.fields);
        rule.fields[indexEnd].customValidation = (field) => customDateValidation(field, rule.fields);

        // Filter rule types dropdown for each rule
        const options = cloneDeep(catalogs[CatalogKey.contractRule]);
        for (const option of options) {
            option.disabled = !isRuleTypeAllowed(option.code, ruleIndex, prevRuleMax, prevRuleType);
        }
        const filteredRules = options.filter((option) => !option.disabled);
        rule.fields[indexType].extraData = { data: filteredRules };

        let selectedRuleType = getCatalogDetail(rule.fields[indexType].value, catalogs[CatalogKey.contractRule]);

        // If options length is 1, auto select it
        if (!selectedRuleType && filteredRules.length === 1) {
            selectedRuleType = filteredRules[0];
            rule.fields[indexType].value = selectedRuleType.idDetail;
            rule.fields[indexType].valid = true;
        }

        const isValidSelected = filteredRules.find((option) => option.idDetail === selectedRuleType?.idDetail);

        if (!isValidSelected) {
            // Reset rule form if type is not valid
            rule.fields[indexType].value = null;
            rule.fields[indexType].dirty = true;
            rule.fields[indexType].valid = false;
            resetForm(rule.fields);
            if (filteredRules.length === 1) {
                // re-trigger for auto selection
                return processRule(rule, ruleIndex, indexes, prevRuleMax, prevRuleType);
            }
            return { prevRuleMax: 0, prevRuleType: null, shouldContinue: true };
        }

        configureRuleFields(rule, selectedRuleType, prevRuleMax, indexes);

        return {
            prevRuleMax: rule.fields[indexMax].value ?? 0,
            prevRuleType: selectedRuleType,
            shouldContinue: false,
        };
    };

    const onChangeRuleFormTable = () => {
        let prevRuleMax: number = 0;
        let prevRuleType: CatalogData;

        if (isHourlyContract || isTrueUpContract) {
            while (rulesFormTable.length > 1) {
                rulesFormTable.pop();
            }
        }

        const indexRules = getIndexField(fieldsRef.current, ContractField.Rules);
        const rulesField = fieldsRef.current[indexRules];

        const height = rulesField.value.length === 0 ? MIN_TABLE_HEIGHT : 'auto';
        rulesField.config.table.tableStyles = { height };
        rulesField.config.table.enableActions = rulesField.value.length > 1;
        if (rulesField.value.length > 0) {
            rulesField.config.table.onPressAction = onRemoveRule;
        }

        for (let i = 0; i < rulesFormTable.length; i++) {
            const rule = rulesFormTable[i];
            const [indexType, indexPerc, indexAmount, indexMin, indexMax, indexFreq, indexStart, indexEnd] =
                getIndexField(rule.fields, [
                    ContractRuleField.Type,
                    ContractRuleField.Percentage,
                    ContractRuleField.Amount,
                    ContractRuleField.Min,
                    ContractRuleField.Max,
                    ContractRuleField.Frequency,
                    DateField.StartDate,
                    DateField.EndDate,
                ]);

            const indexes = { indexType, indexPerc, indexAmount, indexMin, indexMax, indexFreq, indexStart, indexEnd };
            const result = processRule(rule, i, indexes, prevRuleMax, prevRuleType);

            if (result.shouldContinue) {
                prevRuleMax = result.prevRuleMax;
                prevRuleType = result.prevRuleType;
                continue;
            }

            prevRuleMax = result.prevRuleMax;
            prevRuleType = result.prevRuleType;
        }
    };

    const fillRuleRow = (fields: IFormField[], rule?: ContractRule) => {
        for (const field of fields) {
            let value = rule?.[field.field];
            switch (field.type) {
                case TypeFormField.calendar:
                    value = value ? stringToDate(value) : null;
                    break;
                case TypeFormField.dropdown:
                    if (field.field === ContractRuleField.Frequency) {
                        field.extraData = { data: cloneDeep(catalogs[CatalogKey.contractRuleFrequency]) };
                    }
                    break;
            }
            field.value = value;
            field.valid = !!value;
        }
        return fields;
    };

    const fillRulesTable = (field: IFormField, value?: ContractRule[]) => {
        const isLoading = contractInfo.loadingsRef.current.find;
        field.config.table.loading = isLoading;
        field.config.table.emptyReason = isLoading ? null : emptyMessageContractRules;
        if (value) {
            field.value = value.map((rule) => {
                const emptyRuleFields = cloneDeep(ruleFields);
                return {
                    id: rule[ContractRuleField.Id],
                    fields: fillRuleRow(emptyRuleFields, rule),
                };
            });
        }
    };

    const fillFormFields = () => {
        const auxFields = [...fieldsRef.current];
        const [indexContract, indexCompensation] = getIndexField(auxFields, [
            ContractField.Type,
            ContractField.Compensation,
        ]);
        auxFields[indexContract].extraData = { data: cloneDeep(catalogs[CatalogKey.contract]) };
        auxFields[indexCompensation].extraData = { data: cloneDeep(catalogs[CatalogKey.contractCompType]) };
        for (const field of auxFields) {
            if (field.active) {
                let value = contractInfo.getData()?.[field.field];
                if (field.type === TypeFormField.table) {
                    fillRulesTable(field, value);
                } else {
                    if (field.type === TypeFormField.calendar && value) {
                        value = stringToDate(value);
                    }
                    field.value = value;
                    field.valid = !!value;
                }
            }
        }
        setFields(auxFields);
    };

    const fillCycleFrequencyField = () => {
        const auxFields = [...fieldsRef.current];
        const index = getIndexField(auxFields, ContractField.Frequency);
        const freqCatalogs = [
            // Normal & True-Up frequencies
            ...(catalogs[CatalogKey.contractCycleFrequency] || []),
            ...(catalogs[CatalogKey.cycleTypesForTrueUp] || []),
        ];
        auxFields[index].extraData = {
            data: cloneDeep(
                freqCatalogs.filter((catalog) => {
                    if (isTrueUpContract) {
                        return catalog.nameCatalog === CatalogKey.cycleTypesForTrueUp;
                    } else if (contractType) {
                        return catalog.nameCatalog === CatalogKey.contractCycleFrequency;
                    } else {
                        return false;
                    }
                })
            ),
        };
        if (auxFields[index].extraData.data.length > 0) {
            // Check if selected frequency is in the new list, if not, reset value
            auxFields[index].disabled = false;
            const selectedFreq = auxFields[index].value;
            const isValidFreq = auxFields[index].extraData.data.find(
                (catalog: CatalogData) => catalog.idDetail === selectedFreq
            );
            if (!isValidFreq) {
                auxFields[index].value = null;
                auxFields[index].valid = false;
            }
        } else {
            auxFields[index].value = null;
            auxFields[index].valid = false;
            auxFields[index].disabled = true;
        }
        setFields(auxFields);
    };

    const getContractById = async () => {
        contractInfo.onChangeLoading(true);
        const body: ContractDetailRequest = {
            [ContractField.Id]: contract[ContractField.Id],
        };
        const result = await ProviderController.getContractById(body);
        consoleLog('getContractById', result, body);
        contractInfo.setData(result);
        contractInfo.onChangeLoading(false);
    };

    const onRemoveRule = (action: DataTableActions, data: DataTableForm) => {
        if (action === DataTableActions.delete) {
            const auxFields = [...fieldsRef.current];
            const indexRules = getIndexField(auxFields, ContractField.Rules);
            const indexRow = auxFields[indexRules].value.findIndex((field) => field.id === data?.id);
            auxFields[indexRules].value.splice(indexRow, 1);
            setFields(auxFields);
        }
    };

    const onAddRule = () => {
        const indexRules = getIndexField(fieldsRef.current, ContractField.Rules);
        const rulesField = fieldsRef.current[indexRules];
        const lastRule = rulesField.value.at(-1);
        let canAdd = !lastRule,
            formResult: FormResult;
        if (lastRule) {
            formResult = handlerSubmitForm(lastRule.fields);
            canAdd = formResult.valid;
        }
        // If no rules or last rule is valid, add new rule
        if (canAdd) {
            const newRuleFields = cloneDeep(ruleFields);
            fillRuleRow(newRuleFields);
            const newRule: DataTableForm = {
                id: generateUuid(),
                fields: newRuleFields,
            };
            rulesField.value = [...rulesField.value, newRule];
            setFields([...fieldsRef.current]);
        } else if (formResult) {
            lastRule.fields = formResult.raw;
            setFields([...fieldsRef.current]);
        }
    };

    const handleModalAction = async (body: CreateUpdateContractRequest) => {
        createUpdateData.onChangeLoading(true);
        let result: GenericResponse = undefined;
        if (isUpdate) {
            result = await ProviderController.updateContract(body);
            consoleLog('updateContract', result, body);
        } else {
            result = await ProviderController.createContract(body);
            consoleLog('createContract', result, body);
        }
        createUpdateData.setData(result);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            callback?.(false);
        }
        createUpdateData.onChangeLoading(false);
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const handleSubmit = () => {
        let data = formRef.current?.onPressSubmit?.();
        hideToast(toastId);
        if (data?.valid) {
            const indexRules = getIndexField(data.raw, ContractField.Rules);
            const hasRules = data.raw[indexRules].value.length > 0;
            const validTable =
                data.raw[indexRules].value.filter((item) => !handlerSubmitForm(item.fields).valid).length === 0;

            if (!hasRules) {
                showToast({
                    id: toastId,
                    title: title,
                    subtitle: emptyMessageContractRules,
                    resultCode: ResponseCodeDB.warning,
                });
            } else if (validTable) {
                const body: CreateUpdateContractRequest = {
                    ...data.data,
                    [ManagementField.IdGroup]: idGroup,
                    [ContractField.Id]: contractData?.[ContractField.Id],
                    [ContractField.Type]: data.data[ContractField.Type],
                    [ContractField.Compensation]: data.data[ContractField.Compensation],
                    [ContractField.Frequency]: data.data[ContractField.Frequency],
                    [DateField.StartDate]: data.data[DateField.StartDate]?.toISOString(),
                    [DateField.EndDate]: data.data[DateField.EndDate]?.toISOString(),
                    [ContractField.Rules]: data.data[ContractField.Rules].map((item, index) => {
                        const freqValue = item[ContractRuleField.Frequency];
                        return {
                            ...item,
                            [ContractRuleField.Id]: item?.id,
                            [ContractRuleField.Priority]: index,
                            // dropdown default value patch (when value is null returns "{}")
                            [ContractRuleField.Frequency]: typeof freqValue === 'object' ? null : freqValue,
                            [DateField.StartDate]: item[DateField.StartDate]?.toISOString(),
                            [DateField.EndDate]: item[DateField.EndDate]?.toISOString(),
                        };
                    }),
                };
                handleModalAction(body);
            }
        }
    };

    return {
        formRef,
        fieldsRef,
        submitText,
        canAddRules,
        contractInfo,
        createUpdateData,
        addContractRuleLabel,
        setFields,
        onAddRule,
        handleSubmit,
    };
};
