import {
    CatalogController,
    consoleLog,
    generateUuid,
    onCancelToken,
    ReportsController,
    SecurityController,
} from 'library-generic';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    CatalogData,
    CatalogDataRequest,
    CatalogDataResponse,
    CatalogKey,
    ClientPrefixData,
    ClientPrefixResponse,
    ElementIteration,
    FieldValidationType,
    FileDocument,
    FileType,
    FormComponentPropsRef,
    IconFamily,
    IFormField,
    ImportTemplateRequest,
    ImportTemplateResponse,
    MassiveImportProps,
    NotificationAction,
    NotificationData,
    QueryContext,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    UserProfileType,
} from 'shared-types';
import { MassiveImportField } from '.';
import { getIndexField, saveFileAs } from '../../../application';
import { colors } from '../../../domain';
import { useActivePermission, useLoadingData } from '../../hooks';
import { DictionaryContext, NotificationContext, ToastContext } from '../../providers';
import { ButtonComponent, FormComponent, IconComponent, TooltipComponent } from '../ui';

const mimeType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

const DynamicTemplates = new Set([
    CatalogKey.journalsMassiveTemplate,
    CatalogKey.usersMassiveTemplate,
    CatalogKey.clientsMassiveTemplate,
    CatalogKey.locationsMassiveTemplate,
]);

const toastId = ToastActionId.importTemplate;

export const MassiveImportForm = ({
    catalogTemplateKey,
    uploadRequest,
    handlerSubmit,
    enableClientSelector = true,
    downloadPermission = false,
    uploadPermission = false,
}: MassiveImportProps) => {
    const { getLabelLanguage } = useContext(DictionaryContext);
    const { hideToast, showToast } = useContext(ToastContext);
    const { onAddNewNotification } = useContext(NotificationContext);

    const { clientLabel, clientPlaceholder, clientHint, fileLabel, filePlaceholder, fileHint, submitButton } =
        getLabelLanguage('uiComponents.massiveImport.form');
    const { hasPermissionProfile } = useActivePermission();

    const catalogTemplate = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });
    const downloadTemplate = useLoadingData<ImportTemplateResponse, FileDocument>({ dataKey: 'data' });
    const clientsData = useLoadingData<ClientPrefixResponse, ClientPrefixData>({ dataKey: 'data' });

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: MassiveImportField.client,
            label: clientLabel,
            placeholder: clientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: clientHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) && enableClientSelector,
            config: {
                dropdown: {
                    enableFilter: true,
                },
            },
        },
        {
            field: MassiveImportField.file,
            label: fileLabel,
            placeholder: filePlaceholder,
            type: TypeFormField.file,
            value: '',
            hint: uploadPermission ? fileHint : 'You must have permission to upload files',
            validationType: FieldValidationType.none,
            dirty: !uploadPermission,
            valid: false,
            required: true,
            active: true,
            disabled: !uploadPermission,
            config: {
                file: {
                    accept: mimeType,
                    type: FileType.document,
                },
            },
        },
    ]);
    const formRef = useRef<FormComponentPropsRef>(null);

    const clientItems: ElementIteration[] = useMemo(() => {
        let items: ElementIteration[] = null;
        if (clientsData?.dataRef?.current) {
            items = clientsData.existDataList()
                ? clientsData.getDataList().map((item) => ({
                      code: item.idExternalEnterprise,
                      name: item.name,
                  }))
                : [];
        }
        return items;
    }, [clientsData?.dataRef?.current]);

    useEffect(() => {
        if (catalogTemplateKey === CatalogKey.locationsMassiveTemplate) {
            onGetCatalog();
        }
        onGetAllActiveClients();
        return () => {
            onCancelToken([QueryContext.getAllActiveClients, QueryContext.getCatalogData]);
        };
    }, []);

    useEffect(() => {
        onFillDataDropdown();
    }, [clientItems]);

    const onFillDataDropdown = () => {
        const auxFields = [...fields];
        const indexClient = getIndexField(auxFields, MassiveImportField.client);
        auxFields[indexClient].extraData = { data: clientItems };
        setFields(auxFields);
    };

    const onGetCatalog = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        catalogTemplate.onChangeLoading(true, typeLoading, enableLoading);
        const body: CatalogDataRequest = {
            name: CatalogKey.massUpload,
        };
        const result = await CatalogController.getCatalogData(body);
        consoleLog('onGetCatalog', result, body);
        catalogTemplate.setData(result);
        catalogTemplate.onChangeLoading(false, typeLoading, enableLoading);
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

    const onDownloadImportTemplate = async () => {
        hideToast(toastId);
        const indexClient = getIndexField(fields, MassiveImportField.client);
        const idExternalEnterprise = fields[indexClient]?.value?.code;
        if (fields[indexClient]?.active && !idExternalEnterprise) {
            showToast({
                id: toastId,
                title: 'Import Template',
                subtitle: 'Please, select a client',
                resultCode: ResponseCodeDB.error,
            });
            return;
        }
        downloadTemplate.onChangeLoading(true);
        const idNotification = generateUuid();
        const body: ImportTemplateRequest = {
            type: catalogTemplateKey,
            idExternalEnterprise: idExternalEnterprise ?? null,
            idNotification,
        };
        const result = await ReportsController.getImportTemplate(body);
        consoleLog('onDownloadImportTemplate', result, body);
        const success = result.status === ResponseCodeDB.success;
        if (success && catalogTemplateKey !== CatalogKey.locationsMassiveTemplate) {
            const base64 = result?.data?.base64;
            const byteCharacters = atob(base64);
            const byteNumbers = Array.from(byteCharacters).map((c) => c.charCodeAt(0));
            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: result?.data?.mimeType });
            saveFileAs(blob, `${result?.data?.name}.${result?.data?.ext}`);
        } else if (success && catalogTemplateKey === CatalogKey.locationsMassiveTemplate) {
            // Send notification
            const notification = {
                statusCode: '200',
                message: 'Importing data',
                data: {
                    report: {},
                    actions: NotificationAction.GENERATING_TEMPLATE,
                    idNotification,
                },
            } as NotificationData;
            onAddNewNotification(notification);
        }
        downloadTemplate.setData(result);
        downloadTemplate.onChangeLoading(false);
        showToast({
            id: toastId,
            title: 'Import Template',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const renderRightFieldComponent = (formField: IFormField) => {
        if (formField.field === MassiveImportField.file) {
            let url = null;
            if (catalogTemplate?.dataRef?.current?.data?.length > 0) {
                const catalogItem = catalogTemplate?.dataRef?.current?.data.find((item) => item.code === catalogTemplateKey);
                url = catalogItem?.value ?? '';
            }

            return (
                <div className="flex align-items-center">
                    <div className="ml-2 flex justify-content-center align-items-center">
                        <TooltipComponent content="Download Template">
                            {DynamicTemplates.has(catalogTemplateKey) ? (
                                <ButtonComponent
                                    rounded={false}
                                    onPressButton={onDownloadImportTemplate}
                                    loading={downloadTemplate?.loadingsRef?.current?.find}
                                    icon={
                                        <IconComponent
                                            family={IconFamily.fontAwesome6}
                                            name="FaFileExcel"
                                            size={25}
                                            color={colors.forestgreen}
                                        />
                                    }
                                    className="btn-secondary btn-icon"
                                    isText
                                    container={{
                                        borderRadius: 100,
                                        padding: 0,
                                    }}
                                />
                            ) : (
                                <a href={`${url}?v=${Date.now()}`} target="_blank">
                                    <IconComponent
                                        family={IconFamily.fontAwesome6}
                                        name="FaFileExcel"
                                        size={25}
                                        container={{ padding: 0 }}
                                        color={colors.forestgreen}
                                    />
                                </a>
                            )}
                        </TooltipComponent>
                    </div>
                </div>
            );
        } else {
            return null;
        }
    };

    return (
        <FormComponent
            ref={formRef}
            fields={fields}
            handlerSubmitText={submitButton}
            containerStyle={{
                padding: '10px',
            }}
            handlerSubmit={(data) => handlerSubmit(data)}
            onChangeField={onChangeField}
            loading={uploadRequest?.loadingsRef?.current?.find}
            loadingView={clientsData?.loadingsRef?.current?.find || catalogTemplate?.loadingsRef?.current?.find}
            renderRightFieldComponent={downloadPermission ? renderRightFieldComponent : null}
            renderBottomSubmitForm={uploadPermission ? null : () => <></>}
        />
    );
};
