import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onCancelToken } from 'services/call-api.helper';
import { consoleLog } from 'services/console-log.helper';
import { JournalController } from 'services/journal.controller';
import { SecurityController } from 'services/security.controller';
import {
    ButtonIconPosition,
    CalendarViewType,
    ClientPrefixData,
    ClientPrefixResponse,
    CreateUpdateJournalSettingRequest,
    DataTableActions,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IconFamily,
    IFormField,
    JournalSettingDetailData,
    JournalSettingDetailResponse,
    JournalSettingRequest,
    MutationContext,
    PaletteColors,
    QueryContext,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    UserProfileType,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { getMinAndMaxDate, stringToDate } from 'ui_components/date-format.helper';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { colors } from 'ui_components/resources.util';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { ToastContext } from 'ui_components/toast.provider';
import { JournalBookForm, SettingField } from '.';

const toastId = ToastActionId.journal;

export const useJournalSettingFormHook = (props) => {
    const { settingSidebarActionRef, setSettingSidebarAction } = { ...props };

    const { getLabelLanguage } = useContext(DictionaryContext);
    const { hasPermissionProfile } = useActivePermission();

    const {
        title,
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        monthLabel,
        monthPlaceholder,
        monthHint,
        clientLabel,
        clientPlaceholder,
        clientHint,
    } = getLabelLanguage('journal.setting');

    const { hideToast, showToast } = useContext(ToastContext);

    const settingFormRef = useRef<FormComponentPropsRef>(null);

    const settingData = useLoadingData<JournalSettingDetailResponse, JournalSettingDetailData>();
    const createUpdateData = useLoadingData();

    const { minDate } = getMinAndMaxDate();

    const [settingFields, setSettingFields] = useState<IFormField[]>([
        {
            field: SettingField.client,
            label: clientLabel,
            placeholder: clientPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: clientHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: hasPermissionProfile([UserProfileType.SPAU]),
            config: {
                dropdown: {
                    enableFilter: true,
                },
            },
        },
        {
            field: SettingField.month,
            label: monthLabel,
            placeholder: monthPlaceholder,
            type: TypeFormField.calendar,
            value: null,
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
    ]);
    const settingFieldsRef = useRef<IFormField[]>([]);
    settingFieldsRef.current = settingFields;

    const sidebarAction = useMemo(() => settingSidebarActionRef?.current, [settingSidebarActionRef?.current]);
    const clientsData = useLoadingData<ClientPrefixResponse, ClientPrefixData>({ dataKey: 'data' });

    const onResetForm = () => {
        onCancelToken([
            QueryContext.getJournalSetting,
            MutationContext.createJournalSetting,
            MutationContext.updateJournalSetting
        ])
        const auxFields = settingFormRef?.current?.onResetForm?.();
        setSettingFields(auxFields);
        setSettingSidebarAction(null);
    };

    const settingSidebar = useSidebarContentHook({
        onClose: onResetForm,
    });

    const settingAlert = useAlertConfirmHook();

    useEffect(() => {
        onGetAllActiveClients();
        return () => {
            onCancelToken(QueryContext.getAllActiveClients)
        };
    }, []);

    useEffect(() => {
        onChangeSidebarAction();
    }, [sidebarAction]);

    useEffect(() => {
        onGetJournalSetting();
    }, [settingSidebar?.displayRef?.current, settingFields[getIndexField(settingFields, SettingField.client)]?.value?.code]);

    useEffect(() => {
        onFillFields();
    }, [settingData?.dataRef?.current?.data, clientsData?.dataRef?.current?.data]);

    useEffect(() => {
        onFillDataDropdown();
    }, [clientsData?.dataRef?.current?.data]);

    const onFillFields = () => {
        const auxFields = [...settingFieldsRef.current];
        if (settingData?.dataRef?.current?.data?.idJournalSetting) {
            const setting = { ...settingData.dataRef.current.data };
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true;
                    let item = null;
                    if (field?.type === TypeFormField.calendar) {
                        field.value = stringToDate(setting[field.field], 'YYYY-MM-DD');
                        field.valid = !!setting[field.field];
                    } else if (field?.type === TypeFormField.dropdown) {
                        item = field?.extraData?.data?.find?.((i) => i?.code === setting[field?.field]);
                        field.value = item;
                        field.valid = !!item;
                    } else {
                        field.value = setting[field.field];
                    }
                }
            });
        } else {
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true;
                    if (field?.type === TypeFormField.calendar) {
                        field.value = null;
                        field.valid = false;
                    }
                }
            });
        }
        setSettingFields(auxFields);
    };

    const onGetAllActiveClients = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        if (!hasPermissionProfile([UserProfileType.SPAU])) return null;
        clientsData.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.getAllActiveClients();
        consoleLog('onGetAllActiveClients', result);
        clientsData.setData(result);
        clientsData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onFillDataDropdown = () => {
        let clientItems = [];
        const auxFields = [...settingFields];
        const indexClients = getIndexField(auxFields, SettingField.client);

        if (clientsData.existDataList()) {
            clientItems = clientsData.getDataList().map((item) => ({
                code: item.idExternalEnterprise,
                name: item.name,
            }));
        }

        auxFields[indexClients].extraData = { data: clientItems };
        setSettingFields(auxFields);
    };

    const onGetJournalSetting = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        if (settingSidebar?.displayRef?.current) {
            settingData.onChangeLoading(true, typeLoading, enableLoading);
            const body: JournalSettingRequest = {
                idExternalEnterprise: settingFields[getIndexField(settingFields, SettingField.client)]?.value?.code ?? null,
            };
            const result = await JournalController.getJournalSetting(body);
            consoleLog('onGetJournalSetting', result, body);
            settingData.setData(result);
            settingData.onChangeLoading(false, typeLoading, enableLoading);
        }
    };

    const onChangeSidebarAction = () => {
        if (!sidebarAction) return null;
        settingSidebar.onChangeDisplay(true, {
            title: title,
        });
    };

    const onChangeField = (data: IFormField[]) => {
        setSettingFields([...data]);
    };

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId);
        if (data?.valid) {
            setSettingFields([...data.raw]);
            const body: CreateUpdateJournalSettingRequest = {
                idJournalSetting: settingData?.dataRef?.current?.data?.idJournalSetting,
                [SettingField.month]: data.data[SettingField.month],
                [SettingField.client]: data?.data?.[SettingField.client]?.code,
            };
            createUpdateData.onChangeLoading(true);
            let result: GenericResponse = undefined;
            if (settingData?.dataRef?.current?.data?.idJournalSetting) {
                result = await JournalController.updateJournalSetting(body);
            } else {
                result = await JournalController.createJournalSetting(body);
            }
            consoleLog('handlerSubmit', result, body);
            createUpdateData.setData(result);
            createUpdateData.onChangeLoading(false);
            showToast({
                id: toastId,
                title: sidebarAction === DataTableActions.update ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status,
            });
        }
    };

    const onDisplayBookForm = () => {
        const tint = colors.secondary as PaletteColors;
        settingAlert.onChangeDisplay(true, {
            message: <JournalBookForm />,
            color: tint,
            extraData: {
                colorClassName: 'secondary',
                enableClose: true,
                maximizable: true,
                className: 'custom-dialog-maximized',
                headerStyle: {
                    textAlign: 'left',
                },
                renderAction: () => null,
            },
            containerStyles: {
                height: '100vh',
                overflow: 'hidden',
            },
        });
    };

    const renderSettingForm = useMemo(() => {
        let textSubmit = settingData?.dataRef?.current?.data?.idJournalSetting ? submitButtonUpdate : submitButtonCreate;
        if (sidebarAction === DataTableActions.update) textSubmit = submitButtonUpdate;
        return (
            <FormComponent
                ref={settingFormRef}
                fields={settingFieldsRef.current}
                handlerSubmitText={textSubmit}
                containerStyle={{
                    padding: '10%',
                }}
                handlerSubmit={(data) => handlerSubmit(data)}
                renderBottomSubmitForm={sidebarAction === DataTableActions.view ? () => <></> : null}
                onChangeField={onChangeField}
                loading={createUpdateData?.loadingsRef?.current?.find}
                loadingView={settingData?.loadingsRef?.current?.find}
                renderFooterForm={() => (
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'end',
                            padding: '1rem 0 1rem 0',
                        }}
                    >
                        <ButtonComponent
                            textButton="Book Name"
                            rounded={false}
                            onPressButton={onDisplayBookForm}
                            icon={<IconComponent family={IconFamily.ion5} name="IoAddOutline" />}
                            iconPos={ButtonIconPosition.right}
                            className="btn-secondary btn-icon"
                            isText
                            container={{
                                borderRadius: 100,
                                marginRight: '0.5rem',
                                padding: 0,
                            }}
                        />
                    </div>
                )}
            />
        );
    }, [
        settingFieldsRef.current,
        settingData?.loadingsRef?.current?.find,
        settingData?.dataRef?.current?.data?.idJournalSetting,
        sidebarAction,
        createUpdateData?.loadingsRef?.current?.find,
    ]);

    return {
        settingAlert,
        settingSidebar,
        renderSettingForm,
    };
};
