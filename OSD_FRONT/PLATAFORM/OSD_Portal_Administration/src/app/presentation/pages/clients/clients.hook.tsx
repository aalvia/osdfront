import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { consoleLog } from 'services/console-log.helper';
import { useNavigation } from 'services/navigation.helper';
import { SecurityController } from 'services/security.controller';
import { onCancelGetAllClients, onCancelInactiveClient } from 'services/security.use-cases';
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    ClientData,
    ClientRequest,
    ClientResponse,
    DataTableActions,
    IconFamily,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    ToastActionId,
    TypeLoading,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { ImageComponent } from 'ui_components/image.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { colors } from 'ui_components/resources.util';
import { StatusComponent } from 'ui_components/status.component';
import { TextEllipsisComponent } from 'ui_components/text-ellipsis.component';
import { ToastContext } from 'ui_components/toast.provider';
import { truncateText } from 'ui_components/truncate-text.helper';
import { ClientField, ClientFilter, useClientsFiltersHook, useClientsFormHook } from '.';

const toastId = ToastActionId.clients;

export const useClientsHook = () => {
    const { goBack } = useNavigation();

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { showToast } = useContext(ToastContext);

    const { hasAccessPermission } = useActivePermission();

    const findData = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' });

    const { title, textGoBack, textNew } = getLabelLanguage('administration.clients');

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null);
    const sidebarActionRef = useRef<DataTableActions>(null);
    sidebarActionRef.current = sidebarAction;

    const [itemSelected, setItemSelected] = useState<ClientData>(null);
    const itemSelectedRef = useRef<ClientData>(null);
    itemSelectedRef.current = itemSelected;

    const { filtersRef, formFilterRef, renderFilters } = useClientsFiltersHook();

    const callBack = (enableLoading?: boolean, typeLoading?: TypeLoading) => {
        onGetAllClients(enableLoading, typeLoading);
    };

    const { sidebar, renderForm, sidebarPaymentClient, alertPaymentClient, renderPaymentForm } = useClientsFormHook({
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack,
    });

    useEffect(() => {
        onGetAllClients();
        return () => {
            onCancelGetAllClients?.();
            onCancelInactiveClient?.();
        };
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, ClientFilter.search)].value,
        filtersRef?.current?.[getIndexField(filtersRef.current, ClientFilter.status)].value?.code,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order,
    ]);

    const onDeleteClient = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.inactiveClient({
            idExternalEnterprise: itemSelectedRef?.current?.idExternalEnterprise,
        });
        if (result?.status === ResponseCodeDB.success) await onGetAllClients(false);
        findData.onChangeLoading(false, typeLoading, enableLoading);
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const onDelete = (action?: AlertAction) => {
        if (action === AlertAction.confirm) {
            onDeleteClient();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onDelete,
    });

    const onGetAllClients = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: ClientRequest = {
            [ClientFilter.search]: data?.data?.[ClientFilter.search] ?? null,
            [ClientFilter.status]: data?.data?.[ClientFilter.status]?.code,
            [ClientFilter.numberPage]: 1,
            [ClientFilter.totalRow]: 20,
            [ClientFilter.field]: findData?.sortRef?.current?.field,
            [ClientFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await SecurityController.getAllClients(body)
        consoleLog('onGetAllClients', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllGoals = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.page) => {
        if (!findData?.canPaginate) return null;
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: ClientRequest = {
            [ClientFilter.search]: data?.data?.[ClientFilter.search] ?? null,
            [ClientFilter.status]: data?.data?.[ClientFilter.status]?.code,
            [ClientFilter.numberPage]: findData.pageRef.current + 1,
            [ClientFilter.totalRow]: 20,
            [ClientFilter.field]: findData?.sortRef?.current?.field,
            [ClientFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await SecurityController.getAllClients(body)
        consoleLog('onPaginateGetAllGoals', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idExternalEnterprise');
        }
        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onPressAction = (action: DataTableActions, data: ClientData) => {
        setSidebarAction(action);
        setItemSelected(data);
        if (action === DataTableActions.delete) {
            const tint = colors.warning as PaletteColors;
            alert.onChangeDisplay(true, {
                title,
                message: 'Do you agree to delete the record?',
                subMessage: 'Deleting this client will delete all users associated with it.',
                color: tint,
                icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
                extraData: {
                    colorClassName: 'warning',
                    action: onDeleteClient,
                },
            });
        }
    };

    const renderStartContent = useMemo(() => {
        return (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                }}
            >
                <ButtonComponent
                    textButton={textGoBack}
                    rounded={false}
                    onPressButton={goBack}
                    icon="pi pi-arrow-left"
                    iconPos={ButtonIconPosition.left}
                    className="btn-white btn-icon"
                    container={{
                        borderRadius: 5,
                    }}
                />
            </div>
        );
    }, []);

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminClients, AccessType.create);
        if (hasPermission) {
            return (
                <div>
                    <ButtonComponent
                        textButton={textNew}
                        rounded={false}
                        onPressButton={() => onPressAction(DataTableActions.create, null)}
                        icon="pi pi-plus"
                        iconPos={ButtonIconPosition.right}
                        className="btn-secondary btn-icon"
                        container={{
                            borderRadius: 5,
                        }}
                    />
                </div>
            );
        }
        return null;
    }, []);

    const renderBodyValue = (data: ClientData, field: any) => {
        switch (field) {
            case ClientField.logo:
                return (
                    <ImageComponent
                        width="75"
                        height="25"
                        source={`${data?.[field]}`}
                        style={{
                            objectFit: 'contain',
                        }}
                    />
                );
            case ClientField.status:
                return <StatusComponent value={data?.[field]} />;
            default:
                return <TextEllipsisComponent rawText={data?.[field]} text={truncateText(data?.[field])} numberLines={1} />;
        }
    };

    const validateRenderAction = (value: ClientData) => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.adminClients,
                AccessType.edit
            ),
            [DataTableActions.delete]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.adminClients,
                AccessType.delete
            ),
            [DataTableActions.view]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.adminClients,
                AccessType.consult
            ),
        };
        let status = value?.status as string;
        if (status?.trim?.()?.toLowerCase?.() !== 'active') actions[DataTableActions.delete] = false;
        if (status?.trim?.()?.toLowerCase?.() === 'deleted') actions[DataTableActions.update] = false;
        return actions;
    };

    return {
        title,
        alert,
        sidebar,
        sidebarPaymentClient,
        alertPaymentClient,
        renderPaymentForm,
        findData,
        onPressAction,
        onPaginateGetAllGoals,
        onGetAllClients,
        onCancelGetAllClients,
        renderStartContent,
        renderEndContent,
        renderFilters,
        renderForm,
        renderBodyValue,
        validateRenderAction,
    };
};
