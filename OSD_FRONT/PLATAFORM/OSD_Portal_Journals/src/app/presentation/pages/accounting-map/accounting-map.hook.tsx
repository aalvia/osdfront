import { DataTable } from 'primereact/datatable';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onCancelToken } from 'services/call-api.helper';
import { consoleLog } from 'services/console-log.helper';
import { JournalController } from 'services/journal.controller';
import { useNavigation } from 'services/navigation.helper';
import {
    AccessType,
    AccountMapData,
    AccountMapRequest,
    AlertAction,
    ButtonIconPosition,
    DataTableActions,
    DeleteAccountMapRequest,
    IconFamily,
    NavigationPage,
    PaletteColors,
    PermissionType,
    QueryContext,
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
import { colors } from 'ui_components/resources.util';
import { ToastContext } from 'ui_components/toast.provider';
import { AccountingMapFilter, AccountingMapStatus, AccountMapContext, useAccountingMapFormHook } from '.';
import { AccountingNotMapComponent } from './accounting-not-map';

const toastId = ToastActionId.accountingMap;

export const useAccountingMapHook = () => {
    const { goBack } = useNavigation();

    const { showToast } = useContext(ToastContext);

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { hasAccessPermission, hasPermissionProfile } = useActivePermission();

    const { title, textNew, textGoBack } = getLabelLanguage('journal.accountingMap');

    const [itemSelected, setItemSelected] = useState<AccountMapData>(null);
    const itemSelectedRef = useRef<AccountMapData>(null);
    itemSelectedRef.current = itemSelected;

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null);
    const sidebarActionRef = useRef<DataTableActions>(null);
    sidebarActionRef.current = sidebarAction;
    const dtRef = useRef<DataTable<any>>(null);

    const [selectedAccounts, setSelectedAccounts] = useState([]);

    const { findData, filtersRef, formFilterRef, renderFilters, onGetAllAccountsMap } = useContext(AccountMapContext);

    const onGetAllAccountsMapWrapper = (enableLoading?: boolean, typeLoading?: TypeLoading) => {
        onGetAllAccountsMap(enableLoading, typeLoading);
        resetScrollTable();
    };

    const { sidebar, renderForm } = useAccountingMapFormHook({
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        callBack: onGetAllAccountsMapWrapper,
    });

    const onCloseAlert = (action: AlertAction, data: any) => {
        switch (action) {
            case AlertAction.confirm:
                data?.extraData?.action?.();
                break;
            case AlertAction.cancel:
                data?.extraData?.cancelAction?.();
                break;
            default:
                break;
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onCloseAlert,
    });

    useEffect(() => {
        return () => {
            onCancelToken(QueryContext.getAllAccountsMap)
        };
    }, [])

    useEffect(() => {
        onGetAllAccountsMapWrapper();
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, AccountingMapFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, AccountingMapFilter.status)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, AccountingMapFilter.search)].value,
    ]);

    const onPressAction = (action: DataTableActions, data: AccountMapData) => {
        setSidebarAction(action);
        setItemSelected(data);
        if (action === DataTableActions.delete) {
            const tint = colors.warning as PaletteColors;
            alert.onChangeDisplay(true, {
                title,
                message: (
                    <div className="alert-custom-message-container">
                        <p className="alert-custom-text">
                            Do you agree to delete the record <strong>{` ${data?.oName} ?`}</strong>
                        </p>
                    </div>
                ),
                subMessage: 'This action cannot be reversed',
                color: tint,
                icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
                extraData: {
                    colorClassName: 'warning',
                    action: onDeleteAccountMap,
                },
            });
        }
    };

    const resetScrollTable = () => {
        if (dtRef.current) {
            const tableWrapper = dtRef.current.getTable().parentElement;
            if (tableWrapper) {
                tableWrapper.scrollTop = 0;
            }
        }
    };

    const onPaginateGetAllAccountsMap = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.page) => {
        if (!findData?.canPaginate) return null;
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: AccountMapRequest = {
            [AccountingMapFilter.search]: data?.data?.[AccountingMapFilter.search] ?? null,
            [AccountingMapFilter.client]: data?.data?.[AccountingMapFilter.client]?.code ?? null,
            [AccountingMapFilter.status]: data?.data?.[AccountingMapFilter.status]?.code === AccountingMapStatus.mapped,
            [AccountingMapFilter.numberPage]: findData.pageRef.current + 1,
            [AccountingMapFilter.totalRow]: 20,
        };
        const result = await JournalController.getAllAccountsMap(body);
        consoleLog('onPaginateGetAllAccountsMap', result, body);
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idAccountClient');
        }
        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onDeleteAccountMap = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const body: DeleteAccountMapRequest = {
            idAccountClient: itemSelectedRef?.current?.idAccountClient,
        };
        const result = await JournalController.deleteAccountMap(body);
        consoleLog('onDeleteAccountMap', result, body);
        if (result?.status === ResponseCodeDB.success) onGetAllAccountsMapWrapper(false);
        findData.onChangeLoading(false, typeLoading, enableLoading);
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.accountingMap, AccessType.create);
        if (hasPermission) {
            return (
                <div className="flex">
                    <AccountingNotMapComponent />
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

    const validateRenderAction = () => {
        const data = formFilterRef?.current?.onPressSubmit?.();
        const isMapped = data?.data?.[AccountingMapFilter.status]?.code === AccountingMapStatus.mapped;
        let actions = {
            [DataTableActions.update]:
                isMapped && hasAccessPermission(PermissionType.resource, NavigationPage.accountingMap, AccessType.edit),
            [DataTableActions.delete]:
                isMapped && hasAccessPermission(PermissionType.resource, NavigationPage.accountingMap, AccessType.delete),
            [DataTableActions.view]:
                isMapped && hasAccessPermission(PermissionType.resource, NavigationPage.accountingMap, AccessType.consult),
            [DataTableActions.create]:
                !isMapped && hasAccessPermission(PermissionType.resource, NavigationPage.accountingMap, AccessType.create),
        };
        return actions;
    };

    return {
        title,
        textGoBack,
        alert,
        sidebar,
        findData,
        renderForm,
        renderEndContent,
        renderFilters,
        dtRef,
        selectedAccounts,
        goBack,
        onPressAction,
        onPaginateGetAllAccountsMap,
        onGetAllAccountsMap,
        onCancelToken,
        validateRenderAction,
        hasPermissionProfile,
        setSelectedAccounts,
    };
};
