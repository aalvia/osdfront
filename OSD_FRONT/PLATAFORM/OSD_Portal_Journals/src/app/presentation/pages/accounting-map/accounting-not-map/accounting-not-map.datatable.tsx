import cloneDeep from 'lodash/cloneDeep';
import React, { useContext, useEffect, useState } from 'react';
import { onCancelToken } from 'services/call-api.helper';
import { consoleLog } from 'services/console-log.helper';
import { JournalController } from 'services/journal.controller';
import { generateUuid } from 'services/uuid.helper';
import {
    AlertAction,
    CreateUpdateAccountNotMapRequest,
    DataTableActions,
    DataTableForm,
    FieldValidationType,
    GetAccountNotMapRequest,
    IconFamily,
    IFormField,
    MutationContext,
    PaletteColors,
    QueryContext,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton,
} from 'shared-types';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { DataTableComponent } from 'ui_components/data-table.component';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { handlerSubmitForm } from 'ui_components/form.helper';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { colors } from 'ui_components/resources.util';
import { useIsMobile } from 'ui_components/screen.hook';
import { ToastContext } from 'ui_components/toast.provider';
import { AccountField, AccountFilter, AccountNotMapContext } from '.';

const toastId = ToastActionId.accountingMap;

export const AccountingNotMapDataTable = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const { hideToast, showToast } = useContext(ToastContext);

    const { accounts, formFilterRef, filtersRef, renderFilters, onGetAllAccountsWithFilter, onGetAllActiveAccounts } =
        useContext(AccountNotMapContext);

    const {
        idAccountLabel,
        oNameLabel,
        oNamePlaceholder,
        oNameHint,
        descriptionLabel,
        descriptionPlaceholder,
        descriptionHint,
        statusLabel,
        statusHint,
    } = getLabelLanguage('journal.accountingNotMap.form');
    const isMobile = useIsMobile();

    const createUpdateData = useLoadingData();
    const DEFAULT_STATUS_ITEM = { name: 'Status', code: AccountField.status };
    const EMPTY_FIELDS: DataTableForm = {
        id: generateUuid(),
        disabled: true,
        fields: [
            {
                field: AccountField.idAccount,
                placeholder: '',
                type: TypeFormField.input,
                value: '',
                hint: '',
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                disabled: true,
                required: true,
                active: true,
            },
            {
                field: AccountField.oName,
                placeholder: oNamePlaceholder,
                type: TypeFormField.input,
                value: '',
                hint: oNameHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: true,
            },
            {
                field: AccountField.description,
                placeholder: descriptionPlaceholder,
                type: TypeFormField.input,
                value: '',
                hint: descriptionHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: true,
            },
            {
                field: AccountField.status,
                type: TypeFormField.checkBox,
                value: [],
                hint: statusHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: false,
                active: true,
                config: {
                    radio: {
                        typeCheckBox: TypeRadioButton.toggle,
                        contentTextStyle: {
                            display: 'none',
                        },
                        containerStyle: {
                            marginTop: '0.5rem',
                        },
                    },
                },
                extraData: {
                    data: [DEFAULT_STATUS_ITEM],
                },
            },
        ],
    };
    const [formTable, setFormTable] = useState<DataTableForm[]>([]);

    useEffect(() => {
        return () => {
            onCancelToken([
                QueryContext.getAllAccountsWithFilter,
                MutationContext.updateAccount,
                MutationContext.deleteAccount
            ])
        };
    }, [])

    useEffect(() => {
        onGetAllAccountsWithFilter();
    }, [filtersRef?.current?.[getIndexField(filtersRef?.current, AccountFilter.search)]?.value]);

    useEffect(() => {
        onFillFieldsForm();
    }, [accounts?.dataRef?.current?.data]);

    const onCloseAlert = (action: AlertAction, data) => {
        if (action === AlertAction.confirm) {
            data?.extraData?.action?.();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onCloseAlert,
    });

    const onFillFieldsForm = () => {
        let auxFormTable = [];
        if (accounts.existDataList()) {
            auxFormTable = accounts.getDataList().map((itemData) => {
                const auxFields: IFormField[] = cloneDeep(EMPTY_FIELDS.fields);
                auxFields.forEach((field) => {
                    if (field.active) {
                        field.dirty = true;
                        switch (field.type) {
                            case TypeFormField.dropdown:
                                field.value = field?.extraData?.data?.find?.((item) => item?.code === itemData[field.field]);
                                field.valid = !!field.value?.code;
                                break;
                            case TypeFormField.input:
                                field.value = itemData[field.field];
                                field.valid = field.value?.trim?.()?.length > 0;
                                break;
                            case TypeFormField.checkBox:
                                field.extraData.data = [{ ...DEFAULT_STATUS_ITEM, name: itemData?.[field.field] }];
                                field.value =
                                    itemData?.[field.field]?.trim?.()?.toLowerCase?.() === 'active'
                                        ? field.extraData.data
                                        : [];
                                field.valid = field.value?.length > 0;
                                break;
                            default:
                                field.value = itemData[field.field];
                                break;
                        }
                    }
                });
                return {
                    id: itemData.idAccount,
                    disabled: true,
                    fields: auxFields,
                };
            });
        }
        setFormTable(auxFormTable);
    };

    const onPaginateGetAllAccountsWithFilter = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.page) => {
        if (!accounts?.canPaginate) return null;
        accounts.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: GetAccountNotMapRequest = {
            [AccountFilter.search]: data?.data?.[AccountFilter.search] ?? null,
            numberPage: accounts.pageRef.current + 1,
        };
        const result = await JournalController.getAllAccountsWithFilter(body);
        consoleLog('onPaginateGetAllAccountsWithFilter', result, body);
        if (result?.status === ResponseCodeDB.success) {
            accounts.onUpdateDataList(result.data, 'idAccount');
        }
        accounts.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onChangeForm = (data: DataTableForm[]) => {
        setFormTable([...data]);
    };

    const validateRenderAction = (value: DataTableForm) => {
        const disabled = !!value?.disabled;
        const auxFields = [...value.fields];
        const indexStatus = getIndexField(value.fields, AccountField.status);
        const status =
            auxFields[indexStatus]?.extraData?.data?.length > 0 ? auxFields[indexStatus]?.extraData?.data[0] : null;
        let actions = {
            [DataTableActions.update]: disabled,
            [DataTableActions.delete]: disabled && status?.name?.trim?.()?.toLowerCase?.() !== 'deleted',
            [DataTableActions.cancel]: !disabled,
            [DataTableActions.save]: !disabled,
        };
        return actions;
    };

    const onChangeStatusItemForm = (data: DataTableForm, status = true) => {
        let auxFormTable = [...formTable];
        const indexItem = auxFormTable.findIndex((item) => item.id === data.id);
        if (status) {
            auxFormTable[indexItem] = { ...data };
        }
        auxFormTable[indexItem].disabled = status;
        setFormTable(auxFormTable);
    };

    const onSaveItemForm = async (data: DataTableForm) => {
        const auxData = handlerSubmitForm(data.fields);
        hideToast(toastId);
        if (auxData?.valid) {
            const body: CreateUpdateAccountNotMapRequest = {
                ...auxData.data,
                isActive: auxData.data[AccountField.status]?.length > 0,
            };
            delete body[AccountField.status];
            createUpdateData.onChangeLoading(true);
            const result = await JournalController.updateAccount(body);
            createUpdateData.setData(result);
            consoleLog('handlerSubmit', result, body);
            const success = result.status === ResponseCodeDB.success;
            if (success) {
                onChangeStatusItemForm(data);
                onGetAllActiveAccounts(false);
            }
            createUpdateData.onChangeLoading(false);
            showToast({
                id: toastId,
                title: 'Update Account',
                subtitle: result?.message,
                resultCode: result?.status,
            });
        }
    };

    const onDeleteAccount = async (data: DataTableForm) => {
        const body: CreateUpdateAccountNotMapRequest = {
            idAccount: data.id,
        };
        createUpdateData.onChangeLoading(true);
        const result = await JournalController.deleteAccount(body);
        createUpdateData.setData(result);
        consoleLog('onDeleteAccount', result, body);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            onGetAllAccountsWithFilter(false);
        }
        createUpdateData.onChangeLoading(false);
        showToast({
            id: toastId,
            title: 'Delete Account',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const onPressAction = (action: DataTableActions, data: DataTableForm) => {
        consoleLog('onPressAction', action, data);
        let tint = null;
        let recordName = '';
        switch (action) {
            case DataTableActions.update:
                onChangeStatusItemForm(data, false);
                break;
            case DataTableActions.cancel:
                onChangeStatusItemForm(data);
                break;
            case DataTableActions.save:
                tint = colors.secondary as PaletteColors;
                alert.onChangeDisplay(true, {
                    title: '',
                    message: 'Do you agree save the record?',
                    subMessage: '',
                    color: tint,
                    icon: (
                        <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />
                    ),
                    extraData: {
                        colorClassName: 'secondary',
                        action: () => onSaveItemForm(data),
                    },
                });
                break;
            case DataTableActions.delete:
                tint = colors.warning as PaletteColors;
                try {
                    recordName = data?.fields?.[getIndexField(data.fields, AccountField.oName)]?.value;
                } catch {
                    recordName = '';
                }
                alert.onChangeDisplay(true, {
                    title: '',
                    message: (
                        <div className="alert-custom-message-container">
                            <p className="alert-custom-text">
                                Do you agree to delete the record <strong>{` ${recordName} ?`}</strong>
                            </p>
                        </div>
                    ),
                    subMessage: 'This action cannot be reversed',
                    color: tint,
                    icon: (
                        <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />
                    ),
                    extraData: {
                        colorClassName: 'warning',
                        action: () => onDeleteAccount(data),
                    },
                });
                break;
            default:
                break;
        }
    };

    return (
        <div className="mainContainer mt-5" style={isMobile ? { height: 500 } : {}}>
            <DataTableComponent
                loading={accounts?.loadingsRef?.current?.find || createUpdateData?.loadingsRef?.current?.find}
                data={formTable}
                validateRenderAction={validateRenderAction}
                paginate={accounts?.loadingsRef?.current?.page}
                onPaginate={onPaginateGetAllAccountsWithFilter}
                container={{
                    padding: 0,
                    flex: 1,
                }}
                renderHeader={renderFilters}
                headerRowFields={[AccountField.idAccount, AccountField.oName, AccountField.description, AccountField.status]}
                headerRowLabels={[idAccountLabel, oNameLabel, descriptionLabel, statusLabel]}
                headerMinWidth={[150, 150, 150, 150, 100]}
                enableActions
                enableSearch={false}
                enableView={false}
                className="unstyle-data-table"
                classNameContainer="mainContainer"
                actionContentStyles={{
                    justifyContent: 'right',
                }}
                form
                onPressAction={onPressAction}
                onChangeForm={onChangeForm}
            />
            {alert.renderAlert}
        </div>
    );
};
