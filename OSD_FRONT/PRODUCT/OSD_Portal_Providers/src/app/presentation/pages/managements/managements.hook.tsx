import { consoleLog, onCancelToken, useNavigation } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import { InputSwitch } from 'primereact/inputswitch';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    DataTableActions,
    DateField,
    FormResult,
    GenericRequestFields,
    GenericResponse,
    IconFamily,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    StatusType,
    ToastActionId,
    TypeDateFormat,
    TypeLoading,
} from 'shared-types';
import {
    ChangeStatusManagementRequest,
    CreateUpdateManagementRequest,
    GroupAction,
    ManagementData,
    ManagementDetailData,
    ManagementDetailRequest,
    ManagementDetailResponse,
    ManagementField,
    ManagementRequest,
    ManagementResponse,
    ProviderDBCode,
    QueryContext,
    SaveManagementRequest,
} from 'shared-types-product';
import {
    ButtonComponent,
    colors,
    DataTableComponent,
    dateToFormatDate,
    DictionaryContext,
    FormComponent,
    IconComponent,
    TextEllipsisComponent,
    ToastContext,
    TooltipComponent,
    truncateText,
    useActivePermission,
    useAlertConfirmHook,
    useLoadingData,
    useSidebarContentHook,
} from 'ui-components';

import { FilterManagement, useManagementsFiltersHook, useManagementsFormHook } from './';

const toastId = ToastActionId.managements;
const tintAlert = colors.alert as PaletteColors;

export const useManagementsHook = () => {
    const { goBack } = useNavigation();
    const { hasAccessPermission } = useActivePermission();
    const { hideToast, showToast } = useContext(ToastContext);
    const { getLabelLanguage } = useContext(DictionaryContext);

    const {
        title,
        specialtyLabel,
        newGroupLabel,
        viewGroupLabel,
        createGroupLabel,
        updateGroupLabel,
        manageGroupLabel,
        messageSaveGroup,
        groupCreationLabel,
        groupEditionLabel,
        messageExistingGroup,
    } = getLabelLanguage('providers.managements');

    const {
        lastNameLabel,
        firstNameLabel,
        pmsStatusLabel,
        pmsTypeLabel,
        groupLabel,
        modifiedLabel,
        createLabel,
        updateLabel,
    } = getLabelLanguage('providers.common');

    const { activateLabel, deactivateLabel } = getLabelLanguage('uiComponents.switch');
    const { alertMessage } = getLabelLanguage('uiComponents.dialogs.dialogConfirm');

    const { textGoBack } = getLabelLanguage('others');

    const [managementLabels] = useState<string[]>([
        lastNameLabel,
        firstNameLabel,
        pmsStatusLabel,
        pmsTypeLabel,
        specialtyLabel,
        groupLabel,
        modifiedLabel,
    ]);

    const [managementFields] = useState<string[]>([
        ManagementField.LastName,
        ManagementField.FirstName,
        ManagementField.PmsStatus,
        ManagementField.PmsType,
        ManagementField.Specialty,
        ManagementField.Group,
        ManagementField.UpdatedAt,
    ]);

    const groupStatusInfo = useLoadingData();
    const sortConfig = useLoadingData<Record<string, any>>();
    const createUpdateData = useLoadingData<GenericResponse>();
    const managementsInfo = useLoadingData<ManagementResponse, ManagementData>({ dataKey: 'data' });
    const management = useLoadingData<ManagementDetailResponse, ManagementDetailData>({ dataKey: 'data' });

    const { filteredSearch, filteredType, filteredClient, filteredStatus, renderFilters } = useManagementsFiltersHook({
        datatableLoading: managementsInfo.loadingsRef.current.find,
    });

    const [sidebarFormAction, setSidebarFormAction] = useState<DataTableActions | GroupAction>(null);
    const [hasEditedGroup, setHasEditedGroup] = useState<boolean>(false);
    const [selectedProviders, setSelectedProviders] = useState<ManagementData[]>([]);
    const [selectedItem, setSelectedItem] = useState<ManagementData>(null);

    const isNew = useMemo(() => sidebarFormAction === DataTableActions.create, [sidebarFormAction]);
    const isViewForm = useMemo(() => sidebarFormAction === DataTableActions.view, [sidebarFormAction]);
    const isManageForm = useMemo(() => sidebarFormAction === GroupAction.Manage, [sidebarFormAction]);

    const hasViewPermission = useMemo(() => {
        return hasAccessPermission(PermissionType.resource, NavigationPage.providersManagement, AccessType.consult);
    }, []);

    const hasCreatePermission = useMemo(() => {
        return hasAccessPermission(PermissionType.resource, NavigationPage.providersManagement, AccessType.create);
    }, []);

    const hasEditPermission = useMemo(() => {
        return hasAccessPermission(PermissionType.resource, NavigationPage.providersManagement, AccessType.edit);
    }, []);

    const hasDeletePermission = useMemo(() => {
        return hasAccessPermission(PermissionType.resource, NavigationPage.providersManagement, AccessType.delete);
    }, []);

    const onPressAction = (
        action: DataTableActions | GroupAction,
        data: ManagementData,
        clearSelection: boolean = true
    ) => {
        let title = '';
        if (
            clearSelection &&
            data[ManagementField.Id] &&
            !selectedProviders.some((item) => item[ManagementField.Id] === data[ManagementField.Id])
        ) {
            setSelectedProviders([data]);
        }
        setSelectedItem(data);
        setReadOnlyForm(false);
        setSidebarFormAction(action);
        activateEditFormFields();
        switch (action) {
            case GroupAction.Manage:
                title = manageGroupLabel;
                activateManageGroupFormFields();
                break;
            case DataTableActions.create:
                title = createGroupLabel;
                break;
            case DataTableActions.update:
                title = updateGroupLabel;
                break;
            case DataTableActions.view:
                setReadOnlyForm(true);
                title = viewGroupLabel;
                break;
        }
        sidebarForm.onChangeDisplay(true, { title });
    };

    const onCloseSidebarForm = (_: any, data?: Record<string, any>) => {
        setSelectedItem(null);
        setHasEditedGroup(false);
        setSidebarFormAction(null);
        management.setData(null);
        createUpdateData.setData(null);
        resetSidebarForm();
        onCancelToken?.(QueryContext.getManagementById);
        if (data?.action === AlertAction.confirm) setSelectedProviders([]);
    };

    const sidebarForm = useSidebarContentHook({
        onClose: onCloseSidebarForm,
    });

    const handleCloseAlert = (action: AlertAction, data?: Record<string, any>) => {
        if (action === AlertAction.confirm) {
            data?.extraData?.action?.();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: handleCloseAlert,
    });

    const {
        formRef,
        fieldsRef,
        onChangeField,
        setReadOnlyForm,
        resetSidebarForm,
        activateEditFormFields,
        activateManageGroupFormFields,
    } = useManagementsFormHook({
        isNew,
        alert,
        management,
        isManageForm,
        selectedItem,
        onPressAction,
        filteredClient,
        sidebarFormAction,
        selectedProviders,
        hasEditPermission,
        hasDeletePermission,
        setHasEditedGroup,
        setSelectedProviders,
    });

    const isSelectedItemMultiple = useMemo(() => selectedProviders.length > 1, [selectedProviders]);

    useEffect(() => {
        if (filteredClient) {
            setSelectedProviders([]);
        }
    }, [filteredClient]);

    useEffect(() => {
        if (filteredClient) {
            getAllManagements();
            return () => {
                onCancelToken?.(QueryContext.getAllManagements);
            };
        }
    }, [filteredSearch, filteredType, filteredClient, filteredStatus, sortConfig.data?.order]);

    useEffect(() => {
        if (!isNew && !isManageForm && selectedItem) {
            getManagementById();
            return () => {
                onCancelToken?.(QueryContext.getManagementById);
            };
        }
    }, [isNew, isManageForm, selectedItem]);

    const getManagementById = async (createUpdateDataResult?: GenericResponse) => {
        management.onChangeLoading(true);
        const body: ManagementDetailRequest = {
            [ManagementField.Id]: selectedItem?.[ManagementField.Id],
            [ManagementField.IdGroup]:
                createUpdateDataResult?.data?.[ManagementField.IdGroup] ||
                createUpdateData.data?.data?.[ManagementField.IdGroup] ||
                selectedItem?.[ManagementField.IdGroup],
        };
        const result = await ProviderController.getManagementById(body);
        consoleLog('getManagementById', result, body);
        management.setData(result);
        management.onChangeLoading(false);
        const error = result.status !== ResponseCodeDB.success;
        if (error) {
            showToast({
                id: toastId,
                title,
                subtitle: result?.message,
                resultCode: result?.status,
            });
        }
        return result.data;
    };

    const getAllManagements = async (pagination: boolean = false) => {
        const canPaginate = managementsInfo.canPaginate === true && pagination === true;
        if (pagination === true && !canPaginate) return;
        const typeLoading = canPaginate ? TypeLoading.page : TypeLoading.find;
        managementsInfo.onChangeLoading(true, typeLoading);
        const body: ManagementRequest = {
            [FilterManagement.Type]: filteredType,
            [GenericRequestFields.Client]: filteredClient,
            [GenericRequestFields.Search]: filteredSearch?.trim(),
            [GenericRequestFields.Status]: filteredStatus?.length > 0,
            [GenericRequestFields.Order]: sortConfig.data?.order,
            [GenericRequestFields.Field]: sortConfig.data?.field,
            [GenericRequestFields.PageNumber]: canPaginate ? managementsInfo.page + 1 : 1,
            [GenericRequestFields.PageSize]: 50,
        };
        const result = await ProviderController.getAllManagements(body);
        consoleLog('getAllManagements', result, body);
        if (canPaginate) {
            managementsInfo.onUpdateDataList(result?.data ?? [], ManagementField.Id);
        } else {
            managementsInfo.setData(result);
            if (result.status === ResponseCodeDB.success) {
                managementsInfo.onChangePage(true);
            }
        }
        managementsInfo.onChangeLoading(false, typeLoading);
    };

    const buildRequestBody = (formResult: FormResult): CreateUpdateManagementRequest => {
        let auxData = { ...formResult.data };
        const userId = auxData?.[ManagementField.IdUser];
        return {
            ...auxData,
            formOrigin: isNew ? 'new' : 'update',
            [GenericRequestFields.Client]: filteredClient,
            [ManagementField.Type]: auxData?.[ManagementField.Type],
            [ManagementField.Specialty]: auxData?.[ManagementField.Specialty],
            [DateField.StartDate]: auxData?.[DateField.StartDate]?.toISOString(),
            [DateField.EndDate]: auxData?.[DateField.EndDate]?.toISOString(),
            // dropdown default value patch (when value is null returns "{}")
            [ManagementField.IdUser]: typeof userId === 'object' ? null : userId,
            [ManagementField.IdGroup]: isNew ? undefined : management.data?.data?.[ManagementField.IdGroup],
        };
    };

    const actionExistData = async (result: GenericResponse) => {
        const data: ManagementDetailData = await getManagementById(result);
        onPressAction(DataTableActions.update, data, false);
    };

    const saveManagementsByGroup = async (formResult: FormResult) => {
        createUpdateData.onChangeLoading(true);
        const providers = formResult.data[ManagementField.SelectedItems] ?? [];
        const body: SaveManagementRequest = {
            providersData: providers.map((item) => ({
                [ManagementField.Id]: item[ManagementField.Id],
                [ManagementField.IdGroup]: item[ManagementField.IdGroup],
            })),
        };
        const result = await ProviderController.saveManagementsByGroup(body);
        consoleLog('saveManagementsByGroup', result, body);
        createUpdateData.setData(result);
        createUpdateData.onChangeLoading(false);
        return result;
    };

    const updateManagement = async (formResult: FormResult) => {
        createUpdateData.onChangeLoading(true);
        const body = buildRequestBody(formResult);
        const result = await ProviderController.updateManagement(body);
        consoleLog('updateManagement', result, body);
        createUpdateData.setData(result);
        createUpdateData.onChangeLoading(false);
        return result;
    };

    const handleSubmit = async (formResult: FormResult) => {
        const result = isManageForm ? await saveManagementsByGroup(formResult) : await updateManagement(formResult);
        if (result.status === ResponseCodeDB.success) {
            sidebarForm.onChangeDisplay(false, { action: AlertAction.confirm });
            getAllManagements();
        }
        if (result.rawStatus === ProviderDBCode.existProviderManagementData) {
            alert.onChangeDisplay(true, {
                title: isNew ? createGroupLabel : updateGroupLabel,
                message: result.message,
                subMessage: messageExistingGroup,
                color: tintAlert,
                icon: (
                    <IconComponent
                        family={IconFamily.fontAwesome6}
                        name="FaCircleExclamation"
                        color={tintAlert}
                        size={25}
                    />
                ),
                extraData: {
                    colorClassName: 'alert',
                    data: result.data,
                    action: () => actionExistData(result),
                },
            });
        } else {
            showToast({
                id: toastId,
                title: isNew ? groupCreationLabel : groupEditionLabel,
                subtitle: result.message,
                resultCode: result.status,
            });
        }
    };

    const onConfirmSaveGroup = () => {
        hideToast(toastId);
        const formResult = formRef.current?.onPressSubmit?.();
        if (!formResult?.valid) return;
        alert.onChangeDisplay(true, {
            title: isNew ? groupCreationLabel : groupEditionLabel,
            message: alertMessage,
            subMessage: messageSaveGroup,
            color: tintAlert,
            icon: (
                <IconComponent
                    family={IconFamily.fontAwesome6}
                    name="FaCircleExclamation"
                    color={tintAlert}
                    size={25}
                />
            ),
            extraData: {
                colorClassName: 'alert',
                action: () => handleSubmit(formResult),
            },
        });
    };

    const renderSubmbitButtons = () => {
        if (isViewForm) return <></>;
        return (
            <div style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '5px', marginTop: '5px' }}>
                {isManageForm && hasCreatePermission && (
                    <ButtonComponent
                        outlined
                        textButton={newGroupLabel}
                        className="w-full btn-secondary"
                        onPressButton={() => onPressAction(DataTableActions.create, null, false)}
                    />
                )}
                <ButtonComponent
                    className="w-full btn-secondary"
                    onPressButton={onConfirmSaveGroup}
                    loading={createUpdateData.loadingsRef.current.find}
                    textButton={isNew ? createLabel : updateLabel}
                    disable={
                        management.loadingsRef.current.find ||
                        createUpdateData.loadingsRef.current.find ||
                        (isManageForm && !hasEditedGroup)
                    }
                />
            </div>
        );
    };

    const renderForm = useMemo(() => {
        return (
            <FormComponent
                ref={formRef}
                fields={fieldsRef.current}
                onChangeField={onChangeField}
                containerStyle={{ padding: '10px' }}
                renderBottomSubmitForm={renderSubmbitButtons}
                loadingView={management.loadingsRef.current.find}
                loading={createUpdateData.loadingsRef.current.find}
            />
        );
    }, [
        isNew,
        isViewForm,
        isManageForm,
        hasEditedGroup,
        hasCreatePermission,
        fieldsRef.current,
        management.loadingsRef.current.find,
        createUpdateData.loadingsRef.current.find,
    ]);

    const updateGroupStatus = async (data: ManagementData) => {
        groupStatusInfo.onChangeLoading(true);
        let isActive = 0;
        let status = data[ManagementField.PmsStatus] as string;
        if (status?.trim()?.toLocaleLowerCase() === 'inactive') {
            isActive = 1;
        }
        const body: ChangeStatusManagementRequest = {
            [ManagementField.Id]: data[ManagementField.Id],
            status: isActive,
        };
        const result = await ProviderController.changeStatusManagement(body);
        groupStatusInfo.setData(result);
        consoleLog('changeStatusManagement', result, body);
        if (result?.status === ResponseCodeDB.success) await getAllManagements();
        groupStatusInfo.onChangeLoading(false);
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const renderBodyValue = (data: ManagementData, field: any) => {
        let value = data[field];
        if (value && [DateField.StartDate, DateField.EndDate, ManagementField.UpdatedAt].includes(field)) {
            value = dateToFormatDate(value, TypeDateFormat.full01);
        } else if (field === ManagementField.PmsStatus) {
            return (
                <div style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
                    <TooltipComponent content={value === StatusType.active ? deactivateLabel : activateLabel}>
                        <InputSwitch
                            checked={value === StatusType.active}
                            disabled={!hasEditPermission}
                            onChange={() => updateGroupStatus(data)}
                        />
                    </TooltipComponent>
                </div>
            );
        }
        value ??= '-';
        return <TextEllipsisComponent rawText={value} text={truncateText(value)} numberLines={1} />;
    };

    const validateRenderAction = (value: ManagementData) => {
        const idGroup = value?.[ManagementField.IdGroup];
        const groupedSelection =
            isSelectedItemMultiple &&
            selectedProviders.some((item) => item[ManagementField.Id] === value[ManagementField.Id]);
        let actions = {
            [DataTableActions.view]: !groupedSelection && idGroup && hasViewPermission,
            [DataTableActions.create]: !groupedSelection && !idGroup && hasCreatePermission,
            [DataTableActions.update]: !groupedSelection && idGroup && hasEditPermission,
            [GroupAction.Manage]: groupedSelection && hasEditPermission,
        };
        return actions;
    };

    const onChangeSelectedItems = (items: ManagementData[]) => {
        setSelectedProviders(items);
    };

    const onSortDataTable = (data: Record<string, any> = {}) => {
        sortConfig.setData({ ...data });
    };

    const renderDataTable = useMemo(
        () => (
            <DataTableComponent
                title={title}
                enableActions={true}
                enableSearch={false}
                enableDelete={false}
                enableCreatedAt={false}
                sortData={sortConfig.data}
                renderHeader={renderFilters}
                selectedItems={selectedProviders}
                multiselect={hasEditPermission}
                headerRowFields={managementFields}
                headerRowLabels={managementLabels}
                selectionMode="multiple"
                dataKey={ManagementField.Id}
                classNameContainer="mainContainer"
                container={{ flex: 1, padding: 0 }}
                tableStyles={{ minWidth: '50rem' }}
                actionContentStyles={{ justifyContent: 'right' }}
                className="datatable-providers unstyle-data-table os-data-table-selectable"
                onPressAction={onPressAction}
                renderBodyValue={renderBodyValue}
                onSortDataTable={onSortDataTable}
                onRetryRequest={getAllManagements}
                data={managementsInfo.getDataList()}
                onPaginate={() => getAllManagements(true)}
                validateRenderAction={validateRenderAction}
                onChangeSelectedItems={onChangeSelectedItems}
                headerMinWidth={[125, 125, 100, 100, 150, 130]}
                paginate={managementsInfo.loadingsRef.current.page}
                excludeSortFields={[ManagementField.PmsStatus, ManagementField.UpdatedAt]}
                loading={
                    managementsInfo.loadingsRef.current.find ||
                    groupStatusInfo.loadingsRef.current.find ||
                    !filteredClient
                }
                moreActionItems={[
                    {
                        code: GroupAction.Manage,
                        name: manageGroupLabel,
                        extraData: {
                            icon: <IconComponent family={IconFamily.feather} name="FiEdit" />,
                        },
                    },
                ]}
            />
        ),
        [
            renderFilters,
            filteredSearch,
            filteredType,
            filteredClient,
            filteredStatus,
            filteredClient,
            managementFields,
            managementLabels,
            selectedProviders,
            hasViewPermission,
            hasEditPermission,
            hasCreatePermission,
            isSelectedItemMultiple,
            sortConfig.data,
            groupStatusInfo.loadingsRef.current.find,
            managementsInfo.loadingsRef.current.find,
            managementsInfo.loadingsRef.current.page,
        ]
    );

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

    return {
        alert,
        renderForm,
        sidebarForm,
        renderDataTable,
        renderStartContent,
    };
};
