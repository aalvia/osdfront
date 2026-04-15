import { CatalogController, consoleLog, onCancelGetCatalogData, onCancelToken } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import moment from 'moment';
import { CalendarDateTemplateEvent } from 'primereact/calendar';
import React, { useEffect, useRef, useState } from 'react';
import {
    CatalogData,
    CatalogDataRequest,
    CatalogDataResponse,
    DateField,
    DropdownOption,
    FormComponentPropsRef,
    GenericRequestFields,
    IFormField,
    TypeFormField,
    UUID,
} from 'shared-types';
import {
    CatalogKey,
    CycleField,
    CycleFormProps,
    ProviderGroupsForCycleCreationRequest,
    ProviderGroupsForCycleCreationResponse,
    QueryContext,
} from 'shared-types-product';
import { getCatalogDetail, getFieldValue, getIndexField, useLoadingData } from 'ui-components';

import { CalculationType, PayrollType, RangeType } from './';
import { useCyclesFieldsHook } from './cycles.fields';

export const useCyclesFormHook = (props: CycleFormProps) => {
    const { filteredClient } = props;
    const formRef = useRef<FormComponentPropsRef>(null);
    const cycleTypes = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });
    const providerGroupsInfo = useLoadingData<ProviderGroupsForCycleCreationResponse, DropdownOption>({
        dataKey: 'data',
    });
    const catalogsInfo = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });
    const [catalogs, setCatalogs] = useState<{
        [key in CatalogKey]?: CatalogData[];
    }>({});

    const getCatalogs = async () => {
        catalogsInfo.onChangeLoading(true);
        const body: CatalogDataRequest = {
            name: [CatalogKey.payroll, CatalogKey.payrollCalculationType, CatalogKey.cycleTypesForTrueUp],
        };
        const result = await CatalogController.getCatalogData(body);
        consoleLog('getCatalogs', result, body);
        catalogsInfo.setData(result);
        catalogsInfo.onChangeLoading(false);
    };

    const getGroupTypeCycle = async () => {
        cycleTypes.onChangeLoading(true);
        const result = await ProviderController.getGroupTypeCycle();
        consoleLog('getGroupTypeCycle', result);
        cycleTypes.setData(result);
        cycleTypes.onChangeLoading(false);
    };

    const getProviderGroups = async () => {
        providerGroupsInfo.onChangeLoading(true);
        const body: ProviderGroupsForCycleCreationRequest = {
            [GenericRequestFields.Client]: filteredClient,
            [DateField.StartDate]: selectedStartDate?.toISOString(),
            [DateField.EndDate]: selectedEndDate?.toISOString(),
            [CycleField.Types]: selectedTypes,
            [CycleField.RangeType]: selectedRangeType?.idDetail as UUID,
            [CycleField.PayrollType]: selectedPayrollType?.code,
            [CycleField.CalculationType]: selectedCalculationType?.code,
        };
        const result = await ProviderController.getProviderGroupsForCycleCreation(body);
        consoleLog('getProviderGroups', result, body);
        providerGroupsInfo.setData(result);
        providerGroupsInfo.onChangeLoading(false);
    };

    const {
        setFields,
        fieldsRef,
        selectedStartDate,
        selectedEndDate,
        selectedTypes,
        selectedRangeType,
        selectedPayrollType,
        selectedCalculationType,
        customDateValidation,
    } = useCyclesFieldsHook({
        catalogs,
        filteredClient,
        getProviderGroups,
        getCatalogs,
        getGroupTypeCycle,
    });

    const onChangeCalculationType = (isTrueUp: boolean = true) => {
        const auxFields = [...fieldsRef.current];
        const [indexPaidToDate, indexMsg] = getIndexField(auxFields, [CycleField.PaidToDate, CycleField.AlertMessage]);
        const enabled = selectedCalculationType?.code === CalculationType.UserRules;
        auxFields[indexPaidToDate].active = isTrueUp && enabled;
        auxFields[indexPaidToDate].required = enabled;
        auxFields[indexMsg].active = false;
        const isReadOnlyForm = auxFields[indexPaidToDate].readonly;
        if (!isReadOnlyForm && selectedCalculationType?.code === CalculationType.DefaultRules) {
            auxFields[indexMsg].active = isTrueUp;
        }
        setFields(auxFields);
    };

    const onChangeSelectedRangeType = (isTrueUp: boolean = true) => {
        const auxFields = [...fieldsRef.current];
        const [indexStartDate, indexEndDate] = getIndexField(auxFields, [DateField.StartDate, DateField.EndDate]);
        auxFields[indexStartDate].config.calendar.dateTemplate = null;
        const isReadOnlyForm = auxFields[indexStartDate].readonly;
        if (isTrueUp && !isReadOnlyForm) {
            auxFields[indexStartDate].valid = false;
            auxFields[indexStartDate].value = null;
            auxFields[indexEndDate].value = null;
            switch (selectedRangeType?.code as RangeType) {
                case RangeType.MonthlyFiscal:
                case RangeType.QuarterlyFiscal:
                    // Enable only first day of month
                    auxFields[indexStartDate].config.calendar.dateTemplate = (dateMeta: CalendarDateTemplateEvent) => {
                        if (dateMeta.day === 1) {
                            return dateMeta.day;
                        } else {
                            dateMeta.selectable = false;
                            return <span className="p-disabled">{dateMeta.day}</span>;
                        }
                    };
                    break;
            }
        }
        setFields(auxFields);
    };

    useEffect(() => {
        const auxFields = [...fieldsRef.current];
        const [indexCalcType, indexRangeType, indexStartDate, indexEndDate] = getIndexField(auxFields, [
            CycleField.CalculationType,
            CycleField.RangeType,
            DateField.StartDate,
            DateField.EndDate,
        ]);
        const isTrueUp = selectedPayrollType?.code === PayrollType.TrueUp;
        auxFields[indexCalcType].active = isTrueUp;
        auxFields[indexCalcType].required = isTrueUp;
        auxFields[indexRangeType].active = isTrueUp;
        auxFields[indexRangeType].required = isTrueUp;
        auxFields[indexEndDate].readonly = isTrueUp;
        auxFields[indexEndDate].customValidation = isTrueUp ? undefined : customDateValidation;
        auxFields[indexStartDate].customValidation = isTrueUp ? undefined : customDateValidation;
        setFields(auxFields);
        onChangeCalculationType(isTrueUp);
        onChangeSelectedRangeType(isTrueUp);
    }, [selectedPayrollType]);

    useEffect(() => {
        onChangeCalculationType();
    }, [selectedCalculationType]);

    useEffect(() => {
        onChangeSelectedRangeType();
    }, [selectedRangeType]);

    useEffect(() => {
        const allCatalogs = catalogsInfo.getDataList();
        if (allCatalogs.length > 0) {
            const newCatalogs: { [key in CatalogKey]?: CatalogData[] } = {};
            for (const key in allCatalogs) {
                newCatalogs[allCatalogs[key].nameCatalog as CatalogKey] = allCatalogs.filter(
                    (item) => item.nameCatalog === allCatalogs[key].nameCatalog
                );
            }
            setCatalogs(newCatalogs);
        }
    }, [catalogsInfo.data]);

    useEffect(() => {
        const loadingValue = catalogsInfo.loadingsRef.current.find;
        setFieldLoading(CycleField.PayrollType, loadingValue);
        setFieldLoading(CycleField.CalculationType, loadingValue);
    }, [catalogsInfo.loadingsRef.current.find]);

    useEffect(() => {
        setFieldLoading(CycleField.Types, cycleTypes.loadingsRef.current.find, TypeFormField.multiselect);
    }, [cycleTypes.loadingsRef.current.find]);

    useEffect(() => {
        setFieldLoading(
            CycleField.ProviderGroups,
            providerGroupsInfo.loadingsRef.current.find,
            TypeFormField.multiselect
        );
    }, [providerGroupsInfo.loadingsRef.current.find]);

    useEffect(() => {
        if (!Object.keys(catalogs).includes(CatalogKey.payroll)) return;
        if (!Object.keys(catalogs).includes(CatalogKey.payrollCalculationType)) return;
        if (!Object.keys(catalogs).includes(CatalogKey.cycleTypesForTrueUp)) return;
        fillCatalogsFields();
    }, [catalogs]);

    useEffect(() => {
        fillCycleTypes();
    }, [cycleTypes.data]);

    useEffect(() => {
        fillProviderGroups();
    }, [providerGroupsInfo.data]);

    useEffect(() => {
        initialLoad();
        return () => {
            onCancelGetCatalogData();
            onCancelToken?.(QueryContext.getGroupTypeCycle);
        };
    }, []);

    useEffect(() => {
        const notValidNormal =
            !filteredClient ||
            !selectedPayrollType ||
            !selectedStartDate ||
            !selectedEndDate ||
            !selectedTypes ||
            selectedTypes.length === 0;
        const isTrueUp = selectedPayrollType?.code === PayrollType.TrueUp;
        const notValidTrueUp = !selectedRangeType || !selectedCalculationType;
        if (notValidNormal || (isTrueUp && notValidTrueUp)) {
            disableProviderGroupsField();
            return;
        }
        getProviderGroups();
        return () => {
            onCancelToken?.(QueryContext.getProviderGroupsForCycleCreation);
        };
    }, [
        filteredClient,
        selectedStartDate,
        selectedEndDate,
        selectedTypes,
        selectedPayrollType,
        selectedRangeType,
        selectedCalculationType,
    ]);

    const initialLoad = async () => {
        await Promise.all([getCatalogs(), getGroupTypeCycle()]);
    };

    const onChangeField = (auxFields: IFormField[]) => {
        const [indexPayrollType, indexRangeType, indexEndDate] = getIndexField(auxFields, [
            CycleField.PayrollType,
            CycleField.RangeType,
            DateField.EndDate,
        ]);
        const selectedPayrollType = getCatalogDetail(
            auxFields[indexPayrollType].value,
            catalogs[CatalogKey.payroll] ?? []
        );
        const isTrueUp = selectedPayrollType?.code === PayrollType.TrueUp;
        const startDate = moment(getFieldValue(auxFields, DateField.StartDate));
        if (isTrueUp && startDate) {
            // Validate Selected Range Type (When True-Up)
            const selectedRangeType = getCatalogDetail(
                auxFields[indexRangeType].value,
                catalogs[CatalogKey.cycleTypesForTrueUp] ?? []
            );
            let endValue: moment.Moment = null;
            switch (selectedRangeType?.code as RangeType) {
                case RangeType.MonthlyFree:
                case RangeType.MonthlyFiscal:
                    endValue = startDate.add(1, 'month');
                    break;
                case RangeType.QuarterlyFree:
                case RangeType.QuarterlyFiscal:
                    endValue = startDate.add(3, 'month');
                    break;
            }
            if (endValue) {
                endValue = endValue.subtract(1, 'day');
                if (!moment(auxFields[indexEndDate].value).isSame(endValue, 'day')) {
                    auxFields[indexEndDate].valid = true;
                    auxFields[indexEndDate].value = endValue.toDate();
                }
            }
        }
        setFields(auxFields);
    };

    const onResetForm = () => {
        const auxFields = formRef.current?.onResetForm?.();
        setFields(auxFields);
    };

    const setFieldLoading = (
        field: CycleField,
        loading: boolean,
        fieldType: TypeFormField = TypeFormField.dropdown
    ) => {
        const auxFields = [...fieldsRef.current];
        const index = getIndexField(auxFields, field);
        auxFields[index].config[fieldType].loading = loading;
        setFields(auxFields);
    };

    const fillCatalogsFields = () => {
        const auxFields = [...fieldsRef.current];
        const [indexPayrollType, indexCalcType, indexRangeType] = getIndexField(auxFields, [
            CycleField.PayrollType,
            CycleField.CalculationType,
            CycleField.RangeType,
        ]);
        auxFields[indexPayrollType].extraData = { data: catalogs[CatalogKey.payroll] ?? [] };
        auxFields[indexCalcType].extraData = { data: catalogs[CatalogKey.payrollCalculationType] ?? [] };
        auxFields[indexRangeType].extraData = { data: catalogs[CatalogKey.cycleTypesForTrueUp] ?? [] };
        setFields(auxFields);
    };

    const fillCycleTypes = () => {
        const auxFields = [...fieldsRef.current];
        const indexCycleTypes = getIndexField(auxFields, CycleField.Types);
        const cyclesItems = cycleTypes.getDataList();
        auxFields[indexCycleTypes].extraData = { data: cyclesItems };
        setFields(auxFields);
    };

    const fillProviderGroups = () => {
        const auxFields = [...fieldsRef.current];
        const indexProviderGroups = getIndexField(auxFields, CycleField.ProviderGroups);
        const providerGroupsItems = providerGroupsInfo.getDataList();
        // Select all available groups by default
        auxFields[indexProviderGroups].value = providerGroupsItems
            .flatMap((item) => item.options)
            .filter((item) => !item.disabled)
            .map((item) => item.id);
        auxFields[indexProviderGroups].disabled = false;
        auxFields[indexProviderGroups].valid = true;
        auxFields[indexProviderGroups].onRetryRequest = getProviderGroups;
        auxFields[indexProviderGroups].extraData = { data: providerGroupsItems };
        setFields(auxFields);
    };

    const disableProviderGroupsField = () => {
        const auxFields = [...fieldsRef.current];
        const indexProviderGroups = getIndexField(auxFields, CycleField.ProviderGroups);
        auxFields[indexProviderGroups].value = [];
        auxFields[indexProviderGroups].valid = false;
        auxFields[indexProviderGroups].disabled = true;
        setFields(auxFields);
    };

    return {
        formRef,
        fieldsRef,
        setFields,
        cycleTypes,
        catalogsInfo,
        catalogs,
        providerGroupsInfo,
        onResetForm,
        onChangeField,
    };
};
