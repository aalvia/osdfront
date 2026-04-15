import { consoleLog, generateUuid, onCancelToken, useNavigation } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import { ColumnProps } from 'primereact/column';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    CatalogData,
    DataTableActions,
    DateField,
    FormResult,
    GenericRequestFields,
    GenericResponse,
    IconFamily,
    NavigationPage,
    NotificationAction,
    NotificationData,
    PermissionType,
    ResponseCodeDB,
    ToastActionId,
    TypeDateFormat,
    TypeLoading,
    UUID
} from 'shared-types';
import {
    CatalogKey,
    CompensationAction,
    CreateCycleRequest,
    CycleData,
    CycleField,
    CyclesRequest,
    CyclesResponse,
    CycleStatus,
    QueryContext
} from 'shared-types-product';
import {
    ButtonComponent,
    colors,
    DataTableComponent,
    dateToFormatDate,
    DictionaryContext,
    FormComponent,
    IconComponent,
    NotificationContext,
    TextEllipsisComponent,
    ToastContext,
    truncateText,
    useActivePermission,
    useAlertConfirmHook,
    useLoadingData,
    useSidebarContentHook
} from 'ui-components';

import { CycleDetailsPage, CyclesStyles, useCyclesFiltersHook, useCyclesFormHook } from './';

const toastId = ToastActionId.managements;

export const useCyclesHook = () => {
    const { goBack } = useNavigation();
    const { hideToast, showToast } = useContext(ToastContext);
    const { getLabelLanguage } = useContext(DictionaryContext);
    const { onAddNewNotification, notifications } = useContext(NotificationContext);
    const { hasAccessPermission } = useActivePermission();

    const {
        title,
        newCycleLabel,
        titleCreateCycle,
        generatingCycleLabel,
        payrollLabel,
        cycleTypesLabel,
        createdByLabel,
        messageTitleCycleCreation,
        statusOpen,
        statusPending,
        statusClosed,
        deleteCycleLabel,
        deleteCycleConfirmMessage,
        currentStatusConfirmSubMessage,
        recalculateLabel,
        recalculateCycleLabel,
        recalculateCycleConfirmMessage,
        recalculateCycleConfirmSubMessage,
    } = getLabelLanguage('providers.compensations');

    const { textGoBack } = getLabelLanguage('others');
    const { descriptionLabel, statusLabel, createLabel } = getLabelLanguage('providers.common');
    const { startDateLabel, endDateLabel } = getLabelLanguage('uiComponents.calendar');

    const hasCreatePermission = useMemo(() => {
        return hasAccessPermission(PermissionType.resource, NavigationPage.providersCompensation, AccessType.create);
    }, []);

    const hasDeletePermission = useMemo(() => {
        return hasAccessPermission(PermissionType.resource, NavigationPage.providersCompensation, AccessType.delete);
    }, []);

    const cyclesInfo = useLoadingData<CyclesResponse, CycleData>({ dataKey: 'data' });
    const formHandler = useLoadingData<GenericResponse>();
    const sortConfig = useLoadingData<{
        field: string;
        order: 'asc' | 'desc';
    }>();

    let datatableLoading = cyclesInfo.loadingsRef.current.find;

    const { clientsInfo, filteredSearch, filteredClient, filteredStatus, renderFilters } = useCyclesFiltersHook({
        datatableLoading,
    });

    const handleCloseAlert = (action: AlertAction, data?: Record<string, any>) => {
        if (action === AlertAction.confirm) {
            data?.extraData?.action?.();
        }
    };

    const alert = useAlertConfirmHook({ onClose: handleCloseAlert });
    const alertMaximizable = useAlertConfirmHook({ onClose: handleCloseAlert });

    const {
        formRef,
        fieldsRef: cycleFormFieldsRef,
        cycleTypes,
        catalogsInfo,
        catalogs,
        providerGroupsInfo,
        onResetForm,
        onChangeField,
    } = useCyclesFormHook({ filteredClient });

    datatableLoading ||= cycleTypes.loadingsRef.current.find || catalogsInfo.loadingsRef.current.find;

    const [goToDetail, setGoToDetail] = useState<boolean>(false);
    const [cycleData, setCycleData] = useState<CycleData>(null);
    const [cycleID, setCycleID] = useState<UUID>(null);
    const [rowLoadingIds, setRowLoadingIds] = useState<Record<UUID, boolean>>();

    const [cycleFields] = useState([
        CycleField.Description,
        DateField.StartDate,
        DateField.EndDate,
        CycleField.PayrollType,
        CycleField.Types,
        CycleField.Status,
        CycleField.CreatedBy,
    ]);

    const [columnsExtraProps] = useState<Record<string, ColumnProps>>({
        [CycleField.Status]: {
            headerStyle: { textAlign: 'center' },
        },
    });

    const cycleLabels = useMemo(
        () => [
            descriptionLabel,
            startDateLabel,
            endDateLabel,
            payrollLabel,
            cycleTypesLabel,
            statusLabel,
            createdByLabel,
        ],
        [descriptionLabel, startDateLabel, endDateLabel, payrollLabel, cycleTypesLabel, statusLabel, createdByLabel]
    );

    useEffect(() => {
        if (!cycleData) return;
        cyclesInfo.setData((prevData) => ({
            ...prevData,
            data: prevData.data.map((item) => (item[CycleField.Id] === cycleData[CycleField.Id] ? cycleData : item)),
        }));
    }, [cycleData]);

    useEffect(() => {
        if (notifications.length > 0) {
            for (const notification of notifications) {
                if (notification.data?.actions === NotificationAction.PROVIDERS_GENERATED_CYCLE) {
                    consoleLog('*** Notification - Cycle Generated', notification);
                    getAllCycles();
                }
            }
        }
    }, [notifications]);

    useEffect(() => {
        if (!filteredClient) return;
        getAllCycles();
        return () => {
            cancelGetAllCycles();
        };
    }, [filteredSearch, filteredStatus, filteredClient]);

    const getCycleStatusStyle = (status: CycleStatus) => {
        let color = colors.black;
        switch (status) {
            case CycleStatus.Open:
                color = colors.information;
                break;
            case CycleStatus.Pending:
                color = colors.alert;
                break;
        }
        return {
            color: color,
            backgroundColor: `${color}20`,
        } as React.CSSProperties;
    };

    const getCycleStatusText = (status: CycleStatus) => {
        switch (status) {
            case CycleStatus.Open:
                return statusOpen;
            case CycleStatus.Pending:
                return statusPending;
            case CycleStatus.Closed:
                return statusClosed;
            default:
                return '-';
        }
    };

    const onChangeCycleDetailView = (data: CycleData) => {
        if (rowLoadingIds?.[data[CycleField.Id]]) return;
        setCycleData(data);
        setCycleID(data[CycleField.Id]);
        setGoToDetail(true);
    };

    const handleOpenSidebar = () => {
        sidebar.onChangeDisplay(true, { title: titleCreateCycle });
    };

    const handleCloseSidebar = (action?: AlertAction, data?: Record<string, any>) => {
        action ??= data?.action;
        if (action === AlertAction.confirm) {
            formHandler.setData(null);
            onResetForm();
        }
    };

    const sidebar = useSidebarContentHook({
        onClose: handleCloseSidebar,
    });

    const buildCreateUpdateBody = (data: FormResult, idNotification: string): CreateCycleRequest => {
        const auxData = { ...data.data };
        const providerGroupsForCycle: [] = auxData?.[CycleField.ProviderGroups] ?? [];
        const allGroups = providerGroupsInfo
            .getDataList()
            .flatMap((g) => g.options ?? [])
            .filter((g) => !g.disabled);
        const isAllGroupsSelected = allGroups.length > 0 && providerGroupsForCycle.length === allGroups.length;
        return {
            [CycleField.Client]: filteredClient,
            [CycleField.Description]: auxData?.[CycleField.Description]?.trim(),
            [DateField.StartDate]: auxData?.[DateField.StartDate]?.toISOString(),
            [DateField.EndDate]: auxData?.[DateField.EndDate]?.toISOString(),
            [CycleField.ProviderGroups]: isAllGroupsSelected ? ['*'] : providerGroupsForCycle,
            [CycleField.Types]: auxData?.[CycleField.Types] ?? [],
            [CycleField.PayrollType]: auxData?.[CycleField.PayrollType],
            [CycleField.CalculationType]: auxData?.[CycleField.CalculationType],
            [CycleField.PaidToDate]: auxData?.[CycleField.PaidToDate],
            [CycleField.RangeType]: auxData?.[CycleField.RangeType],
            [CycleField.IdNotification]: idNotification,
        };
    };

    const buildGetCyclesBody = (pagination: boolean = false): CyclesRequest => {
        return {
            [GenericRequestFields.Client]: filteredClient,
            [GenericRequestFields.Search]: filteredSearch?.trim(),
            [GenericRequestFields.Status]: filteredStatus?.length > 0,
            [GenericRequestFields.Order]: sortConfig.data?.order,
            [GenericRequestFields.Field]: sortConfig.data?.field,
            [GenericRequestFields.PageNumber]: pagination ? cyclesInfo.page + 1 : 1,
            [GenericRequestFields.PageSize]: 50,
        };
    };

    const cancelGetAllCycles = () => onCancelToken?.(QueryContext.getAllCycles);

    const getAllCycles = async (pagination: boolean = false) => {
        const canPaginate = cyclesInfo.canPaginate === true && pagination === true;
        if (pagination === true && !canPaginate) return;
        const typeLoading = canPaginate ? TypeLoading.page : TypeLoading.find;
        cyclesInfo.onChangeLoading(true, typeLoading);
        const body = buildGetCyclesBody(canPaginate);
        const result = await ProviderController.getAllCycles(body);
        consoleLog('getAllCycles', result, body);
        if (canPaginate) {
            cyclesInfo.onUpdateDataList(result?.data ?? [], CycleField.Id);
        } else {
            cyclesInfo.setData(result);
            if (result.status === ResponseCodeDB.success) {
                cyclesInfo.onChangePage(true);
            }
        }
        cyclesInfo.onChangeLoading(false, typeLoading);
    };

    const handleResult = (result: any) => {
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            sidebar.onChangeDisplay(false, { action: AlertAction.confirm });
        }
        showToast({
            id: toastId,
            title: titleCreateCycle,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const onSortDataTable = (data = {}) => {
        sortConfig.setData({ ...data });
    };

    const handleCreateCycle = async (data: FormResult) => {
        hideToast(toastId);
        if (!data?.valid) return;
        formHandler.onChangeLoading(true);
        const idNotification = generateUuid();
        const body = buildCreateUpdateBody(data, idNotification);
        const result = await ProviderController.createCycle(body);
        formHandler.setData(result);
        consoleLog('createCycle', result, body);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            const notification: NotificationData = {
                statusCode: '200',
                message: generatingCycleLabel,
                data: {
                    actions: NotificationAction.PROVIDERS_GENERATING_CYCLE,
                    idNotification,
                },
            };
            onAddNewNotification(notification);
        }
        showToast({
            id: toastId,
            title: messageTitleCycleCreation,
            subtitle: result?.message,
            resultCode: result?.status,
        });
        handleResult(result);
        formHandler.onChangeLoading(false);
    };

    const handleDeleteCycle = (data: CycleData) => {
        alert.onChangeDisplay(true, {
            title: deleteCycleLabel,
            message: deleteCycleConfirmMessage,
            subMessage: currentStatusConfirmSubMessage.replace('{0}', getCycleStatusText(data[CycleField.Status])),
            extraData: {
                colorClassName: 'alert',
                action: async () => {
                    const rowId = data[CycleField.Id];
                    setRowLoadingIds((prev) => ({ ...prev, [rowId]: true }));
                    const body = {
                        [CycleField.Id]: rowId,
                    };
                    const result = await ProviderController.deleteCycle(body);
                    consoleLog('deleteCycle', result, body);
                    if (result?.status === ResponseCodeDB.success) {
                        // Remove cycle locally
                        cyclesInfo.dataRef.current.data = cyclesInfo.dataRef.current.data.filter(
                            (item) => item[CycleField.Id] !== rowId
                        );
                        cyclesInfo.setData(cyclesInfo.dataRef.current);
                    }
                    showToast({
                        title: deleteCycleLabel,
                        subtitle: result?.message,
                        resultCode: result?.status ?? ResponseCodeDB.error,
                    });
                    setRowLoadingIds((prev) => ({ ...prev, [rowId]: false }));
                },
            },
        });
    };

    const handleRecalculateCycle = async (data: CycleData) => {
        alert.onChangeDisplay(true, {
            title: recalculateCycleLabel,
            message: recalculateCycleConfirmMessage,
            subMessage: recalculateCycleConfirmSubMessage,
            extraData: {
                colorClassName: 'alert',
                action: async () => {
                    const rowId = data[CycleField.Id];
                    setRowLoadingIds((prev) => ({ ...prev, [rowId]: true }));
                    const body = {
                        [CycleField.Id]: rowId,
                    };
                    const result = await ProviderController.recalculateCycle(body);
                    consoleLog('recalculateCycle', result, body);
                    showToast({
                        title: recalculateCycleLabel,
                        subtitle: result?.message,
                        resultCode: result?.status ?? ResponseCodeDB.error,
                    });
                    setRowLoadingIds((prev) => ({ ...prev, [rowId]: false }));
                },
            },
        });
    };

    const onPressAction = (action: DataTableActions | CompensationAction, data: CycleData) => {
        if (action === DataTableActions.delete) {
            handleDeleteCycle(data);
        } else if (action === CompensationAction.Recalculate) {
            handleRecalculateCycle(data);
        }
    };

    const validateRenderAction = (value: CycleData) => {
        const isOpen = value?.[CycleField.Status] === CycleStatus.Open;
        const isPending = value?.[CycleField.Status] === CycleStatus.Pending;
        let actions = {
            [DataTableActions.delete]: hasDeletePermission && (isOpen || isPending),
            [CompensationAction.Recalculate]: isOpen && false, // Disabled for now
        };
        return actions;
    };

    const renderBodyValue = (data: CycleData, field: string) => {
        let value = data[field];
        if (value && [DateField.StartDate, DateField.EndDate].includes(field as DateField)) {
            value = dateToFormatDate(value, TypeDateFormat.full01);
        } else if (field === CycleField.Status) {
            const statusStyle = getCycleStatusStyle(value);
            const statusText: string = getCycleStatusText(value).toLowerCase();
            return (
                <div className="flex align-items-center justify-content-center">
                    <span style={statusStyle} className={CyclesStyles.StatusBadge}>
                        {statusText}
                    </span>
                </div>
            );
        } else if (field === CycleField.Types && Array.isArray(value)) {
            const simpleTypes: CatalogData[] = [];
            for (const parent of cycleTypes.getDataList()) {
                if (Array.isArray(parent?.options)) {
                    for (const type of parent.options) {
                        simpleTypes.push(type);
                    }
                }
            }
            return (
                <div className={CyclesStyles.CycleTypesContainer}>
                    {value.map((type: string) => (
                        <div key={type} className={CyclesStyles.CycleTypeBadge}>
                            {simpleTypes.find((t) => t.idDetail === type)?.value?.toLowerCase() ?? '-'}
                        </div>
                    ))}
                </div>
            );
        } else if (field === CycleField.PayrollType) {
            const payroll = catalogs[CatalogKey.payroll]?.find((p) => p.idDetail === value);
            value = payroll?.value ?? '-';
        }
        value ??= '-';
        return <TextEllipsisComponent rawText={data[field]} text={truncateText(value)} numberLines={1} />;
    };

    const renderStartContent = useMemo(
        () => (
            <ButtonComponent
                rounded={false}
                icon="pi pi-arrow-left"
                className="btn-white btn-icon"
                iconPos={ButtonIconPosition.left}
                textButton={textGoBack}
                onPressButton={goBack}
            />
        ),
        []
    );

    const renderEndContent = useMemo(() => {
        if (hasCreatePermission) {
            return (
                <div>
                    <ButtonComponent
                        rounded={false}
                        icon="pi pi-plus"
                        textButton={newCycleLabel}
                        className="btn-secondary btn-icon"
                        iconPos={ButtonIconPosition.right}
                        onPressButton={handleOpenSidebar}
                    />
                </div>
            );
        }
    }, [hasCreatePermission]);

    const renderForm = useMemo(() => {
        if (!cycleFormFieldsRef.current) return null;
        return (
            <FormComponent
                ref={formRef}
                fields={cycleFormFieldsRef.current}
                loading={formHandler.loadingsRef.current.find}
                handlerSubmitText={createLabel}
                onChangeField={onChangeField}
                handlerSubmit={handleCreateCycle}
                containerStyle={{
                    padding: '10px',
                }}
            />
        );
    }, [cycleFormFieldsRef.current, formHandler.loadingsRef.current.find, providerGroupsInfo.loadingsRef.current.find]);

    const cyclesDataTable = useMemo(() => {
        return (
            <DataTableComponent
                title={title}
                enableEdit={false}
                enableSearch={false}
                enableCreatedAt={false}
                enableActions={filteredStatus?.length > 0}
                dataKey={CycleField.Id}
                container={{ padding: 0 }}
                loadingIds={rowLoadingIds}
                renderHeader={renderFilters}
                headerRowFields={cycleFields}
                headerRowLabels={cycleLabels}
                columnsExtraProps={columnsExtraProps}
                excludeSortFields={cycleFields.slice(3)}
                sortData={sortConfig.data}
                emptyReason={cyclesInfo.emptyMessage}
                paginate={cyclesInfo.loadingsRef.current.page}
                data={cyclesInfo.getDataList()}
                onPressAction={onPressAction}
                onRetryRequest={getAllCycles}
                onSortDataTable={onSortDataTable}
                onPaginate={() => getAllCycles(true)}
                onRowClick={(e) => onChangeCycleDetailView(e?.data)}
                validateRenderAction={validateRenderAction}
                renderBodyValue={renderBodyValue}
                headerMinWidth={[150, 130, 130, 120, 475]}
                actionContentStyles={{ justifyContent: 'center' }}
                classNameContainer="mainContainer datatable-providers"
                loading={datatableLoading || clientsInfo.loadingsRef.current.find}
                onCancelRequest={cycleTypes.loadingsRef.current.find === false && cancelGetAllCycles}
                moreActionItems={[
                    {
                        code: CompensationAction.Recalculate,
                        name: recalculateLabel,
                        extraData: {
                            icon: <IconComponent family={IconFamily.feather} name="FiRefreshCw" />,
                        },
                    },
                ]}
            />
        );
    }, [
        rowLoadingIds,
        renderFilters,
        filteredClient,
        filteredSearch,
        filteredStatus,
        hasDeletePermission,
        datatableLoading,
        sortConfig.data,
        cyclesInfo.data,
        cyclesInfo.emptyMessage,
        cyclesInfo.loadingsRef.current.page,
        clientsInfo.loadingsRef.current.find,
        catalogsInfo.loadingsRef.current.find,
    ]);

    const renderDetails = useMemo(() => {
        return (
            <CycleDetailsPage
                alert={alert}
                alertMaximizable={alertMaximizable}
                cycleID={cycleID}
                setCycleData={setCycleData}
                filteredClient={filteredClient}
                goBack={() => setGoToDetail(false)}
            />
        );
    }, [cycleID, filteredClient]);

    return {
        alert,
        alertMaximizable,
        sidebar,
        goToDetail,
        renderForm,
        renderDetails,
        cyclesDataTable,
        renderEndContent,
        renderStartContent,
    };
};
