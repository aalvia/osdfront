import { CatalogController, SecurityController, consoleLog, generateUuid, onCancelToken } from 'library-generic';
import { ProviderController } from 'library-generic-product';

import cloneDeep from 'lodash/cloneDeep';
import moment from 'moment';
import React, { useContext, useEffect, useMemo, useRef } from 'react';
import {
    ButtonIconPosition,
    CatalogData,
    CatalogDataRequest,
    CatalogDataResponse,
    DataTableActions,
    DataTableForm,
    DateField,
    FormComponentPropsRef,
    FormResult,
    IFormField,
    LocationByClientRequest,
    QueryContext,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    UUID,
} from 'shared-types';
import {
    CatalogKey,
    CompensationField,
    CycleField,
    DeductionField,
    DeductionsDetailData,
    DeductionsDetailsProps,
    DeductionsTablePayload,
    EstimatedDeductionDetailsRequest,
    ManagementField,
    SaveDeductionsRequest,
} from 'shared-types-product';
import {
    ButtonComponent,
    DictionaryContext,
    getFieldValue,
    getIndexField,
    handlerSubmitForm,
    stringToDate,
    ToastContext,
    useLoadingData,
} from 'ui-components';

import { MIN_TABLE_HEIGHT } from '../../../../utils';
import { ContractRuleType } from '../../../managements/contracts/contract.enum';
import { useDeductionsFieldsHook } from './deductions.fields';

const toastId = ToastActionId.compensations;
export const useDeductionsHook = (props: DeductionsDetailsProps) => {
    const { compensations, deductions, cycleData, canEdit, headerID, callback } = props;
    const initLoadingRef = useRef(true);
    const { hideToast, showToast } = useContext(ToastContext);
    const { getLabelLanguage } = useContext(DictionaryContext);
    const { fieldsRef, setFields, rowFields } = useDeductionsFieldsHook();

    const { saveLabel } = getLabelLanguage('providers.common');
    const { manageDeductionsLabel, emptyMessageDeductions, addDeductionLabel, deleteAllLabel } =
        getLabelLanguage('providers.compensations');

    const typesInfo = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });
    const locationsInfo = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });
    const saveInfo = useLoadingData<void, void>({ dataKey: 'data' });

    const formRef = useRef<FormComponentPropsRef>(null);
    const formTable: DataTableForm[] = getFieldValue(fieldsRef.current, CycleField.DeductionsTable);

    const getDeductionTypes = async () => {
        typesInfo.onChangeLoading(true);
        const body: CatalogDataRequest = {
            name: CatalogKey.contractRule,
        };
        const result = await CatalogController.getCatalogData(body);
        consoleLog('getCatalogData (Rule Types)', result, body);
        typesInfo.setData(result);
        typesInfo.onChangeLoading(false);
    };

    const getLocations = async () => {
        locationsInfo.onChangeLoading(true);
        const body: LocationByClientRequest = {
            [CycleField.Client]: cycleData.idExternalEnterprise,
        };
        const result = await SecurityController.getAllLocationsByClient(body);
        consoleLog('getAllLocationsByClient', result, body);

        locationsInfo.setData(result);
        locationsInfo.onChangeLoading(false);
    };

    const getEstimatedDeductionDetails = async (amount: number, headerId: UUID, calcRuleType: UUID) => {
        const body: EstimatedDeductionDetailsRequest = {
            [DeductionField.Amount]: amount,
            [CompensationField.Id]: headerId,
            [DeductionField.CalculationRuleType]: calcRuleType,
        };
        const result = await ProviderController.getEstimatedDeductionDetails(body);
        consoleLog('getEstimatedDeductionDetails', result, body);
        return result?.data;
    };

    const saveDeductions = async (body: SaveDeductionsRequest) => {
        saveInfo.onChangeLoading(true);

        const result = await ProviderController.saveDeductions(body);
        consoleLog('saveDeductions', result, body);
        saveInfo.onChangeLoading(false);
        showToast({
            id: toastId,
            title: manageDeductionsLabel,
            subtitle: result.message,
            resultCode: result.status ?? ResponseCodeDB.error,
        });
        if (result.status === ResponseCodeDB.success) {
            callback(result.data);
        }
    };

    useEffect(() => {
        getDeductionTypes();
        getLocations();
        return () => {
            onCancelToken?.(QueryContext.getCatalogData);
        };
    }, []);

    useEffect(() => {
        if (typesInfo.existDataList() && locationsInfo.existDataList() && compensations !== undefined) {
            fillFormFields();
            initLoadingRef.current = false;
        }
    }, [canEdit, typesInfo.data, locationsInfo.data, compensations]);

    useEffect(() => {
        refreshTable();
    }, [typesInfo.loadingsRef.current.find, formTable.length]);

    useEffect(() => {
        if (!formTable) return;
        const indexTable = getIndexField(fieldsRef.current, CycleField.DeductionsTable);
        const tableField = fieldsRef.current[indexTable];
        tableField.config.table.enableActions = canEdit && tableField.value.length > 1;
        tableField.config.table.className = `unstyle-data-table deductions-table${canEdit ? '-editable' : ''}`;
        if (canEdit && tableField.value.length > 0) {
            tableField.config.table.onPressAction = onRemoveRow;
        }
        setFields([...fieldsRef.current]);
    }, [formTable, canEdit]);

    const refreshTable = () => {
        const auxFields = [...fieldsRef.current];
        const indexTable = getIndexField(auxFields, CycleField.DeductionsTable);
        const tableField = auxFields[indexTable];
        const height = tableField.value.length === 0 ? MIN_TABLE_HEIGHT : 'auto';
        tableField.config.table.tableStyles.height = height;
        tableField.config.table.emptyReason = emptyMessageDeductions;
        tableField.config.table.loading = typesInfo.loadingsRef.current.find;
        setFields(auxFields);
    };

    const onAddDeduction = () => {
        const indexTable = getIndexField(fieldsRef.current, CycleField.DeductionsTable);
        const tableField = fieldsRef.current[indexTable];
        const lastRule = tableField.value.at(-1);
        let canAdd = !lastRule,
            formResult: FormResult;
        if (lastRule) {
            formResult = handlerSubmitForm(lastRule.fields);
            canAdd = formResult.valid;
        }
        // If no rows or last row is valid, add new row
        if (canAdd) {
            const emptyFields = cloneDeep(rowFields);
            const newRow: DataTableForm = {
                id: generateUuid(),
                fields: fillDeductionRow(emptyFields),
            };
            tableField.value = [...tableField.value, newRow];
            setFields([...fieldsRef.current]);
        } else if (formResult) {
            lastRule.fields = formResult.raw;
            setFields([...fieldsRef.current]);
        }
    };

    const onRemoveRow = (action: DataTableActions, data: DataTableForm) => {
        if (action === DataTableActions.delete) {
            const auxFields = [...fieldsRef.current];
            const indexTable = getIndexField(auxFields, CycleField.DeductionsTable);
            const indexRow = auxFields[indexTable].value.findIndex((field) => field.id === data?.id);
            auxFields[indexTable].value.splice(indexRow, 1);
            setFields(auxFields);
        }
    };

    const onChangeFormTable = async (editedFields: IFormField[]) => {
        const indexTable = getIndexField(editedFields, CycleField.DeductionsTable);
        const table = editedFields[indexTable].value as DataTableForm[];
        for (let i = 0; i < table.length; i++) {
            const row = table[i];
            const rowFields = row.fields;
            const [indexHeaderId, indexAmount, indexRuleType, indexRuleAmount, indexRulePerc, indexTotal] =
                getIndexField(rowFields, [
                    CompensationField.Id,
                    DeductionField.Amount,
                    DeductionField.CalculationRuleType,
                    DeductionField.RuleAmount,
                    DeductionField.RulePerc,
                    DeductionField.TotalAmount,
                ]);
            const amountValue = rowFields[indexAmount].value;
            const headerIdValue = rowFields[indexHeaderId].value;
            const calcTypeValue = rowFields[indexRuleType].value;
            const hasEditedAmount = rowFields[indexAmount].valid && rowFields[indexAmount].dirty;
            const hasEditedProviderGroup = rowFields[indexHeaderId].dirty;
            const hasEditedCalcType = rowFields[indexRuleType].dirty;
            let newTotal: number = rowFields[indexTotal].value ?? 0,
                newRuleAmount: number = rowFields[indexRuleAmount].value,
                newRulePerc: number = rowFields[indexRulePerc].value;
            if (
                amountValue &&
                headerIdValue &&
                calcTypeValue &&
                (hasEditedAmount || hasEditedProviderGroup || hasEditedCalcType)
            ) {
                fieldsRef.current[indexTable].value[i].fields[indexTotal].config.input.enableIconInput = true;
                const details = await getEstimatedDeductionDetails(amountValue, headerIdValue, calcTypeValue);
                newTotal = details?.[DeductionField.TotalAmount];
                newRuleAmount = details?.[DeductionField.RuleAmount];
                newRulePerc = details?.[DeductionField.RulePerc];
                rowFields[indexAmount].dirty = false;
                rowFields[indexHeaderId].dirty = false;
                rowFields[indexRuleType].dirty = false;
                rowFields[indexTotal].config.input.enableIconInput = false;
            } else if (amountValue && hasEditedAmount) {
                newTotal = amountValue;
                rowFields[indexAmount].dirty = false;
            }
            rowFields[indexRuleAmount].value = newRuleAmount;
            rowFields[indexRulePerc].value = newRulePerc;
            rowFields[indexTotal].value = newTotal;
        }
        setFields(editedFields);
    };

    const fillDeductionRow = (fields: IFormField[], deduction?: DeductionsDetailData) => {
        for (const field of fields) {
            let value = deduction?.[field.field];
            switch (field.type) {
                case TypeFormField.calendar:
                    value = value ? stringToDate(value) : null;
                    break;
                case TypeFormField.dropdown:
                    if (field.field === DeductionField.CalculationRuleType) {
                        const allowedTypes = new Set([
                            ContractRuleType.Align,
                            ContractRuleType.Laboratory,
                            ContractRuleType.Other,
                        ]);
                        field.extraData = {
                            data: typesInfo
                                .getDataList()
                                .filter((type) => allowedTypes.has(type.code as ContractRuleType)),
                        };
                    } else if (field.field === DeductionField.IdLocation) {
                        field.extraData = { data: locationsInfo.getDataList() };

                        field.config = {
                            ...field.config,
                            dropdown: {
                                ...field.config?.dropdown,
                                optionLabel: 'name',
                                optionValue: 'idLocation',
                                dataKey: 'idLocation',
                                loading: false,
                            },
                        };
                    } else if (field.field === CompensationField.Id) {
                        field.extraData = { data: compensations };
                    }
                    break;
            }
            field.label = null;
            field.value = value;
            field.valid = field.required ? !!value : true;
        }
        return fields;
    };

    const fillFormFields = () => {
        const auxFields = [...fieldsRef.current];
        for (const field of auxFields) {
            if (field.active) {
                if (field.type === TypeFormField.table) {
                    field.value = deductions.map((deduction) => {
                        const emptyFields: IFormField[] = cloneDeep(rowFields);
                        if (!canEdit) {
                            for (const field of emptyFields) {
                                field.readonly = true;
                            }
                        }
                        return {
                            id: deduction[DeductionField.Id],
                            fields: fillDeductionRow(emptyFields, deduction),
                        };
                    });
                }
            }
        }
        setFields(auxFields);
    };

    const buildRequestBody = (data: any[]) => {
        const body: SaveDeductionsRequest = {
            [CompensationField.Id]: headerID,
            [CycleField.Id]: cycleData[CycleField.Id],
            [CycleField.PayrollType]: cycleData[CycleField.PayrollType],
            [CycleField.DeductionsTable]: data
                .filter((deduction) => deduction.isNew || deduction.isEdited || deduction.isRemoved)
                .map((deduction) => {
                    let compHeaderValue = deduction[CompensationField.Id];
                    compHeaderValue = typeof compHeaderValue === 'object' ? null : compHeaderValue;
                    const selectedComp = compensations.find((comp) => comp[CompensationField.Id] === compHeaderValue);
                    const providerGroup = selectedComp?.[ManagementField.IdGroup];
                    const { isRemoved } = deduction;
                    const payload: DeductionsTablePayload = {
                        isRemoved,
                        [DeductionField.Id]: deduction.id,
                        [DeductionField.OriginalName]: deduction[DeductionField.OriginalName],
                        [CompensationField.Id]: compHeaderValue,
                        [ManagementField.IdGroup]: providerGroup,
                        [DeductionField.CalculationRuleType]: deduction[DeductionField.CalculationRuleType],
                        [DateField.Date]: deduction[DateField.Date]?.toISOString(),
                        [DeductionField.Description]: deduction[DeductionField.Description],
                        [DeductionField.Amount]: deduction[DeductionField.Amount],
                        [DeductionField.File]: deduction[DeductionField.File],
                        [DeductionField.OriginalLocation]: deduction[DeductionField.OriginalLocation],
                        [DeductionField.IdLocation]: deduction[DeductionField.IdLocation],
                        [DeductionField.Vendor]: deduction[DeductionField.Vendor],
                    };
                    // Remove undefined values
                    Object.keys(payload).forEach((key) => payload[key] === undefined && delete payload[key]);
                    return payload;
                }),
        };
        return body;
    };

    const flagEditedDeductions = (data: any[]) => {
        data.forEach((item) => {
            item.isNew = true;
        });
        for (const deduction of deductions) {
            const deductionId = deduction[DeductionField.Id];
            const editedIndex = data.findIndex((item: any) => item.id === deductionId);
            if (editedIndex === -1) {
                data.push({
                    id: deductionId,
                    isRemoved: true,
                });
            } else {
                data[editedIndex].isNew = false;
                const editedGroup = data[editedIndex][CompensationField.Id];
                // For bug when dropdown field is optional and nothing is selected
                data[editedIndex][CompensationField.Id] = typeof editedGroup === 'object' ? null : editedGroup;
                const hasSameGroup = deduction[CompensationField.Id] == data[editedIndex][CompensationField.Id];
                const hasSameCalcType =
                    deduction[DeductionField.CalculationRuleType] ==
                    data[editedIndex][DeductionField.CalculationRuleType];
                const hasSameDescription =
                    deduction[DeductionField.Description] === data[editedIndex][DeductionField.Description];
                const hasSameDate = moment(deduction[DateField.Date]).isSame(
                    moment(data[editedIndex][DateField.Date]),
                    'day'
                );
                const hasSameAmount = deduction[DeductionField.Amount] === data[editedIndex][DeductionField.Amount];
                const hasSameFile = deduction[DeductionField.File] === data[editedIndex][DeductionField.File];
                const hasSameLocation =
                    deduction[DeductionField.IdLocation] === data[editedIndex][DeductionField.IdLocation];
                const hasSameVendor = deduction[DeductionField.Vendor] === data[editedIndex][DeductionField.Vendor];
                data[editedIndex].isEdited =
                    !hasSameGroup ||
                    !hasSameCalcType ||
                    !hasSameDescription ||
                    !hasSameDate ||
                    !hasSameAmount ||
                    !hasSameFile ||
                    !hasSameLocation ||
                    !hasSameVendor;
            }
        }
    };

    const handleSubmit = async () => {
        hideToast(toastId);

        const data = formRef.current?.onPressSubmit?.();

        if (!data || !data.valid) {
            return;
        }

        saveInfo.onChangeLoading(true);
        setTimeout(async () => {
            const indexTable = getIndexField(data.raw, CycleField.DeductionsTable);
            const formResults = data.raw[indexTable].value.map((row: DataTableForm) => ({
                ...handlerSubmitForm(row.fields),
                id: row.id,
            }));
            const validTable = formResults.every((result) => result.valid);

            if (validTable) {
                const dataToSend = data.data[CycleField.DeductionsTable];

                flagEditedDeductions(dataToSend);
                const body = buildRequestBody(dataToSend);
                await saveDeductions(body);
            } else {
                for (const row of data.raw[indexTable].value) {
                    row.fields = formResults.find((result) => result.id === row.id)?.raw;
                }
                setFields(data.raw);
                saveInfo.onChangeLoading(false);
            }
        }, 100);
    };

    const handleDeleteAll = async () => {
        const indexTable = getIndexField(fieldsRef.current, CycleField.DeductionsTable);
        const tableField = fieldsRef.current[indexTable];
        tableField.value = [];
        setFields([...fieldsRef.current]);
        handleSubmit();
    };

    const renderBottomButtons = useMemo(
        () => (
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 'auto',
                }}
            >
                <div style={{ display: 'flex', gap: '10px' }}>
                    <ButtonComponent
                        rounded={false}
                        icon="pi pi-plus"
                        onPressButton={onAddDeduction}
                        textButton={addDeductionLabel}
                        container={{ borderRadius: 5 }}
                        className="btn-primary btn-icon"
                        iconPos={ButtonIconPosition.left}
                    />
                    <ButtonComponent
                        rounded={false}
                        icon="pi pi-trash"
                        onPressButton={handleDeleteAll}
                        textButton={deleteAllLabel}
                        className="btn-warning btn-icon"
                        container={{ borderRadius: 5 }}
                        loading={saveInfo.loadingsRef.current.find}
                        iconPos={ButtonIconPosition.left}
                    />
                </div>
                <ButtonComponent
                    rounded={false}
                    icon="pi pi-save"
                    textButton={saveLabel}
                    onPressButton={handleSubmit}
                    container={{ borderRadius: 5 }}
                    iconPos={ButtonIconPosition.left}
                    className="btn-secondary btn-icon"
                    loading={saveInfo.loadingsRef.current.find}
                />
            </div>
        ),
        [typesInfo.data, locationsInfo.data, saveInfo.loadingsRef.current.find]
    );

    return {
        canEdit,
        formRef,
        fieldsRef,
        saveInfo,
        typesInfo,
        locationsInfo,
        initLoadingRef,
        onChangeFormTable,
        renderBottomButtons,
    };
};
