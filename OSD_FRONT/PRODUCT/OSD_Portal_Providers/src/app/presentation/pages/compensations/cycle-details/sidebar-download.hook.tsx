import { consoleLog, onCancelToken } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import React, { useContext, useEffect, useMemo } from 'react';
import { ButtonIconPosition, ButtonSize, ElementIteration, FileDocument, ResponseCodeDB } from 'shared-types';
import {
    CompensationDetailHeaderField,
    CompensationField,
    CompensationsDownloadField,
    CreateUpdateUserConfigRequest,
    CycleField,
    DownloadCompensationsRequest,
    QueryContext,
    SidebarDownloadCompensationsProps,
    UserConfig,
    UserConfigDetail,
    UserConfigRequest,
    UserConfigResponse,
    UserConfigType,
} from 'shared-types-product';
import {
    ButtonComponent,
    DictionaryContext,
    FormComponent,
    getFieldValue,
    getIndexField,
    handlerSubmitForm,
    useLoadingData,
    useSidebarContentHook,
} from 'ui-components';

import { useCompensationFieldsHook } from './compensation.fields';
import { SidebarDownloadTable } from './sidebar-download.table';

export const useSidebarDownloadCompensationsHook = (props: SidebarDownloadCompensationsProps) => {
    const { compensationsData, cycleData, originalFields, originalLabels, showToast, renderBodyValue } = props;

    const { getLabelLanguage } = useContext(DictionaryContext);
    const {
        titleDownloadCompensation,
        payrollReferenceLabel,
        providerNotesLabel,
        adminNotesLabel,
        loadConfigurationButton,
        saveConfigurationButton,
        toastDownloadCompensationTitle,
        toastDownloadEmptyConfigMessage,
        practiceNameLabel,
        contractPercLabel,
        calculatedAmountLabel,
        deductionsLabel,
    } = getLabelLanguage('providers.compensations');
    const { amountLabel, totalLabel } = getLabelLanguage('providers.common');
    const { downloadText } = getLabelLanguage('others');

    const loadConfig = useLoadingData<UserConfigResponse, UserConfig>({ dataKey: 'data' });
    const saveConfig = useLoadingData();
    const downloadAction = useLoadingData();

    const sidebar = useSidebarContentHook({ onClose: () => {} });

    const downloadCompensationFields = useMemo(
        () => [
            ...originalFields,
            CompensationField.PayrollRef,
            CompensationField.ProviderNotes,
            CompensationField.AdminNotes,
        ],
        [originalFields]
    );

    const downloadCompensationLabels = useMemo(
        () => [...originalLabels, payrollReferenceLabel, providerNotesLabel, adminNotesLabel],
        [originalLabels]
    );

    const downloadDetailsFields = useMemo(
        () => [
            CompensationDetailHeaderField.PracticeName,
            CompensationField.Amount,
            CompensationField.Contract,
            CompensationField.Calculated,
            CompensationField.Deductions,
            CompensationField.Total,
        ],
        []
    );

    const downloadDetailsLabels = useMemo(
        () => [practiceNameLabel, amountLabel, contractPercLabel, calculatedAmountLabel, deductionsLabel, totalLabel],
        []
    );

    const compensationFields = useMemo(() => {
        return downloadCompensationFields.map((field, index) => ({
            code: field,
            name: downloadCompensationLabels[index],
            disabled: field === CompensationField.ProviderName,
        }));
    }, [downloadCompensationFields, downloadCompensationLabels]);

    const detailsFields = useMemo(() => {
        return downloadDetailsFields.map((field, index) => ({
            code: field,
            name: downloadDetailsLabels[index],
        }));
    }, [downloadDetailsFields, downloadDetailsLabels]);

    const {
        downloadCompFields: fields,
        downloadCompFieldsRef: fieldsRef,
        setDownloadCompFields: setFields,
    } = useCompensationFieldsHook();

    const indexCompensationColumns = getIndexField(fields, CompensationsDownloadField.CompensationColumns);
    const indexDetailsColumns = getIndexField(fields, CompensationsDownloadField.DetailsColumns);
    const selectedCompensationColumns = getFieldValue(fields, CompensationsDownloadField.CompensationColumns) || [];
    const selectedDetailsColumns = getFieldValue(fields, CompensationsDownloadField.DetailsColumns) || [];
    const [loadedInitialConfig, setLoadedInitialConfig] = React.useState(false);

    useEffect(() => {
        if (!sidebar.displayRef.current) return;
        const selected = compensationFields.slice(0, -3) ?? [];
        const auxFields = [...fieldsRef.current];
        auxFields[indexCompensationColumns].valid = true;
        auxFields[indexCompensationColumns].value = selected;
        auxFields[indexCompensationColumns].extraData = { data: compensationFields };
        setFields(auxFields);
        setLoadedInitialConfig(true);
    }, [sidebar.displayRef.current, compensationFields]);

    useEffect(() => {
        const auxFields = [...fieldsRef.current];
        auxFields[indexDetailsColumns].value = detailsFields;
        auxFields[indexDetailsColumns].extraData = { data: detailsFields };
        setFields(auxFields);
    }, [detailsFields]);

    useEffect(() => {
        // Multiselect Bug Patch: if click on remove icon, removes even disabled options
        if (loadedInitialConfig && selectedCompensationColumns.length === 0) {
            const auxFields = [...fieldsRef.current];
            const providerNameField = compensationFields.find((field) => field.code === CompensationField.ProviderName);
            if (providerNameField) {
                auxFields[indexCompensationColumns].valid = true;
                auxFields[indexCompensationColumns].value = [providerNameField];
            }
            setFields(auxFields);
        }
    }, [selectedCompensationColumns, loadedInitialConfig]);

    useEffect(() => {
        if (!sidebar.displayRef.current) return;
        getUserConfigByType();
        return () => {
            cancelGetUserConfigByType();
        };
    }, [sidebar.displayRef.current]);

    useEffect(() => {
        const auxFilters = [...fieldsRef.current];
        auxFilters[indexCompensationColumns].config.multiselect.onRetryRequest = getUserConfigByType;
        auxFilters[indexCompensationColumns].config.multiselect.loading = loadConfig.loadingsRef.current.find;
        setFields(auxFilters);
    }, [loadConfig.loadingsRef.current.find]);

    const handleOpen = () => {
        sidebar.onChangeDisplay(true, {
            title: titleDownloadCompensation,
        });
    };

    const downloadCompensations = async () => {
        downloadAction.onChangeLoading(true);
        const formResult = handlerSubmitForm(fields);
        const body: DownloadCompensationsRequest = {
            [CycleField.Id]: cycleData[CycleField.Id],
            [CompensationsDownloadField.CompensationColumns]:
                formResult.data[CompensationsDownloadField.CompensationColumns]?.map((field) => field.code) ?? [],
            [CompensationsDownloadField.DetailsColumns]:
                formResult.data[CompensationsDownloadField.DetailsColumns]?.map((field) => field.code) ?? [],
        };
        const result = await ProviderController.downloadCompensations(body);
        consoleLog('downloadCompensations', result, body);
        const file: FileDocument = result.data?.[CompensationsDownloadField.File];
        if (file) {
            const link = document.createElement('a');
            link.href = `data:${file.mimeType};base64,${file.base64}`;
            link.download = `${file.name}.${file.ext}`;
            document.body.appendChild(link);
            link.click();
            link.remove();
        }
        showToast({
            title: toastDownloadCompensationTitle,
            subtitle: result?.message,
            resultCode: result?.status ?? ResponseCodeDB.error,
        });
        downloadAction.onChangeLoading(false);
    };

    const cancelGetUserConfigByType = () => onCancelToken?.(QueryContext.getUserConfigByType);

    const getUserConfigByType = async () => {
        loadConfig.onChangeLoading(true);
        const body: UserConfigRequest = {
            configurationTypeName: UserConfigType.CompensationsDownload,
        };
        const result = await ProviderController.getUserConfigByType(body);
        consoleLog('getUserConfigByType', result, body);
        loadConfig.setData(result);
        if (result.data?.length > 0) {
            const config = result.data.find((item: UserConfig) => item.configKey === UserConfigDetail.VisibleColumns);
            if (config) {
                const selectedFields: {
                    [CompensationsDownloadField.CompensationColumns]: ElementIteration[];
                    [CompensationsDownloadField.DetailsColumns]: ElementIteration[];
                } = JSON.parse(config.configValue);
                const updatedFields = compensationFields.filter((field) =>
                    selectedFields?.[CompensationsDownloadField.CompensationColumns]?.some(
                        (selectedField) => selectedField.code === field.code
                    )
                );
                const updatedDetailsFields = detailsFields.filter((field) =>
                    selectedFields?.[CompensationsDownloadField.DetailsColumns]?.some(
                        (selectedField) => selectedField.code === field.code
                    )
                );
                if (updatedFields.length > 0) {
                    const auxFields = [...fieldsRef.current];
                    auxFields[indexCompensationColumns].value = updatedFields;
                    auxFields[indexDetailsColumns].value = updatedDetailsFields;
                    setFields(auxFields);
                }
            }
        } else {
            showToast({
                title: toastDownloadCompensationTitle,
                subtitle: toastDownloadEmptyConfigMessage,
                resultCode: ResponseCodeDB.warning,
            });
        }
        loadConfig.onChangeLoading(false);
    };

    const handleSaveConfig = async () => {
        saveConfig.onChangeLoading(true);
        const formResult = handlerSubmitForm(fields);
        const body: CreateUpdateUserConfigRequest = {
            configurationTypeName: UserConfigType.CompensationsDownload,
            configKey: UserConfigDetail.VisibleColumns,
            configValue: JSON.stringify(formResult.data),
        };
        const result = await ProviderController.createUpdateUserConfig(body);
        consoleLog('createUpdateUserConfig', result, body);
        showToast({
            title: toastDownloadCompensationTitle,
            subtitle: result?.message,
            resultCode: result?.status ?? ResponseCodeDB.error,
        });
        saveConfig.onChangeLoading(false);
    };

    const renderTableHeader = useMemo(() => {
        return (
            <div className="m-1 w-full flex" style={{ justifyContent: 'space-between' }}>
                <div className="flex gap-2">
                    <ButtonComponent
                        icon="pi pi-upload"
                        className="btn-alert btn-icon"
                        rounded={false}
                        size={ButtonSize.sm}
                        onPressButton={getUserConfigByType}
                        tooltip={loadConfigurationButton}
                        tooltipOptions={{ position: 'top' }}
                        loading={loadConfig.loadingsRef.current.find}
                        disable={saveConfig.loadingsRef.current.find}
                    />
                    <ButtonComponent
                        icon="pi pi-save"
                        className="btn-success btn-icon"
                        rounded={false}
                        size={ButtonSize.sm}
                        onPressButton={handleSaveConfig}
                        tooltip={saveConfigurationButton}
                        tooltipOptions={{ position: 'top' }}
                        loading={saveConfig.loadingsRef.current.find}
                        disable={selectedCompensationColumns.length === 0 || loadConfig.loadingsRef.current.find}
                    />
                </div>
                <ButtonComponent
                    icon="pi pi-download"
                    className="btn-icon"
                    rounded={false}
                    size={ButtonSize.sm}
                    textButton={downloadText}
                    iconPos={ButtonIconPosition.right}
                    onPressButton={downloadCompensations}
                    disable={selectedCompensationColumns.length === 0}
                    loading={saveConfig.loadingsRef.current.find || downloadAction.loadingsRef.current.find}
                />
            </div>
        );
    }, [fields, loadConfig, saveConfig, cycleData, selectedCompensationColumns, selectedDetailsColumns]);

    const renderDownloadForm = useMemo(() => {
        return (
            <>
                <FormComponent
                    fields={fields}
                    onChangeField={setFields}
                    renderBottomSubmitForm={() => <></>}
                    loading={saveConfig.loadingsRef.current.find}
                />
                <div className="p-1">
                    <SidebarDownloadTable
                        renderBodyValue={renderBodyValue}
                        selectedCompensationColumns={selectedCompensationColumns}
                        selectedDetailsColumns={selectedDetailsColumns}
                        compensationsData={compensationsData}
                        renderHeader={renderTableHeader}
                        cycleData={cycleData}
                    />
                </div>
            </>
        );
    }, [
        fields,
        cycleData,
        compensationsData,
        renderTableHeader,
        selectedCompensationColumns,
        selectedDetailsColumns,
        loadConfig.loadingsRef.current.find,
        saveConfig.loadingsRef.current.find,
    ]);

    return {
        sidebar,
        renderDownloadForm,
        handleOpen,
    };
};
