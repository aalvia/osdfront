import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onCancelToken } from 'services/call-api.helper';
import { consoleLog } from 'services/console-log.helper';
import { formatCurrency } from 'services/currency.helper';
import { JournalController } from 'services/journal.controller';
import { useNavigation } from 'services/navigation.helper';
import { SecurityController } from 'services/security.controller';
import { generateUuid } from 'services/uuid.helper';
import {
    AccessType,
    AlertAction,
    BookNameRequest,
    BookNamesListData,
    BookNamesListResponse,
    ButtonIconPosition,
    CalendarViewType,
    ClientData,
    ClientResponse,
    CreateUpdateJournalRequest,
    DataTableActions,
    DataTableJournalAction,
    DeleteJournalRequest,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IconFamily,
    IFormField,
    JournalListData,
    JournalListResponse,
    MutationContext,
    NavigationPage,
    NotificationAction,
    NotificationData,
    PaletteColors,
    PermissionType,
    QueryContext,
    ResponseCodeDB,
    ToastActionId,
    TypeDateFormat,
    TypeFormField,
    TypeLoading,
    UserProfileType,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { dateToFormatDate, formatDate, getMinAndMaxDate, stringToDate } from 'ui_components/date-format.helper';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { NotificationContext } from 'ui_components/notification.provider';
import { colors } from 'ui_components/resources.util';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { TextEllipsisComponent } from 'ui_components/text-ellipsis.component';
import { ToastContext } from 'ui_components/toast.provider';
import { truncateText } from 'ui_components/truncate-text.helper';
import { Field, JournalFilter, useJournalFiltersHook, useJournalSettingFormHook } from '.';

const toastId = ToastActionId.journal;

export const useJournalHook = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const { goBack } = useNavigation();

    const {
        title,
        textGoBack,
        textNew,
        descriptionLabel,
        descriptionPlaceholder,
        descriptionHint,
        clientLabel,
        clientPlaceholder,
        clientHint,
        monthLabel,
        monthPlaceholder,
        monthHint,
        bookLabel,
        bookPlaceholder,
        bookHint,
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
    } = getLabelLanguage('journal.journal');

    const { hasAccessPermission, hasPermissionProfile } = useActivePermission();

    const { hideToast, showToast } = useContext(ToastContext);

    const { onAddNewNotification } = useContext(NotificationContext);

    const { filtersRef, renderFilters } = useJournalFiltersHook();

    const [settingSidebarAction, setSettingSidebarAction] = useState<DataTableActions>(null);
    const settingSidebarActionRef = useRef<DataTableActions>(null);
    settingSidebarActionRef.current = settingSidebarAction;

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null);
    const formRef = useRef<FormComponentPropsRef>(null);
    const [itemSelected, setItemSelected] = useState<JournalListData>(null);
    const [journalDetailsView, setJournalDetailsView] = useState<JournalListData>();
    const createUpdateData = useLoadingData();
    const findData = useLoadingData<JournalListResponse, JournalListData>({ dataKey: 'data' });
    const clientsData = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' });
    const books = useLoadingData<BookNamesListResponse, BookNamesListData>({ dataKey: 'data' });
    const { minDate } = getMinAndMaxDate();

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.client,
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
            },
        },
        {
            field: Field.month,
            label: monthLabel,
            placeholder: monthPlaceholder,
            type: TypeFormField.calendar,
            value: '',
            hint: monthHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                calendar: {
                    view: CalendarViewType.month,
                    dateFormat: 'mm/yy',
                    minDate,
                },
            },
        },
        {
            field: Field.description,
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
                input: {
                    maxLength: 255,
                    minLength: 4,
                },
            },
        },
        {
            field: Field.book,
            label: bookLabel,
            placeholder: bookPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: bookHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
            },
        },
    ]);

    const onCancelRequestSidebar = () => {
        onCancelToken([MutationContext.insertJournal, MutationContext.updateJournal]);
    };

    const onResetForm = () => {
        onCancelRequestSidebar();
        const auxFields = formRef?.current?.onResetForm?.();
        setFields(auxFields);
        setSidebarAction(null);
        setItemSelected(null);
    };

    const sidebar = useSidebarContentHook({
        onClose: onResetForm,
    });

    const onDeleteJournal = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const body: DeleteJournalRequest = {
            idJournalHeader: itemSelected?.idJournalHeader,
        };
        const result = await JournalController.deleteJournal(body);
        consoleLog('onDeleteJournal', result, body);
        if (result?.status === ResponseCodeDB.success) await onGetJournals(false);
        findData.onChangeLoading(false, typeLoading, enableLoading);
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
        setItemSelected(null);
    };

    const onDelete = (action?: AlertAction) => {
        if (action === AlertAction.confirm) {
            onDeleteJournal();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onDelete,
    });

    useEffect(() => {
        onGetAllActiveClients();
        onGetBooks();
        return () => {
            onCancelToken(QueryContext.getAllJournals);
        };
    }, []);

    useEffect(() => {
        if (!journalDetailsView) {
            onGetJournals();
        }
    }, [
        journalDetailsView,
        filtersRef?.current?.[getIndexField(filtersRef.current, JournalFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, JournalFilter.year)].value,
    ]);

    useEffect(() => {
        onFillFields();
    }, [itemSelected]);

    useEffect(() => {
        if (sidebarAction) {
            onGetBooks();
            onGetAllActiveClients();
        }
    }, [sidebarAction]);

    useEffect(() => {
        onFillDataDropdownBooks();
    }, [books?.dataRef?.current?.data]);

    useEffect(() => {
        onFillDataDropdownActiveClients();
    }, [clientsData.dataRef?.current?.data]);

    const { settingAlert, settingSidebar, renderSettingForm } = useJournalSettingFormHook({
        settingSidebarActionRef,
        setSettingSidebarAction,
    });

    const onGetJournals = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const year = filtersRef?.current?.[getIndexField(filtersRef.current, JournalFilter.year)].value;
        const body = {
            year: year ? dateToFormatDate(year, TypeDateFormat.fullYear) : '-',
            idExternalEnterprise: filtersRef?.current?.[getIndexField(filtersRef.current, JournalFilter.client)].value?.code,
        };
        const result = await JournalController.getAllJournals(body);
        consoleLog('onGetJournals', result, body);
        if (!result) return null;
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true);
        findData.setData(result);

        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onGetAllActiveClients = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        if (!hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) return null;
        clientsData.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.getAllActiveClients();
        consoleLog('onGetAllActiveClients', result);
        clientsData.setData(result);
        clientsData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onGetBooks = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        books.onChangeLoading(true, typeLoading, enableLoading);
        const body: BookNameRequest = {
            idExternalEnterprise: null,
        };
        const result = await JournalController.getJournalsBookName(body);
        consoleLog('onGetBooks', result, body);
        if (result?.status === ResponseCodeDB.success) books.onChangePage(true);
        books.setData(result);
        books.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onFillDataDropdownActiveClients = () => {
        let activeClients = [];
        if (clientsData.existDataList()) {
            activeClients = clientsData.getDataList().map((item) => ({
                code: item.idExternalEnterprise,
                name: item.name,
            }));
        }
        const auxFields = [...fields];
        const indexClient = getIndexField(auxFields, Field.client);
        auxFields[indexClient].extraData = { data: activeClients };
        setFields(auxFields);
    };

    const onFillDataDropdownBooks = () => {
        let bookItems = [];
        if (books.existDataList()) {
            bookItems = books.getDataList().map((item) => ({
                code: item.idBookName,
                name: item.name,
            }));
        }
        const auxFields = [...fields];
        const indexBook = getIndexField(auxFields, Field.book);
        auxFields[indexBook].extraData = { data: bookItems };
        setFields(auxFields);
    };

    const onFillFields = () => {
        if (itemSelected) {
            const auxFields = [...fields];
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true;
                    switch (field.type) {
                        case TypeFormField.input:
                            field.value = itemSelected[field.field];
                            field.valid = field.value?.trim?.()?.length > 0;
                            break;
                        case TypeFormField.dropdown:
                            if (field.field === Field.book) {
                                const item = field?.extraData?.data?.find?.((i) => i?.code === itemSelected?.idBook);
                                field.value = item ?? null;
                                field.valid = !!item;
                            }
                            break;
                        case TypeFormField.calendar:
                            if (field.field === Field.month) {
                                field.value = stringToDate(itemSelected[field.field], 'MM/YY');
                                field.valid = !!field.value;
                            }
                            break;
                        default:
                            field.value = itemSelected[field.field];
                            break;
                    }
                }
            });
            setFields(auxFields);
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
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.journal, AccessType.create);
        if (hasPermission) {
            return (
                <div
                    style={{
                        display: 'flex',
                    }}
                >
                    <ButtonComponent
                        rounded={false}
                        onPressButton={() => onPressSettingAction(DataTableActions.create)}
                        icon={<IconComponent family={IconFamily.ion5} name="IoSettingsOutline" size={25} />}
                        className="btn-secondary btn-icon"
                        isText
                        container={{
                            borderRadius: 100,
                            marginRight: '0.5rem',
                            padding: 0,
                        }}
                    />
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

    const setDisabledValueFields = (value: boolean) => {
        const newFields: IFormField[] = fields.map((item: IFormField) => {
            return {
                ...item,
                disabled: value,
            };
        });
        setFields(newFields);
    };

    const onGenerateJournal = async (data: JournalListData) => {
        findData.onChangeLoading(true);
        const idNotification = generateUuid();
        const body = {
            idJournalHeader: data?.idJournalHeader,
            idNotification,
        };
        const result = await JournalController.generateDoc(body);
        consoleLog('onGenerateJournal', result, body);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            // Send notification
            const notification = {
                statusCode: '200',
                message: 'Generating report',
                data: {
                    report: {},
                    actions: NotificationAction.GENERATING_JOURNAL_REPORT,
                    idNotification,
                },
            } as NotificationData;
            onAddNewNotification(notification);
        }
        findData.onChangeLoading(false);
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
        setItemSelected(null);
    };

    const onPressAction = (action: any, data: JournalListData) => {
        setSidebarAction(action);
        consoleLog('onPressAction', action, data);
        if (data) setItemSelected(data);
        const tint = colors.warning as PaletteColors;
        switch (action) {
            case DataTableActions.create:
                setDisabledValueFields(false);
                sidebar.onChangeDisplay(true, {
                    title: titleCreate,
                });
                break;
            case DataTableActions.update:
                setDisabledValueFields(false);
                sidebar.onChangeDisplay(true, {
                    title: titleUpdate,
                });
                break;
            case DataTableActions.view:
                onChangeJournalDetailView(data);
                break;
            case DataTableActions.delete:
                alert.onChangeDisplay(true, {
                    title,
                    message: (
                        <div className="alert-custom-message-container">
                            <p className="alert-custom-text">
                                Are you sure to delete the record <strong>{` ${data?.description} ?`}</strong>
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
                    },
                });
                break;
            case DataTableJournalAction.download:
                onGenerateJournal(data);
                break;
            default:
                break;
        }
    };

    const onPressSettingAction = (action: any) => {
        setSettingSidebarAction(action);
    };

    const onChangeField = (data: IFormField[]) => {
        setFields([...data]);
    };

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId);
        if (data?.valid) {
            setFields([...data.raw]);
            let auxData = { ...data.data };
            const body: CreateUpdateJournalRequest = {
                [Field.month]: formatDate(auxData?.[Field.month], 'MM/YY'),
                [Field.description]: auxData?.[Field.description],
                [Field.book]: auxData?.[Field.book]?.code,
                idExternalEnterprise: auxData?.[Field.client]?.code ?? null,
                nameBook: auxData?.[Field.book]?.name,
            };
            createUpdateData.onChangeLoading(true);
            let result: GenericResponse = undefined;
            switch (sidebarAction) {
                case DataTableActions.create:
                    result = await JournalController.insertJournal(body);
                    break;
                case DataTableActions.update:
                    body.idJournalHeader = itemSelected?.idJournalHeader;
                    result = await JournalController.updateJournal(body);
                    break;
                default:
                    break;
            }
            consoleLog('handlerSubmit', result, body);
            createUpdateData.setData(result);
            const success = result.status === ResponseCodeDB.success;
            if (success) {
                sidebar.onChangeDisplay(false);
                onGetJournals();
            }
            createUpdateData.onChangeLoading(false);
            showToast({
                id: toastId,
                title: sidebarAction === DataTableActions.update ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status,
            });
            setItemSelected(null);
        }
    };

    const renderForm = useMemo(() => {
        let textSubmit = submitButtonCreate;
        if (sidebarAction === DataTableActions.update) textSubmit = submitButtonUpdate;
        return (
            <FormComponent
                ref={formRef}
                fields={fields}
                handlerSubmitText={textSubmit}
                containerStyle={{
                    padding: '10%',
                }}
                handlerSubmit={(data) => handlerSubmit(data)}
                renderBottomSubmitForm={sidebarAction === DataTableActions.view ? () => <></> : null}
                onChangeField={onChangeField}
                loading={createUpdateData?.loadingsRef?.current?.find}
                loadingView={books?.loadingsRef?.current?.find}
            />
        );
    }, [fields, sidebarAction, createUpdateData?.loadingsRef?.current?.find]);

    const onChangeJournalDetailView = (data: JournalListData) => {
        setJournalDetailsView(data);
    };

    const renderBodyValue = (data: JournalListData, field: string) => {
        if (field === 'total') {
            return <span>{formatCurrency(data?.[field], 'USD')}</span>;
        } else if (field === Field.month) {
            const date = stringToDate(data[field], 'MM/YY');
            const dateString = formatDate(date, 'MMM-YYYY');
            return <span>{dateString}</span>;
        }
        return <TextEllipsisComponent rawText={data?.[field]} text={truncateText(data?.[field])} numberLines={1} />;
    };

    const validateRenderAction = () => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.journal, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.journal,
                AccessType.delete
            ),
            [DataTableJournalAction.download]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.journal,
                AccessType.download
            ),
        };
        return actions;
    };

    return {
        renderStartContent,
        renderEndContent,
        alert,
        sidebar,
        renderForm,
        settingAlert,
        settingSidebar,
        renderSettingForm,
        findData,
        journalDetailsView,
        renderFilters,
        onPressAction,
        onChangeJournalDetailView,
        renderBodyValue,
        validateRenderAction,
    };
};
