import { consoleLog, formatCurrency, onCancelToken } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import { ColumnProps } from 'primereact/column';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
    AccessType,
    ButtonIconPosition,
    ButtonSize,
    DataTableActions,
    DateField,
    FileDocument,
    FormResult,
    GenericResponse,
    IconFamily,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    ToastActionId,
    ToastData,
    TypeFormField,
    UUID,
} from 'shared-types';
import {
    CatalogKey,
    CompensationAction,
    CompensationData,
    CompensationDetailHeaderData,
    CompensationDetailHeaderField,
    CompensationField,
    CompensationRequest,
    CompensationsResponse,
    CompensationStatus,
    ContractRuleField,
    CycleData,
    CycleDetailsPageProps,
    CycleField,
    CycleRequest,
    CycleResponse,
    CycleStatus,
    DeductionsDetailData,
    DeductionsDetailResponse,
    ProviderDBCode,
    QueryContext,
    UploadDeductionsRequest,
} from 'shared-types-product';
import {
    ButtonComponent,
    colors,
    DataTableComponent,
    DictionaryContext,
    FormComponent,
    getCatalogDetail,
    getIndexField,
    IconComponent,
    stringToDate,
    TextEllipsisComponent,
    ToastContext,
    TooltipComponent,
    truncateText,
    useActivePermission,
    useLoadingData,
} from 'ui-components';

import { CyclesStyles, useCyclesFormHook } from '../';
import { PayrollType } from '../cycles.enum';
import { CycleDetailsStyles } from './';
import { CompensationDetailRow } from './compensation-detail-row.table';
import { useCompensationFieldsHook } from './compensation.fields';
import { DeductionsForm } from './deductions/deductions.form';
import { useSidebarDownloadCompensationsHook } from './sidebar-download.hook';
import { useSidebarEditCompensationHook } from './sidebar-edit.hook';

type HtmlDetailData = {
    id: string;
    className?: string;
    hint?: string;
    children: React.ReactNode;
};
const toastId = ToastActionId.compensations;
const tintAlert = colors.alert as PaletteColors;
const toastConfirmProps = {
    color: tintAlert,
    icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tintAlert} size={25} />,
};
const maxFileSizeDeductions = Number.parseInt(process.env.DEDUCTIONS_MAX_FILE_SIZE || '5242880'); // 5 MB
const acceptedDataFiles =
    '.csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel';

export const useCycleDetailsHook = (props: CycleDetailsPageProps) => {
    const { cycleID, filteredClient, goBack, setCycleData, alert, alertMaximizable } = props;

    const { hasAccessPermission } = useActivePermission();
    const { showToast, hideToast } = useContext(ToastContext);
    const { getLabelLanguage } = useContext(DictionaryContext);

    const {
        cycleHeaderLabel,
        compensationsDetailLabel,
        uploadDeductionsLabel,
        submitAllLabel,
        submitAllCompensationsLabel,
        submitAllConfirmMessage,
        overwriteAllLabel,
        overwriteAllCompensationsLabel,
        overwriteAllConfirmMessage,
        closeAllLabel,
        closeAllCompensationsLabel,
        providerNameLabel,
        workedDaysLabel,
        ruleAmountLabel,
        contractPercLabel,
        calculatedAmountLabel,
        trueUpAmountLabel,
        trueDownLabel,
        paidToDateLabel,
        owedAmountLabel,
        totalOwedLabel,
        guaranteeLabel,
        deductionsLabel,
        statusOpen,
        statusSubmitted,
        statusApproved,
        statusDeclined,
        statusClosed,
        mustBeAttendedLabel,
        toastCompensationsTitle,
        viewDeductionsLabel,
        manageDeductionsLabel,
        messageOverwriteDeductionsFile,
        deleteCompensationLabel,
        deleteCompensationConfirmMessage,
        currentStatusConfirmSubMessage,
        recalculateLabel,
        recalculateCompensationLabel,
        recalculateCompensationConfirmMessage,
        recalculateCompensationConfirmSubMessage,
    } = getLabelLanguage('providers.compensations');
    const { actionsText } = getLabelLanguage('uiComponents.dataTable');
    const { confirmTextButton } = getLabelLanguage('uiComponents.dialogs.dialogConfirm');
    const { textGoBack, downloadText, emptyPageMessageText } = getLabelLanguage('others');
    const { errorMaxFileSize, amountLabel, totalLabel, statusLabel, statusPlaceholder } =
        getLabelLanguage('providers.common');

    const { closeCompFieldsRef } = useCompensationFieldsHook();

    const [compensationFields, setCompensationFields] = useState([]);
    const [compensationLabels, setCompensationLabels] = useState<string[]>([]);
    const [columnsExtraProps, setColumnsExtraProps] = useState<Record<string, ColumnProps>>();

    const hasEditPermission = useMemo(() => {
        return hasAccessPermission(PermissionType.resource, NavigationPage.providersCompensation, AccessType.edit);
    }, []);

    const hasDeletePermission = useMemo(() => {
        return hasAccessPermission(PermissionType.resource, NavigationPage.providersCompensation, AccessType.delete);
    }, []);

    useEffect(() => {
        if (compensationFields && actionsText) {
            const tempColumnsExtraProps: Record<string, ColumnProps> = {};
            const defaultStyle: React.CSSProperties = { textAlign: 'center' };
            tempColumnsExtraProps['actions'] = {
                header: actionsText,
            };
            for (const field of compensationFields) {
                if (field !== CompensationField.ProviderName) {
                    tempColumnsExtraProps[field] = { headerStyle: defaultStyle };
                }
            }
            setColumnsExtraProps(tempColumnsExtraProps);
        }
    }, [actionsText, compensationFields]);

    const actionHandler = useLoadingData();
    const [rowLoadingIds, setRowLoadingIds] = useState<Record<UUID, boolean>>();
    const [showPage, setShowPage] = useState(true);
    const cycleInfo = useLoadingData<CycleResponse, CycleData>({ dataKey: 'data' });
    const compensationsInfo = useLoadingData<CompensationsResponse, CompensationData>({ dataKey: 'data' });
    const uploadDeductionsInfo = useLoadingData<DeductionsDetailResponse, DeductionsDetailData>({ dataKey: 'data' });

    const {
        fieldsRef: cycleFormFieldsRef,
        setFields: setCycleFormFields,
        catalogs,
        cycleTypes,
        catalogsInfo,
    } = useCyclesFormHook({ filteredClient });

    const [activeIndex, setActiveIndex] = useState(0);
    const [expandedRows, setExpandedRows] = useState(null);
    const [fieldSizes] = useState({
        xs: 12,
        sm: 6,
        md: 4,
        lg: 4,
        xl: 4,
        xxl: 4,
        xxxl: 4,
    });

    const indexPayrollType = getIndexField(cycleFormFieldsRef.current, CycleField.PayrollType);
    const selectedPayrollType = useMemo(() => {
        const idDetail = cycleFormFieldsRef.current[indexPayrollType]?.value;
        const catalogPayroll = catalogs?.[CatalogKey.payroll];
        if (idDetail && catalogPayroll) {
            return getCatalogDetail(idDetail, catalogPayroll);
        }
    }, [cycleFormFieldsRef.current[indexPayrollType]?.value, catalogs?.[CatalogKey.payroll]]);

    const isTrueUpCycle = useMemo(() => {
        return selectedPayrollType?.code === PayrollType.TrueUp;
    }, [selectedPayrollType]);

    const isClosedCycle = useMemo(() => {
        const cycleStatus = cycleInfo.getData()?.[CycleField.Status];
        return cycleStatus === CycleStatus.Closed;
    }, [cycleInfo.data]);

    const canEditDeductions = useMemo(() => {
        return !isClosedCycle && hasEditPermission;
    }, [isClosedCycle, hasEditPermission]);

    useEffect(() => {
        if (isTrueUpCycle) {
            setCompensationFields([
                CompensationField.ProviderName,
                CompensationField.Amount,
                CompensationField.Contract,
                CompensationField.Calculated,
                CompensationField.TrueUpAmount,
                CompensationField.PaidToDate,
                CompensationField.OwedAmount,
                CompensationField.Deductions,
                CompensationField.TotalOwed,
                CompensationField.Status,
            ]);
            setCompensationLabels([
                providerNameLabel,
                amountLabel,
                contractPercLabel,
                calculatedAmountLabel,
                trueUpAmountLabel,
                paidToDateLabel,
                owedAmountLabel,
                deductionsLabel,
                totalOwedLabel,
                statusLabel,
            ]);
        } else {
            setCompensationFields([
                CompensationField.ProviderName,
                CompensationField.Amount,
                CompensationField.Contract,
                CompensationField.Calculated,
                CompensationField.Guarantee,
                CompensationField.Deductions,
                CompensationField.Total,
                CompensationField.Status,
            ]);
            setCompensationLabels([
                providerNameLabel,
                amountLabel,
                contractPercLabel,
                calculatedAmountLabel,
                guaranteeLabel,
                deductionsLabel,
                totalLabel,
                statusLabel,
            ]);
        }
    }, [isTrueUpCycle]);

    const indexEndDate = getIndexField(cycleFormFieldsRef.current, DateField.EndDate);
    useEffect(() => {
        const auxFields = [...cycleFormFieldsRef.current];
        auxFields[indexEndDate].readonly = true;
        setCycleFormFields(auxFields);
    }, [cycleFormFieldsRef.current[indexEndDate]?.readonly]);

    useEffect(() => {
        fillFormFields();
        if (cycleInfo.data !== null && !cycleInfo.existData()) {
            setShowPage(false);
        } else {
            setCycleData?.(cycleInfo.getData());
        }
    }, [cycleInfo.data]);

    useEffect(() => {
        initialLoad();
        return () => {
            cancelGetCycleById();
            cancelGetAllCompensations();
        };
    }, [cycleID]);

    useEffect(() => {
        if (cycleInfo.existData() && compensationsInfo.existDataList() && uploadDeductionsInfo.existDataList()) {
            getAllCompensations();
            openDeductionsModal();
            uploadDeductionsInfo.clearDataSession();
        }
    }, [uploadDeductionsInfo.data, compensationsInfo.data, cycleInfo.data, canEditDeductions]);

    const openDeductionsModal = (
        deductionsData?: DeductionsDetailData[],
        headerID?: UUID,
        callback?: (data: any) => void
    ) => {
        const onSaveDeductions = (data: any) => {
            getAllCompensations();
            callback?.(data);
            alertMaximizable.onChangeDisplay(false);
        };
        const tintSecondary = colors.secondary as PaletteColors;
        const deductions = deductionsData ?? uploadDeductionsInfo.getDataList();
        const compensations = compensationsInfo.getDataList();
        alertMaximizable.onChangeDisplay(true, {
            color: tintSecondary,
            title: canEditDeductions ? manageDeductionsLabel : viewDeductionsLabel,
            message: (
                <DeductionsForm
                    headerID={headerID}
                    callback={onSaveDeductions}
                    deductions={deductions}
                    compensations={compensations}
                    cycleData={cycleInfo.getData()}
                    canEdit={canEditDeductions}
                />
            ),
            containerStyles: {
                height: '100%',
            },
            extraData: {
                maximizable: true,
                enableClose: true,
                renderAction: () => null,
                colorClassName: 'secondary',
                className: 'custom-dialog-maximized custom-dialog-lg-width',
                headerStyle: {
                    textAlign: 'left',
                },
            },
        });
    };

    const getCompensationStatusStyle = (status: CompensationStatus) => {
        let color = colors.black;
        switch (status) {
            case CompensationStatus.Open:
                color = colors.information;
                break;
            case CompensationStatus.Submitted:
                color = colors.alert;
                break;
            case CompensationStatus.Approved:
                color = colors.success;
                break;
            case CompensationStatus.Declined:
                color = colors.warning;
                break;
        }
        return {
            color: color,
            backgroundColor: `${color}20`,
        };
    };

    const getCompensationStatusText = (status: CompensationStatus) => {
        switch (status) {
            case CompensationStatus.Open:
                return statusOpen;
            case CompensationStatus.Submitted:
                return statusSubmitted;
            case CompensationStatus.Approved:
                return statusApproved;
            case CompensationStatus.Declined:
                return statusDeclined;
            case CompensationStatus.Closed:
                return statusClosed;
            default:
                return '-';
        }
    };

    const fillFormFields = () => {
        const auxFields = [...cycleFormFieldsRef.current];
        if (auxFields.length === 0) return;

        if (auxFields.at(-1)?.field !== CycleField.Status) {
            auxFields.push({
                value: null,
                active: true,
                label: statusLabel,
                placeholder: statusPlaceholder,
                type: TypeFormField.input,
                field: CycleField.Status,
            });
        }
        for (const field of auxFields) {
            field.readonly = true;
            if (field.config) {
                field.config.sizes = fieldSizes;
            } else {
                field.config = {
                    sizes: fieldSizes,
                };
            }
            const value = cycleInfo.getData()?.[field.field];
            switch (field.field) {
                case DateField.StartDate:
                case DateField.EndDate:
                    field.value = value ? stringToDate(value) : null;
                    break;
                case CycleField.Status:
                    field.value = CycleStatus[value];
                    break;
                case CycleField.ProviderGroups:
                    field.active = false;
                    break;
                default:
                    field.value = value;
            }
        }
        setCycleFormFields(auxFields);
    };

    const onTabChange = (e) => {
        setActiveIndex(e.index);
    };

    const onPressAction = (action: DataTableActions | CompensationAction, data: CompensationData) => {
        if (action === DataTableActions.update) {
            handleOpenEditSidebar(data);
        } else if (action === DataTableActions.delete) {
            handleDeleteCompensation(data);
        } else if (action === CompensationAction.Recalculate) {
            handleRecalculateCompensation(data);
        }
    };

    const toggleRowExpansion = (event) => {
        const rowData = event.data;
        const rowID = rowData[CompensationField.Id];
        if (rowLoadingIds?.[rowID]) {
            return;
        }
        setExpandedRows((prev) => {
            let newExpandedRows = { ...prev };
            if (newExpandedRows[rowID]) {
                delete newExpandedRows[rowID];
            } else {
                newExpandedRows[rowID] = rowData;
            }
            return newExpandedRows;
        });
    };

    const initialLoad = async () => {
        await Promise.all([getCycleById(cycleID), getAllCompensations()]);
    };

    const cancelGetCycleById = () => onCancelToken?.(QueryContext.getCycleById);

    const getCycleById = async (cycleID: UUID) => {
        cycleInfo.onChangeLoading(true);
        const body: CycleRequest = {
            [CycleField.Id]: cycleID,
        };
        const result = await ProviderController.getCycleById(body);
        consoleLog('getCycleById', result, body);
        cycleInfo.setData(result);
        cycleInfo.onChangeLoading(false);
    };

    const cancelGetAllCompensations = () => onCancelToken?.(QueryContext.getAllCompensations);

    const getAllCompensations = async () => {
        compensationsInfo.onChangeLoading(true);
        const body = {
            [CycleField.Id]: cycleID,
        };
        const result = await ProviderController.getAllCompensations(body);
        consoleLog('getAllCompensations', result, body);
        compensationsInfo.setData(result);
        compensationsInfo.onChangeLoading(false);
    };

    const getCompensationById = async (id: UUID) => {
        setRowLoadingIds((prev) => ({ ...prev, [id]: true }));
        const body: CompensationRequest = {
            [CompensationField.Id]: id,
        };
        const result = await ProviderController.getCompensationById(body);
        consoleLog('getCompensationById', result, body);
        if (result?.status === ResponseCodeDB.success) {
            compensationsInfo.updateDataListById(result.data, CompensationField.Id);
            // Update cycle info in case status was changed
            getCycleById(cycleID);
        } else {
            showToastForCompensations({
                subtitle: result?.message,
                resultCode: result?.status ?? ResponseCodeDB.error,
            });
        }
        setRowLoadingIds((prev) => ({ ...prev, [id]: false }));
    };

    const handleDeleteCompensation = (data: CompensationData) => {
        alert.onChangeDisplay(true, {
            ...toastConfirmProps,
            title: deleteCompensationLabel,
            message: deleteCompensationConfirmMessage,
            subMessage: currentStatusConfirmSubMessage.replace(
                '{0}',
                getCompensationStatusText(data[CompensationField.Status])
            ),
            extraData: {
                colorClassName: 'alert',
                action: async () => {
                    const rowId = data[CompensationField.Id];
                    actionHandler.onChangeLoading(true);
                    setRowLoadingIds((prev) => ({ ...prev, [rowId]: true }));
                    const body = {
                        [CompensationField.Id]: rowId,
                    };
                    const result = await ProviderController.deleteCompensation(body);
                    consoleLog('deleteCompensation', result, body);
                    if (result?.status === ResponseCodeDB.success) {
                        // Remove compensation locally
                        compensationsInfo.dataRef.current.data = compensationsInfo.dataRef.current.data.filter(
                            (item) => item[CompensationField.Id] !== rowId
                        );
                        compensationsInfo.setData(compensationsInfo.dataRef.current);
                    }
                    showToastForCompensations({
                        title: deleteCompensationLabel,
                        subtitle: result?.message,
                        resultCode: result?.status ?? ResponseCodeDB.error,
                    });
                    setRowLoadingIds((prev) => ({ ...prev, [rowId]: false }));
                    actionHandler.onChangeLoading(false);
                },
            },
        });
    };

    const handleRecalculateCompensation = (data: CompensationData) => {
        alert.onChangeDisplay(true, {
            ...toastConfirmProps,
            title: recalculateCompensationLabel,
            message: recalculateCompensationConfirmMessage,
            subMessage: recalculateCompensationConfirmSubMessage,
            extraData: {
                colorClassName: 'alert',
                action: async () => {
                    const rowId = data[CompensationField.Id];
                    actionHandler.onChangeLoading(true);
                    setRowLoadingIds((prev) => ({ ...prev, [rowId]: true }));
                    const body = {
                        [CompensationField.Id]: rowId,
                    };
                    const result = await ProviderController.recalculateCompensation(body);
                    consoleLog('recalculateCompensation', result, body);
                    if (result?.status === ResponseCodeDB.success) {
                        // Reload compensation to get updated data
                        await getCompensationById(rowId);
                    }
                    showToastForCompensations({
                        title: recalculateCompensationLabel,
                        subtitle: result?.message,
                        resultCode: result?.status ?? ResponseCodeDB.error,
                    });
                    setRowLoadingIds((prev) => ({ ...prev, [rowId]: false }));
                    actionHandler.onChangeLoading(false);
                },
            },
        });
    };

    const detailToHtmlTable = (data: HtmlDetailData[]) => {
        return (
            <table className={CycleDetailsStyles.FormulaTable}>
                <tbody>
                    <tr>
                        {data.map((item, i) => (
                            <td key={`${item.id}_${i}`} className={item.className}>
                                {item.children}
                            </td>
                        ))}
                    </tr>
                    <tr>
                        {data.map((item, i) => (
                            <td key={`${item.id}_hint_${i}`} className={CycleDetailsStyles.FormulaHint}>
                                {item.hint}
                            </td>
                        ))}
                    </tr>
                </tbody>
            </table>
        );
    };

    const renderCurrencyColumn = (data: CompensationData, field: string, totalAlignedRight?: boolean) => {
        let value = data[field];
        let isNegative = false;
        if (value <= 0) {
            isNegative = true;
        }
        value = formatCurrency(value ?? 0, 'USD');
        const isTrueUpAmountCalc = !data[CompensationField.Contract];
        const isTrueDownRule = data[CompensationField.IsTrueDown] === true;
        const amountValue = data[CompensationField.Amount] ?? 0;
        const trueUpAmountValue = data[CompensationField.TrueUpAmount] ?? 0;
        const isDeductionsField = CompensationField.Deductions === field;
        const workedDays = data[CompensationField.WorkedDays];
        const successColorClass = isDeductionsField ? CycleDetailsStyles.SuccessText : null;
        const colorClass = isNegative ? CycleDetailsStyles.DangerText : successColorClass;
        const multiplyDetail: HtmlDetailData = {
            id: 'multiplyDetail',
            children: '\u00d7',
            className: CycleDetailsStyles.Bold,
        };
        const minusDetail: HtmlDetailData = {
            id: 'minusDetail',
            children: '\u2212',
            className: CycleDetailsStyles.Bold,
        };
        const lessThanDetail: HtmlDetailData = {
            id: 'lessThanDetail',
            children: '<',
            hint: trueDownLabel,
            className: CycleDetailsStyles.Bold,
        };
        const workedDaysDetail: HtmlDetailData = {
            id: CompensationField.WorkedDays,
            hint: workedDaysLabel,
            children: workedDays,
        };
        const ruleAmountDetail: HtmlDetailData = {
            id: ContractRuleField.Amount,
            hint: ruleAmountLabel,
            children: formatCurrency(data[ContractRuleField.Amount] ?? 0, 'USD'),
        };
        const amountDetail: HtmlDetailData = {
            id: CompensationField.Amount,
            hint: amountLabel,
            children: formatCurrency(amountValue, 'USD'),
        };
        const contractRateDetail: HtmlDetailData = {
            id: CompensationField.Contract,
            hint: contractPercLabel,
            children: `${data[CompensationField.Contract] ?? 0}%`,
        };
        const calculatedDetail: HtmlDetailData = {
            id: CompensationField.Calculated,
            hint: calculatedAmountLabel,
            children: formatCurrency(data[CompensationField.Calculated] ?? 0, 'USD'),
        };
        const paidToDateDetail: HtmlDetailData = {
            id: CompensationField.PaidToDate,
            hint: paidToDateLabel,
            children: formatCurrency(data[CompensationField.PaidToDate] ?? 0, 'USD'),
        };
        const trueUpAmountDetail: HtmlDetailData = {
            id: CompensationField.TrueUpAmount,
            hint: trueUpAmountLabel,
            children: formatCurrency(trueUpAmountValue, 'USD'),
        };
        const owedAmountDetail: HtmlDetailData = {
            id: CompensationField.OwedAmount,
            hint: owedAmountLabel,
            children: formatCurrency(data[CompensationField.OwedAmount] ?? 0, 'USD'),
        };
        const deductionsDetail: HtmlDetailData = {
            id: CompensationField.Deductions,
            hint: deductionsLabel,
            children: formatCurrency(data[CompensationField.Deductions] ?? 0, 'USD'),
        };

        let tooltipContent: React.ReactNode = null;
        switch (field) {
            case CompensationField.Amount:
                if (!isTrueUpCycle && workedDays) {
                    tooltipContent = detailToHtmlTable([workedDaysDetail]);
                }
                break;
            case CompensationField.Calculated:
                tooltipContent = detailToHtmlTable([amountDetail, multiplyDetail, contractRateDetail]);
                break;
            case CompensationField.Guarantee:
                tooltipContent = detailToHtmlTable([
                    workedDaysDetail,
                    multiplyDetail,
                    ruleAmountDetail,
                    minusDetail,
                    calculatedDetail,
                ]);
                break;
            case CompensationField.OwedAmount: {
                const isTrueDownAmount = !isTrueDownRule && amountValue < trueUpAmountValue;
                if (isTrueDownAmount) {
                    tooltipContent = detailToHtmlTable([amountDetail, lessThanDetail, trueUpAmountDetail]);
                } else if (isTrueUpAmountCalc) {
                    tooltipContent = detailToHtmlTable([trueUpAmountDetail, minusDetail, paidToDateDetail]);
                } else {
                    tooltipContent = detailToHtmlTable([calculatedDetail, minusDetail, paidToDateDetail]);
                }
                break;
            }
            case CompensationField.TotalOwed:
                tooltipContent = detailToHtmlTable([owedAmountDetail, minusDetail, deductionsDetail]);
        }
        return (
            <TooltipComponent version="v2" content={tooltipContent}>
                <div
                    className={`w-full ${CycleDetailsStyles.Currency} ${colorClass}`}
                    style={{ textAlign: totalAlignedRight ? 'right' : 'center' }}
                >
                    {value}
                </div>
            </TooltipComponent>
        );
    };

    const renderStatusColumn = (data: CompensationData, status: CompensationStatus) => {
        const statusStyle = getCompensationStatusStyle(status);
        const statusText: string = getCompensationStatusText(status).toLowerCase();
        const showWarning = data[CompensationField.NeedAttention] === true;
        return (
            <TooltipComponent content={showWarning ? mustBeAttendedLabel : null}>
                <div className="flex align-items-center justify-content-center">
                    <div style={statusStyle} className={CyclesStyles.StatusBadge}>
                        {statusText}
                        {showWarning && (
                            <i
                                className="pi pi-exclamation-triangle ml-1"
                                style={{ fontSize: '12px', color: colors.warning }}
                            />
                        )}
                    </div>
                </div>
            </TooltipComponent>
        );
    };

    const renderBodyValue = (
        data: CompensationData | CompensationDetailHeaderData,
        field: string,
        totalAlignedRight?: boolean
    ) => {
        let value = data[field];
        const hasValue = !!value || value === 0;
        if (
            hasValue &&
            [
                CompensationField.Amount,
                CompensationField.Calculated,
                CompensationField.TrueUpAmount,
                CompensationField.PaidToDate,
                CompensationField.OwedAmount,
                CompensationField.TotalOwed,
                CompensationField.Guarantee,
                CompensationField.Deductions,
                CompensationField.Total,
            ].includes(field as any)
        ) {
            return renderCurrencyColumn(data as CompensationData, field, totalAlignedRight);
        } else if (hasValue && [CompensationField.Contract].includes(field as any)) {
            value = `${value ?? 0}%`;
        } else if (field === CompensationField.Status) {
            return renderStatusColumn(data as CompensationData, value);
        }
        value ??= '-';
        return (
            <TextEllipsisComponent
                textStyle={{
                    width: '100%',
                    textAlign: [CompensationField.ProviderName, CompensationDetailHeaderField.PracticeName].includes(
                        field as any
                    )
                        ? 'left'
                        : 'center',
                }}
                numberLines={1}
                rawText={data[field]}
                text={truncateText(value)}
            />
        );
    };

    const renderStartContent = useMemo(
        () => (
            <ButtonComponent
                rounded={false}
                textButton={textGoBack}
                onPressButton={goBack}
                icon="pi pi-arrow-left"
                className="btn-white btn-icon"
                container={{ borderRadius: 10 }}
                iconPos={ButtonIconPosition.left}
            />
        ),
        []
    );

    const renderForm = useMemo(
        () => (
            <FormComponent
                className="w-full"
                fields={cycleFormFieldsRef.current}
                loadingView={cycleInfo.loadingsRef.current.find}
                renderBottomSubmitForm={() => <></>}
            />
        ),
        [
            cycleFormFieldsRef.current,
            cycleInfo.loadingsRef.current.find,
            cycleTypes.loadingsRef.current.find,
            catalogsInfo.loadingsRef.current.find,
        ]
    );

    const showToastForCompensations = (toastData: Partial<ToastData>) => {
        hideToast(toastId);
        showToast({
            ...toastData,
            id: toastId,
            title: toastData.title || toastCompensationsTitle,
        } as ToastData);
    };

    const {
        sidebar: sidebarEdit,
        renderCompensationForm,
        handleOpen: handleOpenEditSidebar,
    } = useSidebarEditCompensationHook({
        alert,
        canEditDeductions,
        openDeductionsModal,
        showToast: showToastForCompensations,
        handleEditedData: getCompensationById,
    });

    const {
        renderDownloadForm,
        sidebar: sidebarDownload,
        handleOpen: handleOpenDownloadSidebar,
    } = useSidebarDownloadCompensationsHook({
        originalFields: compensationFields,
        originalLabels: compensationLabels,
        compensationsData: compensationsInfo.getDataList(),
        cycleData: cycleInfo.getData(),
        showToast: showToastForCompensations,
        renderBodyValue,
    });

    const handleActionResult = async (result: GenericResponse) => {
        showToastForCompensations({
            subtitle: result.message,
            resultCode: result.status ?? ResponseCodeDB.error,
        });
        if (result.status === ResponseCodeDB.success) {
            await initialLoad();
        }
        actionHandler.onChangeLoading(false);
    };

    const handleSubmitCloseAllCompensations = async (formData: FormResult) => {
        hideToast(toastId);
        if (!formData.valid) return;
        alert.onChangeDisplay(false);
        actionHandler.onChangeLoading(true);
        const body = {
            [CycleField.Id]: cycleID,
            [CompensationField.ClosedAt]: formData.data[CompensationField.ClosedAt]?.toISOString(),
        };
        const result = await ProviderController.closeAllCompensations(body);
        consoleLog('closeAllCompensations', result, body);
        handleActionResult(result);
    };

    const handleSubmitAllCompensations = async () => {
        alert.onChangeDisplay(true, {
            ...toastConfirmProps,
            title: submitAllCompensationsLabel,
            message: submitAllConfirmMessage,
            extraData: {
                closeable: true,
                enableClose: true,
                colorClassName: 'alert',
                action: async () => {
                    actionHandler.onChangeLoading(true);
                    const body = {
                        [CycleField.Id]: cycleID,
                    };
                    const result = await ProviderController.submitAllCompensations(body);
                    consoleLog('submitAllCompensations', result, body);
                    handleActionResult(result);
                },
            },
        });
    };

    const handleOverwriteAllCompensations = async () => {
        alert.onChangeDisplay(true, {
            ...toastConfirmProps,
            title: overwriteAllCompensationsLabel,
            message: overwriteAllConfirmMessage,
            extraData: {
                closeable: true,
                enableClose: true,
                colorClassName: 'alert',
                action: async () => {
                    actionHandler.onChangeLoading(true);
                    const body = {
                        [CycleField.Id]: cycleID,
                    };
                    const result = await ProviderController.overwriteAllCompensations(body);
                    consoleLog('overwriteAllCompensations', result, body);
                    handleActionResult(result);
                },
            },
        });
    };

    const handleCloseAllCompensations = async () => {
        alert.onChangeDisplay(true, {
            ...toastConfirmProps,
            title: closeAllCompensationsLabel,
            message: (
                <FormComponent
                    className="w-full"
                    fields={closeCompFieldsRef.current}
                    handlerSubmitText={confirmTextButton}
                    handlerSubmit={handleSubmitCloseAllCompensations}
                />
            ),
            extraData: {
                closeable: true,
                enableClose: true,
                renderAction: () => <div style={{ height: '20px' }} />,
            },
        });
    };

    const convertToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    };

    const getFileSubstring = (value: string, search = '.', index = 1): string => {
        const parts = value.split(search);
        return parts.length > 1 ? parts[parts.length - index] : 'unknown';
    };

    const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            let isValid = true;
            const files = Array.from(event.target.files);
            const result: FileDocument[] = await Promise.all(
                files.map(async (file) => {
                    if (file.size > maxFileSizeDeductions) {
                        isValid = false;
                        const sizeInMB = (maxFileSizeDeductions / (1024 * 1024)).toFixed(0);
                        showToastForCompensations({
                            subtitle: errorMaxFileSize.replaceAll('{0}', sizeInMB),
                            resultCode: ResponseCodeDB.error,
                        });
                        return;
                    }
                    let base64 = await convertToBase64(file);
                    base64 = getFileSubstring(base64, ',');
                    return {
                        base64,
                        name: file.name,
                        mimeType: file.type,
                    };
                })
            );
            if (!isValid) return;
            return uploadDeductions(result[0]);
        }
    };

    const handleFileUpload = () => {
        const fileInput: HTMLInputElement = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = acceptedDataFiles;
        fileInput.onchange = handleFileSelect as any;
        fileInput.click();
    };

    const uploadDeductions = async (file: FileDocument) => {
        uploadDeductionsInfo.onChangeLoading(true);
        const payrollTypeFromCycle = cycleInfo.getData()?.[CycleField.PayrollType];

        const body: UploadDeductionsRequest = {
            [CycleField.Id]: cycleID,
            [CycleField.DeductionsFile]: file,
            [CycleField.PayrollType]: payrollTypeFromCycle,
        };
        const result = await ProviderController.uploadDeductions(body);
        uploadDeductionsInfo.setData(result);
        consoleLog('uploadDeductions', result, body);
        if (result?.rawStatus === ProviderDBCode.existingDeductionsDetails) {
            // Show confirmation alert (overwrite existing deductions)
            alert.onChangeDisplay(true, {
                ...toastConfirmProps,
                title: result?.message,
                message: messageOverwriteDeductionsFile,
                extraData: {
                    colorClassName: 'alert',
                    action: async () => {
                        uploadDeductionsInfo.onChangeLoading(true);
                        // Retry upload with overwrite flag
                        const overwriteBody: UploadDeductionsRequest = {
                            ...body,
                            overwrite: true,
                        };
                        const overwriteResult = await ProviderController.uploadDeductions(overwriteBody);
                        uploadDeductionsInfo.setData(overwriteResult);
                        consoleLog('uploadDeductions (overwrite)', overwriteResult, overwriteBody);
                        showToastForCompensations({
                            title: deductionsLabel,
                            subtitle: overwriteResult?.message,
                            resultCode: overwriteResult?.status ?? ResponseCodeDB.error,
                        });
                        uploadDeductionsInfo.onChangeLoading(false);
                    },
                },
            });
        } else {
            showToastForCompensations({
                title: deductionsLabel,
                subtitle: result?.message,
                resultCode: result?.status ?? ResponseCodeDB.error,
            });
        }
        uploadDeductionsInfo.onChangeLoading(false);
    };

    const validateRenderAction = (value: CompensationData) => {
        const isOpen = value?.[CompensationField.Status] === CompensationStatus.Open;
        const isClosed = value?.[CompensationField.Status] === CompensationStatus.Closed;
        let actions = {
            [DataTableActions.update]: true,
            [DataTableActions.delete]: hasDeletePermission && !isClosedCycle && !isClosed,
            [CompensationAction.Recalculate]: isOpen && false, // Disabled for now
        };
        return actions;
    };

    const renderHeader = useMemo(() => {
        const details = compensationsInfo.getDataList();
        const hasDetails = details.length > 0;
        const canCloseAll =
            hasDetails && details.every((item) => item[CompensationField.Status] === CompensationStatus.Approved);
        const canSubmitAll = details.some((item) => item[CompensationField.Status] === CompensationStatus.Open);
        const canOverwriteAll = details.some(
            (item) =>
                item[CompensationField.Status] === CompensationStatus.Submitted &&
                !item[CompensationField.NeedAttention]
        );
        const loadingElsewhere = cycleInfo.loadingsRef.current.find || compensationsInfo.loadingsRef.current.find;
        return (
            <div className="flex justify-content-between align-items-center mt-3 mb-2">
                <h3 className={`my-0 ${CycleDetailsStyles.SectionHeader}`}>{compensationsDetailLabel}</h3>
                <div className="flex flex-row gap-2">
                    {isClosedCycle ? (
                        <ButtonComponent
                            rounded={false}
                            icon="pi pi-download"
                            className="btn-icon"
                            size={ButtonSize.sm}
                            disable={!hasDetails}
                            textButton={downloadText}
                            loading={loadingElsewhere}
                            iconPos={ButtonIconPosition.right}
                            onPressButton={handleOpenDownloadSidebar}
                        />
                    ) : (
                        cycleInfo.existData() && (
                            <>
                                <ButtonComponent
                                    rounded={false}
                                    icon="pi pi-upload"
                                    className="btn-primary btn-icon"
                                    size={ButtonSize.sm}
                                    disable={!canEditDeductions}
                                    textButton={uploadDeductionsLabel}
                                    onPressButton={handleFileUpload}
                                    iconPos={ButtonIconPosition.right}
                                    loading={
                                        cycleInfo.loadingsRef.current.find ||
                                        uploadDeductionsInfo.loadingsRef.current.find
                                    }
                                />
                                <ButtonComponent
                                    rounded={false}
                                    icon="pi pi-send"
                                    className="btn-alert btn-icon"
                                    size={ButtonSize.sm}
                                    disable={!canSubmitAll}
                                    textButton={submitAllLabel}
                                    iconPos={ButtonIconPosition.right}
                                    onPressButton={handleSubmitAllCompensations}
                                    loading={loadingElsewhere || actionHandler.loadingsRef.current.find}
                                />
                                <ButtonComponent
                                    rounded={false}
                                    icon="pi pi-check"
                                    className="btn-success btn-icon"
                                    size={ButtonSize.sm}
                                    disable={!canOverwriteAll}
                                    textButton={overwriteAllLabel}
                                    iconPos={ButtonIconPosition.right}
                                    onPressButton={handleOverwriteAllCompensations}
                                    loading={loadingElsewhere || actionHandler.loadingsRef.current.find}
                                />
                                <ButtonComponent
                                    rounded={false}
                                    icon="pi pi-times"
                                    className="btn-warning btn-icon"
                                    size={ButtonSize.sm}
                                    disable={!canCloseAll}
                                    textButton={closeAllLabel}
                                    iconPos={ButtonIconPosition.right}
                                    onPressButton={handleCloseAllCompensations}
                                    loading={loadingElsewhere || actionHandler.loadingsRef.current.find}
                                />
                            </>
                        )
                    )}
                </div>
            </div>
        );
    }, [
        cycleID,
        isClosedCycle,
        rowLoadingIds,
        canEditDeductions,
        cycleInfo.loadingsRef.current.find,
        actionHandler.loadingsRef.current.find,
        compensationsInfo.loadingsRef.current.find,
        uploadDeductionsInfo.loadingsRef.current.find,
    ]);

    const renderDataTable = useMemo(() => {
        return (
            <DataTableComponent
                enableActions
                enableExpander
                enableSearch={false}
                enableCreatedAt={false}
                loadingIds={rowLoadingIds}
                expandedRows={expandedRows}
                onRetryRequest={initialLoad}
                onPressAction={onPressAction}
                onRowClick={toggleRowExpansion}
                renderBodyValue={renderBodyValue}
                setExpandedRows={setExpandedRows}
                dataKey={CompensationField.Id}
                headerRowFields={compensationFields}
                headerRowLabels={compensationLabels}
                columnsExtraProps={columnsExtraProps}
                data={compensationsInfo.getDataList()}
                validateRenderAction={validateRenderAction}
                emptyReason={compensationsInfo.emptyMessage}
                actionContentStyles={{ justifyContent: 'center' }}
                headerMinWidth={[160, 120, 120, 120, 120, 120, 120]}
                classNameContainer="mainContainer datatable-providers"
                loading={compensationsInfo.loadingsRef.current.find || catalogsInfo.loadingsRef.current.find}
                container={{
                    padding: 0,
                    minHeight: 'calc(100vh - 225px)',
                }}
                moreActionItems={[
                    {
                        code: CompensationAction.Recalculate,
                        name: recalculateLabel,
                        extraData: {
                            icon: <IconComponent family={IconFamily.feather} name="FiRefreshCw" />,
                        },
                    },
                ]}
                renderExpanderTemplate={(data: CompensationData) => (
                    <CompensationDetailRow
                        compensationData={data}
                        isTrueUpCycle={isTrueUpCycle}
                        cycleData={cycleInfo.getData()}
                        key={data[CompensationField.Id]}
                        getStatusStyle={getCompensationStatusStyle}
                        renderBodyValue={(data, field) => renderBodyValue(data, field, true)}
                    />
                )}
            />
        );
    }, [
        expandedRows,
        rowLoadingIds,
        isTrueUpCycle,
        isClosedCycle,
        columnsExtraProps,
        compensationFields,
        compensationLabels,
        hasDeletePermission,
        compensationsInfo.data,
        compensationsInfo.emptyMessage,
        compensationsInfo.loadingsRef.current.find,
        catalogsInfo.loadingsRef.current.find,
    ]);

    return {
        alert,
        alertMaximizable,
        showPage,
        activeIndex,
        cycleHeaderLabel,
        emptyPageMessageText,
        renderForm,
        renderHeader,
        renderDataTable,
        renderStartContent,
        renderDownloadForm,
        renderCompensationForm,
        sidebarEdit,
        sidebarDownload,
        onTabChange,
    };
};
