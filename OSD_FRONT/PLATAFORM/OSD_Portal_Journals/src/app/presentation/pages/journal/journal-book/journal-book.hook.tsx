import cloneDeep from 'lodash/cloneDeep';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onCancelToken } from 'services/call-api.helper';
import { consoleLog } from 'services/console-log.helper';
import { JournalController } from 'services/journal.controller';
import { SecurityController } from 'services/security.controller';
import { generateUuid } from 'services/uuid.helper';
import {
    AlertAction,
    ClientData,
    ClientResponse,
    CreateUpdateJournalBookRequest,
    DataTableActions,
    DataTableForm,
    DeleteJournalBookRequest,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    IconFamily,
    IFormField,
    JournalBookData,
    JournalBookRequest,
    JournalBookResponse,
    PaletteColors,
    QueryContext,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton,
    UserProfileType,
    UUID,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { handlerSubmitForm } from 'ui_components/form.helper';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { colors } from 'ui_components/resources.util';
import { ToastContext } from 'ui_components/toast.provider';
import { BookField, BookFilter, useJournalBookFiltersHook } from '..';

const toastId = ToastActionId.journal;

export const useJournalBookHook = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const { hasPermissionProfile } = useActivePermission();

    const { hideToast, showToast } = useContext(ToastContext);

    const {
        title,
        submitText,
        nameLabel,
        namePlaceholder,
        nameHint,
        codeLabel,
        codePlaceholder,
        codeHint,
        descriptionLabel,
        descriptionPlaceholder,
        descriptionHint,
        clientLabel,
        clientPlaceholder,
        clientHint,
        statusLabel,
        statusPlaceholder,
        statusHint,
    } = getLabelLanguage('journal.book');

    const loadingData = useLoadingData();
    const findData = useLoadingData<JournalBookResponse, JournalBookData>({ dataKey: 'data' });
    const clientsData = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' });
    const createUpdateData = useLoadingData();

    const formRef = useRef<FormComponentPropsRef>(null);

    const DEFAULT_STATUS_ITEM = { name: statusPlaceholder, code: BookField.status };
    const EMPTY_FIELDS: DataTableForm = {
        id: generateUuid(),
        disabled: true,
        fields: [
            {
                field: BookField.client,
                placeholder: clientPlaceholder,
                type: TypeFormField.dropdown,
                value: null,
                hint: clientHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                disabled: true,
                required: true,
                active: true,
                config: {
                    dropdown: {
                        enableFilter: true,
                    },
                },
                extraData: {
                    data: [],
                },
            },
            {
                field: BookField.code,
                placeholder: codePlaceholder,
                type: TypeFormField.input,
                value: '',
                hint: codeHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: true,
            },
            {
                field: BookField.name,
                placeholder: namePlaceholder,
                type: TypeFormField.input,
                value: '',
                hint: nameHint,
                validationType: FieldValidationType.none,
                dirty: false,
                valid: false,
                required: true,
                active: true,
            },
            {
                field: BookField.description,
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
                field: BookField.status,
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
    const formTableRef = useRef<DataTableForm[]>([]);
    formTableRef.current = formTable;

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: BookField.name,
            label: nameLabel,
            placeholder: namePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: nameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
        },
        {
            field: BookField.code,
            label: codeLabel,
            placeholder: codePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: codeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
        },
        {
            field: BookField.description,
            label: descriptionLabel,
            placeholder: descriptionPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: descriptionHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
        },
        {
            field: BookField.client,
            label: clientLabel,
            placeholder: clientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: clientHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]),
            config: {
                dropdown: {
                    enableFilter: true,
                },
                sizes: {
                    xs: 6,
                    sm: 6,
                    md: 4,
                    lg: 4,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
            extraData: {
                data: [],
            },
        },
    ]);
    const fieldsRef = useRef<IFormField[]>([]);
    fieldsRef.current = fields;

    const { formFilterRef, filtersRef, renderFilters, onGetClientsJournalBook } = useJournalBookFiltersHook();

    useEffect(() => {
        onGetAllActiveClients();
        return () => {
            onCancelToken([
                QueryContext.getAllActiveClients,
                QueryContext.getAllJournalBooks
            ])
        };
    }, []);

    useEffect(() => {
        onGetAllJournalBooks();
    }, [
        filtersRef?.current?.[getIndexField(filtersRef?.current, BookFilter.search)]?.value,
        filtersRef?.current?.[getIndexField(filtersRef?.current, BookFilter.client)]?.value?.code,
    ]);

    const clientItems: ElementIteration[] = useMemo(() => {
        let items = [];
        items = clientsData.existDataList()
            ? clientsData.getDataList().map((item) => ({
                code: item.idExternalEnterprise.toLowerCase(),
                name: item.name,
            }))
            : [];

        items.push({ code: UUID.empty, name: 'GENERIC' });
        return items;
    }, [clientsData?.dataRef?.current?.data]);

    useEffect(() => {
        onFillFieldsData();
    }, [clientItems]);

    useEffect(() => {
        onFillFieldsForm();
    }, [clientItems, findData?.dataRef?.current?.data]);

    const onCloseAlert = (action: AlertAction, data) => {
        if (action === AlertAction.confirm) {
            data?.extraData?.action?.();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onCloseAlert,
    });

    const onFillFieldsData = () => {
        const auxFields = [...fieldsRef.current];
        const indexClient = getIndexField(auxFields, BookField.client);
        auxFields[indexClient].extraData.data = clientItems;
    };

    const onFillFieldsForm = () => {
        let auxFormTable = [];
        const indexClient = getIndexField(EMPTY_FIELDS.fields, BookField.client);
        if (findData.existDataList()) {
            auxFormTable = findData.getDataList().map((itemData) => {
                const auxFields: IFormField[] = cloneDeep(EMPTY_FIELDS.fields);
                auxFields[indexClient].extraData.data = clientItems;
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
                    id: itemData.idBookName,
                    disabled: true,
                    fields: auxFields,
                };
            });
        }
        consoleLog('auxFormTable', auxFormTable);
        setFormTable(auxFormTable);
    };

    const onGetAllJournalBooks = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: JournalBookRequest = {
            [BookFilter.search]: data?.data?.[BookFilter.search] ?? null,
            [BookFilter.client]: data?.data?.[BookFilter.client]?.code ?? null,
        };
        const result = await JournalController.getAllJournalBooks(body);
        consoleLog('onGetAllJournalBooks', result, body);
        if (!result) return null
        findData.setData(result);
        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onPaginateGetAllJournalBooks = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.page) => {
        if (!findData?.canPaginate) return null;
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: JournalBookRequest = {
            [BookFilter.search]: data?.data?.[BookFilter.search] ?? null,
            [BookFilter.client]: data?.data?.[BookFilter.client]?.code ?? null,
            numberPage: findData.pageRef.current + 1,
        };
        const result = await JournalController.getAllJournalBooks(body);
        consoleLog('onPaginateGetAllJournalBooks', result, body);
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idBookName');
        }
        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onGetAllActiveClients = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        clientsData.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.getAllActiveClients();
        consoleLog('onGetAllActiveClients', result);
        clientsData.setData(result);
        clientsData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onChangeField = (data: IFormField[]) => {
        setFields([...data]);
    };

    const onChangeForm = (data: DataTableForm[]) => {
        setFormTable([...data]);
    };

    const handlerSubmit = async () => {
        let data = formRef?.current?.onPressSubmit?.();
        hideToast(toastId);
        if (data?.valid) {
            const body: CreateUpdateJournalBookRequest = {
                ...data.data,
                [BookField.client]: data.data[BookField.client]?.code,
                [BookField.status]: data.data[BookField.status]?.length > 0,
            };
            createUpdateData.onChangeLoading(true);
            const result = await JournalController.createJournalBook(body);
            createUpdateData.setData(result);
            consoleLog('handlerSubmit', result, body);
            const success = result.status === ResponseCodeDB.success;
            if (success) {
                formRef?.current?.onResetForm?.();
                onGetClientsJournalBook();
                onGetAllJournalBooks();
            }
            createUpdateData.onChangeLoading(false);
            showToast({
                id: toastId,
                title: title,
                subtitle: result?.message,
                resultCode: result?.status,
            });
        }
    };

    const validateRenderAction = (value: DataTableForm) => {
        const disabled = !!value?.disabled;
        let actions = {
            [DataTableActions.update]: disabled,
            [DataTableActions.delete]: disabled,
            [DataTableActions.cancel]: !disabled,
            [DataTableActions.save]: !disabled,
        };
        return actions;
    };

    const onChangeStatusItemForm = (data: DataTableForm, status = true) => {
        let auxFormTable = [...formTableRef.current];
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
            const body: CreateUpdateJournalBookRequest = {
                ...auxData.data,
                [BookField.client]: auxData.data[BookField.client]?.code,
                [BookField.status]: auxData.data[BookField.status]?.length > 0,
                idBookName: data.id,
            };
            createUpdateData.onChangeLoading(true);
            const result = await JournalController.updateJournalBook(body);
            createUpdateData.setData(result);
            consoleLog('handlerSubmit', result, body);
            const success = result.status === ResponseCodeDB.success;
            if (success) {
                onChangeStatusItemForm(data);
            }
            createUpdateData.onChangeLoading(false);
            showToast({
                id: toastId,
                title: title,
                subtitle: result?.message,
                resultCode: result?.status,
            });
        }
    };

    const onDeleteJournalBook = async (data: DataTableForm) => {
        const body: DeleteJournalBookRequest = {
            idBookName: data.id,
        };
        createUpdateData.onChangeLoading(true);
        const result = await JournalController.deleteJournalBook(body);
        createUpdateData.setData(result);
        consoleLog('deleteJournalBook', result, body);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            onGetClientsJournalBook();
            await onGetAllJournalBooks(false);
        }
        createUpdateData.onChangeLoading(false);
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const onPressAction = (action: DataTableActions, data: DataTableForm) => {
        consoleLog('onPressAction', action, data);
        const tint = colors.warning as PaletteColors;
        let recordName = '';
        switch (action) {
            case DataTableActions.update:
                onChangeStatusItemForm(data, false);
                break;
            case DataTableActions.cancel:
                onChangeStatusItemForm(data);
                break;
            case DataTableActions.save:
                onSaveItemForm(data);
                break;
            case DataTableActions.delete:
                try {
                    recordName = data?.fields?.[getIndexField(data.fields, BookField.name)]?.value;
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
                        action: () => onDeleteJournalBook(data),
                    },
                });
                break;
            default:
                break;
        }
    };

    return {
        title,
        nameLabel,
        codeLabel,
        descriptionLabel,
        clientLabel,
        statusLabel,
        formRef,
        submitText,
        fieldsRef,
        createUpdateData,
        loadingData,
        findData,
        formTableRef,
        alert,
        onChangeField,
        handlerSubmit,
        validateRenderAction,
        onPressAction,
        onChangeForm,
        onPaginateGetAllJournalBooks,
        hasPermissionProfile,
        renderFilters,
    };
};
