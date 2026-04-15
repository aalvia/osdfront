import { CatalogController, consoleLog, onCancelGetCatalogData, onCancelToken } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import { InputSwitch } from 'primereact/inputswitch';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    ButtonIconPosition,
    CatalogData,
    CatalogDataRequest,
    CatalogDataResponse,
    DataTableActions,
    FormComponentPropsRef,
    GenericRequestFields,
    IconFamily,
    IFormField,
    PaletteColors,
    ResponseCodeDB,
    TypeFormField,
} from 'shared-types';
import {
    CatalogKey,
    ContractData,
    ContractField,
    ContractRequest,
    GroupAction,
    ManagementData,
    ManagementField,
    MutationContext,
    QueryContext,
    UsersByGroupRequest,
    UsersByGroupResponse,
} from 'shared-types-product';
import {
    ButtonComponent,
    colors,
    DictionaryContext,
    getFieldValue,
    getIndexField,
    IconComponent,
    stringToDate,
    TextEllipsisComponent,
    ToastContext,
    TooltipComponent,
    truncateText,
    uniqElement,
    useLoadingData,
} from 'ui-components';

import { MIN_TABLE_HEIGHT } from '../../utils/constants';
import { ContractForm } from './contracts/contract.form';
import { useManagementFieldsHook } from './managements.fields';

const toastContractId = 'toast-contract-id';
const toastGroupEditionId = 'toast-group-edition-id';
const tintWarning = colors.warning as PaletteColors;

export const useManagementsFormHook = (props: Record<string, any>) => {
    const {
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
    } = props;

    const { getLabelLanguage } = useContext(DictionaryContext);
    const { hideToast, showToast } = useContext(ToastContext);

    const {
        newContractLabel,
        groupEditionLabel,
        createContractLabel,
        updateContractLabel,
        deleteContractLabel,
        contractEditionLabel,
        messageDeleteContract,
        toastMissingSpecialtyTitle,
        toastMissingSpecialtyMessage,
    } = getLabelLanguage('providers.managements');

    const contractsInfo = useLoadingData<ContractRequest, ContractData>({ dataKey: 'data' });
    const usersClient = useLoadingData<UsersByGroupResponse, UsersByGroupRequest>({ dataKey: 'data' });
    const catalogSpecialty = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });
    const catalogsLoading = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });
    const [catalogs, setCatalogs] = useState<{
        [key in CatalogKey]?: CatalogData[];
    }>({});

    const formRef = useRef<FormComponentPropsRef>(null);
    const canEditContracts = useMemo(
        () => sidebarFormAction === DataTableActions.update && hasEditPermission,
        [sidebarFormAction, hasEditPermission]
    );
    const showContracts = useMemo(() => {
        return !isNew && !isManageForm && selectedItem?.[ManagementField.IdGroup];
    }, [isNew, isManageForm, selectedItem]);

    const getCatalogsData = async () => {
        catalogsLoading.onChangeLoading(true);
        const body: CatalogDataRequest = {
            name: [
                CatalogKey.provider,
                CatalogKey.contract,
                CatalogKey.contractCycleFrequency,
                CatalogKey.cycleTypesForTrueUp,
                CatalogKey.contractCompType,
                CatalogKey.contractRule,
                CatalogKey.contractRuleFrequency,
            ],
        };
        const result = await CatalogController.getCatalogData(body);
        consoleLog('getCatalogsData (ALL)', result, body);
        catalogsLoading.setData(result);
        catalogsLoading.onChangeLoading(false);
    };

    const getUsersByGroup = async () => {
        usersClient.onChangeLoading(true);
        const body: UsersByGroupRequest = {
            [GenericRequestFields.Client]: filteredClient,
            [ManagementField.IdGroup]: selectedItem?.[ManagementField.IdGroup],
        };
        const result = await ProviderController.getUsersByGroup(body);
        consoleLog('getUsersByGroup', result, body);
        usersClient.setData(result);
        usersClient.onChangeLoading(false);
    };

    const deleteContract = async (data: ContractData) => {
        contractsInfo.onChangeLoading(true);
        const body: ContractRequest = {
            [ContractField.Id]: data[ContractField.Id],
        };
        const result = await ProviderController.deleteContract(body);
        consoleLog('deleteContract', result, body);
        if (result.status === ResponseCodeDB.success) {
            // Refresh list
            getAllContracts();
        }
        showToast({
            id: toastGroupEditionId,
            title: groupEditionLabel,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const callback = async () => {
        alert.onChangeDisplay(false);
        getAllContracts();
    };

    const openContractForm = (data?: ContractData) => {
        const title = data?.[ContractField.Id] ? updateContractLabel : createContractLabel;
        const tintSecondary = colors.secondary as PaletteColors;
        alert.onChangeDisplay(true, {
            title,
            color: tintSecondary,
            message: (
                <ContractForm
                    contract={data}
                    catalogs={catalogs}
                    callback={callback}
                    idGroup={selectedItem[ManagementField.IdGroup]}
                />
            ),
            containerStyles: {
                height: '100%',
            },
            extraData: {
                enableClose: true,
                maximizable: true,
                renderAction: () => null,
                colorClassName: 'secondary',
                className: 'custom-dialog-maximized',
                headerStyle: {
                    textAlign: 'left',
                },
            },
        });
    };

    const onPressActionGroup = (action: DataTableActions | GroupAction, data: ManagementData) => {
        const currentSelection = getFieldValue(fieldsRef.current, ManagementField.SelectedItems);
        let auxSelectedProviders = [...(currentSelection ?? [])];
        switch (action) {
            case GroupAction.Edit: {
                // Reset selection & open sidebar to edit group info
                setSelectedProviders([]);
                onPressAction(DataTableActions.update, data);
                return;
            }
            case GroupAction.Ungroup: {
                for (const item of auxSelectedProviders) {
                    if (item[ManagementField.Id] === data[ManagementField.Id]) {
                        item[ManagementField.IdGroup] = null;
                        item[ManagementField.Group] = null;
                    }
                }
                break;
            }
            case DataTableActions.delete: {
                if (auxSelectedProviders.length > 1) {
                    auxSelectedProviders = auxSelectedProviders.filter(
                        (item: ManagementData) => item[ManagementField.Id] !== data[ManagementField.Id]
                    );
                } else {
                    // Prevent deleting last provider
                    return;
                }
                break;
            }
            default: {
                // Workaround for sub-items selection (GroupAction.Add) | 'action' is the selected group id
                const indexSelectedGroup = getIndexField(fieldsRef.current, ManagementField.SelectedGroup);
                const groupOptions = fieldsRef.current[indexSelectedGroup].extraData?.data || [];
                const selectedGroup = groupOptions.find((g) => g.code === action);
                for (const item of auxSelectedProviders) {
                    if (item[ManagementField.Id] === data[ManagementField.Id]) {
                        item[ManagementField.IdGroup] = selectedGroup.code;
                        item[ManagementField.Group] = selectedGroup.name;
                    }
                }
                break;
            }
        }
        const indexSelectedItems = getIndexField(fieldsRef.current, ManagementField.SelectedItems);
        const auxFields = [...fieldsRef.current];
        auxFields[indexSelectedItems].value = auxSelectedProviders;
        setFields(auxFields);
    };

    const onPressActionContract = (action: DataTableActions, data?: ContractData) => {
        switch (action) {
            case DataTableActions.create:
                openContractForm();
                break;
            case DataTableActions.update:
                openContractForm(data);
                break;
            case DataTableActions.delete:
                alert.onChangeDisplay(true, {
                    title: deleteContractLabel,
                    message: messageDeleteContract,
                    color: tintWarning,
                    extraData: {
                        colorClassName: 'warning',
                        action: () => deleteContract(data),
                    },
                    icon: (
                        <IconComponent
                            family={IconFamily.fontAwesome6}
                            name="FaCircleExclamation"
                            color={tintWarning}
                            size={25}
                        />
                    ),
                });
                break;
        }
    };

    const updateContractStatus = async (data: ContractData) => {
        hideToast(toastContractId);
        const newStatus = data[ContractField.Status] !== true;
        contractsInfo.onChangeLoading(true);
        const body = {
            [ContractField.Id]: data[ContractField.Id],
            [ManagementField.IdGroup]: management.data?.data?.[ManagementField.IdGroup],
            [ContractField.Status]: newStatus,
        };
        const result = await ProviderController.updateContractStatus(body);
        consoleLog('updateContractStatus', result, body);
        if (result?.status === ResponseCodeDB.success) await getAllContracts();
        contractsInfo.onChangeLoading(false);
        showToast({
            id: toastContractId,
            title: contractEditionLabel,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const getCatalogSpecialty = async () => {
        hideToast(toastGroupEditionId);
        catalogSpecialty.onChangeLoading(true);
        const providerCatalogs = catalogs[CatalogKey.provider] ?? [];
        const providerCatalog = providerCatalogs.find((item) => item.idDetail === selectedType);
        if (providerCatalog) {
            const body: CatalogDataRequest = {
                name: providerCatalog.value as CatalogKey,
            };
            const result = await CatalogController.getCatalogData(body);
            consoleLog('getCatalogData (Specialty)', result, body);
            catalogSpecialty.setData(result);
        } else {
            catalogSpecialty.setData({ ...catalogSpecialty.data, data: [] });
            showToast({
                id: toastGroupEditionId,
                title: toastMissingSpecialtyTitle,
                subtitle: toastMissingSpecialtyMessage,
                resultCode: ResponseCodeDB.warning,
            });
        }
        catalogSpecialty.onChangeLoading(false);
    };

    const onCancelgetAllContracts = () => {
        onCancelToken?.(QueryContext.getAllContracts);
        onCancelToken?.(MutationContext.updateContractStatus);
    };

    const getAllContracts = async () => {
        contractsInfo.onChangeLoading(true);
        const body: ContractRequest = {
            [ManagementField.IdGroup]: selectedItem[ManagementField.IdGroup],
        };
        const result = await ProviderController.getAllContracts(body);
        consoleLog('getAllContracts', result, body);
        contractsInfo.setData(result);
        contractsInfo.onChangeLoading(false);
    };

    const { fieldsRef, setFields } = useManagementFieldsHook({
        getCatalogsData,
        getUsersByGroup,
    });

    const selectedType = useMemo(() => getFieldValue(fieldsRef.current, ManagementField.Type), [fieldsRef.current]);

    const selectedAssignedGroup = useMemo(
        () => getFieldValue(fieldsRef.current, ManagementField.SelectedGroup),
        [fieldsRef.current]
    );

    const selectedItemsTable = useMemo(
        () => getFieldValue(fieldsRef.current, ManagementField.SelectedItems) || [],
        [fieldsRef.current]
    );

    useEffect(() => {
        getCatalogsData();
        return () => {
            onCancelGetCatalogData();
        };
    }, []);

    useEffect(() => {
        if (selectedType && catalogs[CatalogKey.provider]?.length > 0) {
            getCatalogSpecialty();
        }
    }, [selectedType, catalogs[CatalogKey.provider]]);

    useEffect(() => {
        if (filteredClient && !isManageForm && (selectedItem || isNew)) {
            getUsersByGroup();
            return () => {
                onCancelToken?.(QueryContext.getUsersByGroup);
            };
        }
    }, [filteredClient, isManageForm, selectedItem, isNew]);

    useEffect(() => {
        if (showContracts) {
            getAllContracts();
        }
    }, [showContracts]);

    useEffect(() => {
        const allCatalogs = catalogsLoading.getDataList();
        if (allCatalogs.length > 0) {
            const newCatalogs: { [key in CatalogKey]?: CatalogData[] } = {};
            for (const key in allCatalogs) {
                newCatalogs[allCatalogs[key].nameCatalog as CatalogKey] = allCatalogs.filter(
                    (item) => item.nameCatalog === allCatalogs[key].nameCatalog
                );
            }
            setCatalogs(newCatalogs);
        }
    }, [catalogsLoading.data]);

    useEffect(() => {
        fillNormalFields();
    }, [management.data]);

    useEffect(() => {
        fillProviderTypeField();
    }, [management.data, catalogs[CatalogKey.provider]]);

    useEffect(() => {
        fillSpecialtyField();
    }, [management.data, catalogSpecialty.data]);

    useEffect(() => {
        fillUserClientsField();
    }, [management.data, usersClient.data]);

    useEffect(() => {
        if (sidebarFormAction) fillSelectedProvidersField();
    }, [management.data, isNew, isManageForm, sidebarFormAction, selectedProviders]);

    useEffect(() => {
        fillContractsField();
    }, [
        catalogs,
        showContracts,
        management.data,
        canEditContracts,
        hasDeletePermission,
        contractsInfo.loadingsRef.current.find,
    ]);

    useEffect(() => {
        const auxFields = [...fieldsRef.current];
        const index = getIndexField(auxFields, ManagementField.Type);
        auxFields[index].config.dropdown.loading = catalogsLoading.loadingsRef.current.find;
        setFields(auxFields);
    }, [catalogsLoading.loadingsRef.current.find]);

    useEffect(() => {
        const auxFields = [...fieldsRef.current];
        const index = getIndexField(auxFields, ManagementField.Specialty);
        auxFields[index].config.dropdown.loading = catalogSpecialty.loadingsRef.current.find;
        setFields(auxFields);
    }, [catalogSpecialty.loadingsRef.current.find]);

    useEffect(() => {
        const auxFields = [...fieldsRef.current];
        const index = getIndexField(auxFields, ManagementField.IdUser);
        auxFields[index].config.dropdown.loading = usersClient.loadingsRef.current.find;
        setFields(auxFields);
    }, [usersClient.loadingsRef.current.find]);

    useEffect(() => {
        if (selectedAssignedGroup) {
            const auxFields = [...fieldsRef.current];
            const index = getIndexField(auxFields, ManagementField.SelectedItems);
            auxFields[index].value = (auxFields[index].value ?? []).map((item: ManagementData) => {
                item[ManagementField.IdGroup] = selectedAssignedGroup.code;
                item[ManagementField.Group] = selectedAssignedGroup.name;
                return item;
            });
            setFields(auxFields);
        }
    }, [selectedAssignedGroup]);

    useEffect(() => {
        if (!isManageForm) return;
        let hasChanges = false;
        for (const item of selectedItemsTable) {
            const originalItem = selectedProviders.find(
                (sel: ManagementData) => sel[ManagementField.Id] === item[ManagementField.Id]
            );
            if (originalItem && originalItem[ManagementField.IdGroup] !== item[ManagementField.IdGroup]) {
                hasChanges = true;
                break;
            }
        }
        setHasEditedGroup(hasChanges);
    }, [isManageForm, selectedItemsTable, selectedProviders]);

    const onChangeField = (data: IFormField[]) => {
        setFields([...data]);
    };

    const setReadOnlyForm = (value: boolean) => {
        const auxFields = [...fieldsRef.current];
        for (const item of auxFields) {
            item.readonly = value;
        }
        setFields(auxFields);
    };

    const activateEditFormFields = () => {
        const auxFields = [...fieldsRef.current];
        for (const item of auxFields) {
            if (item.field === ManagementField.SelectedGroup) {
                item.active = false;
            } else if (item.field !== ManagementField.Contracts) {
                item.active = true;
            }
        }
        setFields(auxFields);
    };

    const activateManageGroupFormFields = () => {
        const auxFields = [...fieldsRef.current];
        for (const item of auxFields) {
            if (item.field === ManagementField.SelectedItems || item.field === ManagementField.SelectedGroup) {
                item.active = true;
            } else {
                item.active = false;
            }
        }
        setFields(auxFields);
    };

    const renderActions = (value: ManagementData) => {
        const hasGroup = !!value[ManagementField.IdGroup];
        let actions = {
            [GroupAction.Add]: !hasGroup && isManageForm,
            [GroupAction.Edit]: hasGroup && isManageForm,
            [GroupAction.Ungroup]: hasGroup && isManageForm,
        };
        return actions;
    };

    const fillNormalFields = () => {
        const auxFields = [...fieldsRef.current];
        for (const item of auxFields) {
            if (
                item.active &&
                item.field !== ManagementField.Type &&
                item.field !== ManagementField.Specialty &&
                item.field !== ManagementField.IdUser &&
                item.field !== ManagementField.SelectedItems
            ) {
                let value = management.getData()?.[item.field];
                if (item.type === TypeFormField.calendar && value) {
                    value = stringToDate(value);
                }
                item.value = value;
                item.valid = !!value;
            }
        }
        setFields(auxFields);
    };

    const fillProviderTypeField = () => {
        const auxFields = [...fieldsRef.current];
        const index = getIndexField(auxFields, ManagementField.Type);
        const value = management.getData()?.[ManagementField.Type];
        auxFields[index].value = value;
        auxFields[index].valid = !!value;
        auxFields[index].extraData = { data: catalogs[CatalogKey.provider] ?? [] };
        setFields(auxFields);
    };

    const fillSpecialtyField = () => {
        const auxFields = [...fieldsRef.current];
        const index = getIndexField(auxFields, ManagementField.Specialty);
        const options = catalogSpecialty.getDataList();
        auxFields[index].config.dropdown.onRetryRequest = getCatalogSpecialty;
        auxFields[index].config.dropdown.enableFilter = options.length > 4;
        auxFields[index].extraData = { data: options };
        const fetchedSpecialty = management.getData()?.[ManagementField.Specialty];
        const specialtyValue = auxFields[index].value ?? fetchedSpecialty;
        if (options.some((item) => item.idDetail === specialtyValue)) {
            auxFields[index].value = specialtyValue;
            auxFields[index].valid = true;
        } else if (management.existData() && !fetchedSpecialty) {
            // If fetched specialty is null (should't happen)
            auxFields[index].value = null;
            auxFields[index].valid = false;
            auxFields[index].dirty = true;
        } else if (options.length > 0) {
            // Select first by default or prev fetched specialty
            const fetchedSpecialtyExists = options.some((item) => item.idDetail === fetchedSpecialty);
            auxFields[index].value = fetchedSpecialtyExists ? fetchedSpecialty : options[0].idDetail;
            auxFields[index].valid = true;
            auxFields[index].dirty = false;
        }
        setFields(auxFields);
    };

    const fillUserClientsField = () => {
        const auxFields = [...fieldsRef.current];
        const index = getIndexField(auxFields, ManagementField.IdUser);
        const value = management.getData()?.[ManagementField.IdUser];
        auxFields[index].value = value;
        auxFields[index].valid = !!value;
        auxFields[index].extraData = { data: usersClient.getDataList() };
        setFields(auxFields);
    };

    const fillSelectedProvidersField = () => {
        const auxFields = [...fieldsRef.current];
        const [indexSelectedItems, indexGroupName, indexSelectedGroup] = getIndexField(auxFields, [
            ManagementField.SelectedItems,
            ManagementField.Group,
            ManagementField.SelectedGroup,
        ]);
        const fetchedProviders: ManagementData[] = management.getData()?.[ManagementField.SelectedItems] ?? [];

        if (selectedProviders.length > 0) {
            // Append already selected providers
            for (const provider of selectedProviders as any[]) {
                if (
                    !fetchedProviders.some(
                        (item: ManagementData) => item[ManagementField.Id] === provider[ManagementField.Id]
                    )
                ) {
                    fetchedProviders.push({ ...provider });
                }
            }
        }

        auxFields[indexSelectedItems].value = fetchedProviders;
        auxFields[indexSelectedItems].config.table.onPressAction = onPressActionGroup;
        auxFields[indexSelectedItems].config.table.validateRenderAction = renderActions;
        auxFields[indexSelectedItems].config.table.enableMenuAction = isManageForm;
        auxFields[indexSelectedItems].config.table.enableActions = sidebarFormAction !== DataTableActions.view;
        const nameOptions = auxFields[indexSelectedItems].value.map(
            (item: ManagementData) => `${item[ManagementField.LastName]}, ${item[ManagementField.FirstName]}`
        );
        auxFields[indexGroupName].value = management.getData()?.[ManagementField.Group] ?? nameOptions[0];
        auxFields[indexGroupName].valid = !!auxFields[indexGroupName].value;
        auxFields[indexGroupName].config.input.autocompleteItems = nameOptions;

        if (isManageForm) {
            const groupOptions = uniqElement<ManagementData>(
                fetchedProviders.filter((prov) => prov[ManagementField.IdGroup]),
                (prov: ManagementData) => prov[ManagementField.IdGroup]
            ).map((item) => ({
                code: item[ManagementField.IdGroup],
                name: item[ManagementField.Group],
            }));
            auxFields[indexSelectedGroup].extraData = { data: groupOptions };
            const actionItems = auxFields[indexSelectedItems].config.table.moreActionItems;
            const addGroupItem = actionItems.find((item: any) => item.code === GroupAction.Add);
            addGroupItem.extraData.disabled = groupOptions.length === 0;
            addGroupItem.extraData.data = groupOptions;
        }

        // If selection is NOT the same
        if (
            !fetchedProviders.every((item) =>
                selectedProviders.some((sel: ManagementData) => sel[ManagementField.Id] === item[ManagementField.Id])
            )
        ) {
            setSelectedProviders(fetchedProviders);
        }
        setFields(auxFields);
    };

    const fillContractsField = () => {
        const hasCatalogs = Object.keys(catalogs).length > 0;
        const isLoadingContractsStuff = contractsInfo.loadingsRef.current.find || !hasCatalogs;
        const auxFields = [...fieldsRef.current];
        const index = getIndexField(auxFields, ManagementField.Contracts);
        auxFields[index].active = showContracts;
        auxFields[index].value = contractsInfo.getDataList();
        auxFields[index].config.table.loading = isLoadingContractsStuff;
        auxFields[index].config.table.onCancelRequest = onCancelgetAllContracts;
        auxFields[index].config.table.onRetryRequest = getAllContracts as any;
        auxFields[index].config.table.onPressAction = onPressActionContract;
        auxFields[index].config.table.renderBodyValue = renderContractRows;
        auxFields[index].config.table.enableDelete = hasDeletePermission;
        auxFields[index].config.table.enableActions = canEditContracts;
        auxFields[index].config.table.enableHeader = canEditContracts;
        auxFields[index].config.table.renderHeader = (
            <ButtonComponent
                isText
                rounded={false}
                icon="pi pi-plus"
                loading={!hasCatalogs}
                textButton={newContractLabel}
                container={{ borderRadius: 5 }}
                iconPos={ButtonIconPosition.left}
                className="btn-secondary btn-icon"
                onPressButton={() => onPressActionContract(DataTableActions.create, null)}
            />
        );
        if (isLoadingContractsStuff || !contractsInfo.existDataList()) {
            auxFields[index].config.table.tableStyles = { height: MIN_TABLE_HEIGHT };
        } else {
            auxFields[index].config.table.tableStyles = { height: 'auto' };
        }
        setFields(auxFields);
    };

    const renderContractRows = (data: ContractData, field: string) => {
        let value = data[field];
        let catalogKey = '';
        let isCatalogField = false;
        const freqCatalogs = [
            // Normal & True-Up frequencies
            ...(catalogs[CatalogKey.contractCycleFrequency] || []),
            ...(catalogs[CatalogKey.cycleTypesForTrueUp] || []),
        ];
        const activeContract = data.contractStatus === true;
        switch (field) {
            case ContractField.Type:
                catalogKey = CatalogKey.contract;
                break;
            case ContractField.Compensation:
                catalogKey = CatalogKey.contractCompType;
                break;
        }
        switch (field) {
            case ContractField.Frequency:
                isCatalogField = true;
                value = freqCatalogs.find((item: CatalogData) => item.idDetail === value)?.value ?? '-';
                break;
            case ContractField.Type:
            case ContractField.Compensation:
                isCatalogField = true;
                value = catalogs[catalogKey]?.find((item: CatalogData) => item.idDetail === value)?.value ?? '-';
                break;
            case ContractField.Status:
                return (
                    <div style={{ display: 'flex' }}>
                        <TooltipComponent content={activeContract ? 'Inactivate' : 'Activate'}>
                            <InputSwitch
                                checked={activeContract}
                                disabled={!canEditContracts}
                                onChange={() => updateContractStatus(data)}
                            />
                        </TooltipComponent>
                    </div>
                );
        }
        value ??= '-';
        return (
            <TextEllipsisComponent
                numberLines={1}
                text={truncateText(value)}
                rawText={isCatalogField ? value : data[field]}
            />
        );
    };

    const resetSidebarForm = () => {
        const auxFields = formRef.current?.onResetForm?.();
        catalogSpecialty.clearDataSession();
        usersClient.clearDataSession();
        contractsInfo.clearDataSession();
        // Clean only specialty extra data
        const indexSpecialty = getIndexField(auxFields, ManagementField.Specialty);
        auxFields[indexSpecialty].extraData = { data: [] };
        setFields(auxFields);
    };

    return {
        formRef,
        fieldsRef,
        onChangeField,
        setReadOnlyForm,
        resetSidebarForm,
        activateEditFormFields,
        activateManageGroupFormFields,
    };
};
