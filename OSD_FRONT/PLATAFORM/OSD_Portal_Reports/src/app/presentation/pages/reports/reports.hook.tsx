import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onCancelToken } from 'services/call-api.helper';
import { consoleLog } from 'services/console-log.helper';
import { useNavigation } from 'services/navigation.helper';
import { ReportsController } from 'services/reports.controller';
import { SecurityController } from 'services/security.controller';
import { generateUuid } from 'services/uuid.helper';
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    ClientPrefixData,
    ClientPrefixResponse,
    CreateUpdateAccountingReportRequest,
    CreateUpdateReportTemplateRequest,
    DataTableActions,
    DataTableReportsAction,
    DownloadReportRequest,
    FieldValidationType,
    FileType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    GetReportsTemplatesRequest,
    IconFamily,
    IFormField,
    MutationContext,
    NavigationPage,
    NotificationAction,
    NotificationData,
    PaletteColors,
    PermissionType,
    QueryContext,
    ReportsTemplatesListData,
    ReportsTemplatesListResponse,
    ReportTemplateDetail,
    ReportTemplateDetailRequest,
    ReportTemplateDetailResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    UserProfileType,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { ClientContext } from 'ui_components/client.provider';
import { formatDate } from 'ui_components/date-format.helper';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { saveFileAs } from 'ui_components/file-download.helper';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { NotificationContext } from 'ui_components/notification.provider';
import { colors } from 'ui_components/resources.util';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { ToastContext } from 'ui_components/toast.provider';
import { UserContext } from 'ui_components/user.provider';
import { ReportField, ReportsFilter, ReportTemplateField, useReportsFiltersHook } from '.';
import { CreateReportForm } from './create-report';

const toastId = ToastActionId.reports;

const mimeType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

export const useReportsHook = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const { goBack } = useNavigation();

    const { hasPermissionProfile } = useActivePermission();

    const {
        title,
        textGoBack,
        textNew,
        nameLabel,
        namePlaceholder,
        nameHint,
        fileLabel,
        filePlaceholder,
        fileHint,
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        clientLabel,
        clientPlaceholder,
        clientHint,
    } = getLabelLanguage('reports.reportsTemplates');

    const { titleCreateReport } = getLabelLanguage('reports.reports');

    const { hasAccessPermission } = useActivePermission();

    const { userData } = useContext(UserContext);
    const { idExternalEnterprise } = useContext(ClientContext);

    const { hideToast, showToast } = useContext(ToastContext);

    const { onAddNewNotification } = useContext(NotificationContext);

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null);
    const formRef = useRef<FormComponentPropsRef>(null);
    const [itemSelected, setItemSelected] = useState<ReportsTemplatesListData>(null);
    const createUpdateData = useLoadingData();
    const findData = useLoadingData<ReportsTemplatesListResponse, ReportsTemplatesListData>({ dataKey: 'data' });
    const reportTemplate = useLoadingData<ReportTemplateDetailResponse, ReportTemplateDetail>({ dataKey: 'data' });

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: ReportTemplateField.client,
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
            field: ReportTemplateField.name,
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
                input: {
                    maxLength: 255,
                    minLength: 4,
                },
            },
        },
        {
            field: ReportTemplateField.file,
            label: fileLabel,
            placeholder: filePlaceholder,
            type: TypeFormField.file,
            value: '',
            hint: fileHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                file: {
                    accept: mimeType,
                    type: FileType.document,
                },
            },
        },
    ]);

    const clientsData = useLoadingData<ClientPrefixResponse, ClientPrefixData>({ dataKey: 'data' });

    const {
        filtersRef,
        formFilterRef,
        renderFilters,
        onGetClientsByPrefix
    } = useReportsFiltersHook();

    const onCancelRequestSidebar = () => {
        onCancelToken([
            QueryContext.getReportTemplateById,
            MutationContext.createReportTemplate,
            MutationContext.updateReportTemplate
        ])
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

    const onResetFormReport = () => {
        setSidebarAction(null);
        setItemSelected(null);
    };

    const sidebarReport = useSidebarContentHook({
        onClose: onResetFormReport,
    });

    const onDeleteReportTemplate = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const body: ReportTemplateDetailRequest = {
            idReport: itemSelected?.idReport,
        };
        const result = await ReportsController.deleteReportTemplate(body);
        consoleLog('onDeleteReportTemplate', result, body);
        if (result?.status === ResponseCodeDB.success) await onGetReportsTemplates(false);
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
            onDeleteReportTemplate();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onDelete,
    });

    useEffect(() => {
        onGetAllActiveClients();
        return () => {
            onCancelToken([
                QueryContext.getAllActiveClients,
                QueryContext.getAllReportsTemplate,
                MutationContext.downloadReportTemplate
            ])
        };
    }, []);

    useEffect(() => {
        onGetReportsTemplates();
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, ReportsFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, ReportsFilter.search)].value,
    ]);

    useEffect(() => {
        onGetReportTemplateById();
    }, [itemSelected, sidebarAction]);

    useEffect(() => {
        onFillFields();
    }, [reportTemplate?.dataRef?.current, clientsData?.dataRef?.current?.data]);

    useEffect(() => {
        onFillDataDropdown();
    }, [clientsData?.dataRef?.current?.data]);

    const onGetAllActiveClients = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        if (!hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) return null;
        clientsData.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.getAllActiveClients();
        consoleLog('onGetAllActiveClients', result);
        clientsData.setData(result);
        clientsData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onFillDataDropdown = () => {
        let clientItems = [];
        const auxFields = [...fields];
        const indexClients = getIndexField(auxFields, ReportTemplateField.client);

        if (clientsData.existDataList()) {
            clientItems = clientsData.getDataList().map((item) => ({
                code: item.idExternalEnterprise,
                name: item.name,
            }));
        }

        auxFields[indexClients].extraData = { data: clientItems };
        setFields(auxFields);
    };

    const onGetReportsTemplates = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: GetReportsTemplatesRequest = {
            [ReportsFilter.search]: data?.data?.[ReportsFilter.search] ?? null,
            [ReportsFilter.client]: data?.data?.[ReportsFilter.client]?.code ?? null,
            [ReportsFilter.numberPage]: 1,
            [ReportsFilter.totalRow]: 20,
        };
        const result = await ReportsController.getAllReportsTemplate(body);
        consoleLog('onGetReportsTemplates', result, body);
        if (!result) return null
        findData.setData(result);
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true);
        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onPaginateGetReportsTemplates = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.page) => {
        if (!findData?.canPaginate) return null;
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: GetReportsTemplatesRequest = {
            [ReportsFilter.search]: data?.data?.[ReportsFilter.search] ?? null,
            [ReportsFilter.client]: data?.data?.[ReportsFilter.client]?.code ?? null,
            [ReportsFilter.numberPage]: findData.pageRef.current + 1,
            [ReportsFilter.totalRow]: 20,
        };
        const result = await ReportsController.getAllReportsTemplate(body);
        consoleLog('onPaginateGetReportsTemplates', result, body);
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idReport');
        }
        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onGetReportTemplateById = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        if ((sidebarAction === DataTableActions.update || sidebarAction === DataTableActions.view) && itemSelected) {
            reportTemplate.onChangeLoading(true, typeLoading, enableLoading);
            const result = await ReportsController.getReportTemplateById({
                idReport: itemSelected?.idReport,
            });
            consoleLog('onGetReportTemplateById', result);
            reportTemplate.setData(result);
            reportTemplate.onChangeLoading(false, typeLoading, enableLoading);
        }
    };

    const onFillFields = () => {
        if (reportTemplate?.dataRef?.current?.data) {
            const aux = { ...reportTemplate.dataRef.current.data };
            const auxFields = [...fields];
            const indexFile = getIndexField(auxFields, ReportTemplateField.file);
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true;
                    let item = null;
                    if (field.field === ReportTemplateField.name) {
                        field.value = aux.name;
                        field.valid = field.value?.trim?.()?.length > 0;
                        field.disabled = true;
                    } else if (field?.type === TypeFormField.dropdown) {
                        item = field?.extraData?.data?.find?.((i) => i?.code === aux[field?.field]);
                        field.value = item;
                        field.valid = !!item;
                    } else {
                        field.value = aux[field.field];
                    }
                }
            });
            auxFields[indexFile].value = aux?.url
                ? [
                    {
                        name: aux?.fileName,
                        ext: aux?.ext,
                        base64: aux?.base64,
                        url: aux?.url,
                        mimeType: `${aux?.mimeType}/${aux?.ext}`,
                        type: FileType.document,
                    },
                ]
                : [];
            auxFields[indexFile].valid = !!aux?.url;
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
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.reports, AccessType.upload);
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

    const onChangeField = (data: IFormField[]) => {
        setFields([...data]);
    };

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId);
        if (data?.valid) {
            setFields([...data.raw]);
            const auxData = { ...data.data };
            const body: CreateUpdateReportTemplateRequest = {
                [ReportTemplateField.file]: auxData?.[ReportTemplateField.file]?.[0],
                [ReportTemplateField.name]: auxData?.[ReportTemplateField.name],
                [ReportTemplateField.client]: auxData?.[ReportTemplateField.client]?.code,
            };
            createUpdateData.onChangeLoading(true);
            let result: GenericResponse = undefined;
            switch (sidebarAction) {
                case DataTableActions.create:
                    result = await ReportsController.createReportTemplate(body);
                    break;
                case DataTableActions.update:
                    body.idReport = itemSelected?.idReport;
                    result = await ReportsController.updateReportTemplate(body);
                    break;
                default:
                    break;
            }
            consoleLog('handlerSubmit', result, body);
            createUpdateData.setData(result);
            const success = result.status === ResponseCodeDB.success;
            if (success) {
                sidebar.onChangeDisplay(false);
                onGetReportsTemplates();
                if (hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) {
                    onGetClientsByPrefix();
                }
            }
            createUpdateData.onChangeLoading(false);
            showToast({
                id: toastId,
                title: sidebarAction === DataTableActions.update ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status,
            });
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
                loadingView={reportTemplate?.loadingsRef?.current?.find}
            />
        );
    }, [fields, sidebarAction, createUpdateData?.loadingsRef?.current?.find, reportTemplate?.loadingsRef?.current?.find]);

    const setDisabledValueFields = (value: boolean) => {
        const newFields: IFormField[] = fields.map((item: IFormField) => {
            return {
                ...item,
                disabled: value,
            };
        });
        setFields(newFields);
    };

    const onDownloadReportTemplate = async (data: ReportsTemplatesListData) => {
        findData.onChangeLoading(true);
        const body: DownloadReportRequest = {
            idReport: data?.idReport,
        };
        const result = await ReportsController.downloadReportTemplate(body);
        consoleLog('Download', result, body);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            const base64 = result?.data?.base64;
            const byteCharacters = atob(base64);
            const byteNumbers = Array.from(byteCharacters).map((c) => c.charCodeAt(0));
            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: result?.data?.mimeType });
            saveFileAs(blob, `${result?.data?.name}.${result?.data?.ext}`);
        }
        findData.onChangeLoading(false);
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const onPressAction = (action: any, data: ReportsTemplatesListData) => {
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
                setDisabledValueFields(true);
                sidebar.onChangeDisplay(true, {
                    title: '',
                });
                break;
            case DataTableActions.delete:
                alert.onChangeDisplay(true, {
                    title,
                    message: (
                        <div className="alert-custom-message-container">
                            <p className="alert-custom-text">
                                Are you sure to delete the record <strong>{` ${data?.name} ?`}</strong>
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
            case DataTableReportsAction.download:
                onDownloadReportTemplate(data);
                break;
            case DataTableReportsAction.createReport:
                sidebarReport.onChangeDisplay(true, {
                    title: titleCreateReport,
                });
                break;
            default:
                break;
        }
    };

    const validateRenderAction = () => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.reports, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.reports,
                AccessType.delete
            ),
            [DataTableActions.view]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.reports,
                AccessType.consult
            ),
            [DataTableReportsAction.download]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.reports,
                AccessType.download
            ),
            [DataTableReportsAction.createReport]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.reports,
                AccessType.create
            ),
        };
        return actions;
    };

    const getFilterLocation = (type: string, data: FormResult) => {
        let location = null;
        if (type === 'FND-001') {
            location = data[ReportField.group]?.map((item) => item.code);
        } else if (type === 'FND-002') {
            location = data[ReportField.locations];
        } else if (type === 'FND-003') {
            location = data[ReportField.type]?.map((item) => item.code);
        }
        return location;
    };

    const handlerSubmitReport = async (data: FormResult) => {
        hideToast(toastId);
        if (data?.valid) {
            const auxData = { ...data.data };
            const type = auxData[ReportField.filter]?.code;
            const idNotification = generateUuid();
            const body: CreateUpdateAccountingReportRequest = {
                bookIds: auxData[ReportField.book].map((book) => book.code),
                url: itemSelected?.url,
                filterBy: auxData[ReportField.filter]?.code,
                searchValue: getFilterLocation(type, auxData),
                date: formatDate(auxData?.[ReportField.month], 'YYYY-MM-DD'),
                isConsolidateSheet: auxData[ReportField.options].some((item) => item.code === 'CONSOLIDATE_SHEET'),
                isIndividualSheet: auxData[ReportField.options].some((item) => item.code === 'INDIVIDUAL_SHEET'),
                isIncludeCorporate: auxData[ReportField.options].some((item) => item.code === 'INCLUDE_CORPORATE'),
                idExternalEnterprise: idExternalEnterprise,
                idNotification,
                idUser: userData?.userInfo?.idUser,
            };
            createUpdateData.onChangeLoading(true);
            let result: GenericResponse = undefined;
            result = await ReportsController.generateReportFinancial(body);
            consoleLog('handlerSubmit', result, body);
            createUpdateData.setData(result);
            const success = result.status === ResponseCodeDB.success;
            if (success) {
                sidebarReport.onChangeDisplay(false);
                // Send notification
                const notification = {
                    statusCode: '200',
                    message: 'Generating report',
                    data: {
                        report: {},
                        actions: NotificationAction.GENERATING_REPORT,
                        idNotification,
                    },
                } as NotificationData;
                onAddNewNotification(notification);
            }
            createUpdateData.onChangeLoading(false);
            showToast({
                id: toastId,
                title: 'Create Report',
                subtitle: result?.message,
                resultCode: result?.status,
            });
        }
    };

    const renderFormReport = useMemo(() => {
        return (
            <CreateReportForm
                handlerSubmit={handlerSubmitReport}
                loading={createUpdateData?.loadingsRef?.current?.find}
                itemSelected={itemSelected}
            />
        );
    }, [
        createUpdateData?.loadingsRef?.current?.find,
        itemSelected
    ]);

    return {
        renderStartContent,
        renderEndContent,
        alert,
        sidebar,
        findData,
        renderForm,
        sidebarReport,
        renderFormReport,
        renderFilters,
        validateRenderAction,
        onPressAction,
        onPaginateGetReportsTemplates,
        hasPermissionProfile,
    };
};
