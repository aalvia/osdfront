import { Fieldset } from 'primereact/fieldset';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { consoleLog } from 'services/console-log.helper';
import { MaintenanceController } from 'services/maintenance.controller';
import { PowerBIController } from 'services/power-bi.controller';
import { SecurityController } from 'services/security.controller';
import { onCancelGetAllSettings } from 'services/security.use-cases';
import { generateUuid } from 'services/uuid.helper';
import {
    AccessType,
    AdsItem,
    AlertAction,
    ButtonIconPosition,
    CalendarMode,
    CreateUpdateAdsSettingRequest,
    CreateUpdatePortalSettingRequest,
    DataTableActions,
    FieldValidationType,
    FileDocument,
    FileType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IconFamily,
    IFormField,
    NavigationPage,
    NotificationAction,
    NotificationData,
    PaletteColors,
    PermissionType,
    PortalSettingData,
    PortalSettingResponse,
    PowerBiConsumerRequest,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton,
    UserProfileType,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { AdsItemComponent } from 'ui_components/ads-item.component';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { AuthenticationFactorComponent } from 'ui_components/authentication-factor.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { convertDateToMomentDate, formatDate } from 'ui_components/date-format.helper';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { LabelComponent } from 'ui_components/label.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { NotificationContext } from 'ui_components/notification.provider';
import { colors } from 'ui_components/resources.util';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { ToastContext } from 'ui_components/toast.provider';
import { UserContext } from 'ui_components/user.provider';

enum Field {
    workspace = 'workspaceId',
    tenant = 'tenantId',
    mfa = 'MFA',
    ads = 'advertisements',
    name = 'advertisingName',
    duration = 'duration',
    image = 'image',
    email = 'email',
    sms = 'sms',
}

enum FieldMaintenance {
    isActive = 'isActive',
    message = 'message',
    maintenanceDate = 'maintenanceDate',
    startDate = 'startDate',
    startHour = 'startHour',
    endHour = 'endHour',
    endDate = 'endDate',
}

const toastId = ToastActionId.settings;
const toastIdCreateUpdate = ToastActionId.createUpdateSettings;
const toastIdUpdatePowerBI = ToastActionId.updatePowerBI;

export const useSettingsHook = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const { hideToast, showToast } = useContext(ToastContext);

    const { onAddNewNotification } = useContext(NotificationContext);

    const { onCloseSession } = useContext(UserContext);

    const { hasAccessPermission, hasPermissionProfile } = useActivePermission();

    const {
        title,
        addAds,
        updatePowerBI,
        workspaceLabel,
        workspacePlaceholder,
        workspaceHint,
        tenantLabel,
        tenantPlaceholder,
        tenantHint,
        mfaPlaceholder,
        mfaHint,
        emailPlaceholder,
        emailHint,
        smsPlaceholder,
        smsHint,
        adsLabel,
        adsPlaceholder,
        adsHint,
        nameLabel,
        namePlaceholder,
        nameHint,
        durationLabel,
        durationPlaceholder,
        durationHint,
    } = getLabelLanguage('administration.systemSetup.settings');

    const findData = useLoadingData<PortalSettingResponse, PortalSettingData>();
    const powerBI = useLoadingData<GenericResponse>();
    const createUpdateData = useLoadingData();
    const createUpdateAds = useLoadingData();
    const createUpdateMfaData = useLoadingData();
    const maintenanceLoadingData = useLoadingData();
    const updateAesKey = useLoadingData<GenericResponse>();
    const updateRsaKey = useLoadingData<GenericResponse>();
    const deleteAccount = useLoadingData<GenericResponse>();
    const refreshApp = useLoadingData<GenericResponse>();
    const clearRedis = useLoadingData<GenericResponse>();

    const adsFormRef = useRef<FormComponentPropsRef>(null);

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(DataTableActions.create);
    const sidebarActionRef = useRef<DataTableActions>(DataTableActions.create);
    sidebarActionRef.current = sidebarAction;

    const [displayAlert, setDisplayAlert] = useState(false);
    const displayAlertRef = useRef(false);
    displayAlertRef.current = displayAlert;

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.workspace,
            label: workspaceLabel,
            placeholder: workspacePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: workspaceHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: hasPermissionProfile(UserProfileType.SPAU),
            disabled: !hasPermissionProfile(UserProfileType.SPAU),
            config: {
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6,
                },
                input: {
                    enableCapitalize: false,
                },
            },
        },
        {
            field: Field.tenant,
            label: tenantLabel,
            placeholder: tenantPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: tenantHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: hasPermissionProfile(UserProfileType.SPAU),
            disabled: !hasPermissionProfile(UserProfileType.SPAU),
            config: {
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6,
                },
                input: {
                    enableCapitalize: false,
                },
            },
        },
        {
            field: Field.ads,
            label: adsLabel,
            placeholder: adsPlaceholder,
            type: TypeFormField.file,
            value: [],
            hint: adsHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
        },
    ]);
    const fieldsRef = useRef<IFormField[]>([]);
    fieldsRef.current = fields;

    const [adsFields, setAdsFields] = useState<IFormField[]>([
        {
            field: Field.name,
            label: nameLabel,
            placeholder: namePlaceholder,
            type: TypeFormField.input,
            value: null,
            hint: nameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
        },
        {
            field: Field.duration,
            label: durationLabel,
            placeholder: durationPlaceholder,
            type: TypeFormField.calendar,
            value: null,
            hint: durationHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                calendar: {
                    selectionMode: CalendarMode.range,
                    minDate: new Date(),
                },
            },
        },
        {
            field: Field.image,
            label: adsLabel,
            placeholder: adsPlaceholder,
            type: TypeFormField.file,
            value: [],
            hint: adsHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
        },
    ]);
    const adsFieldsRef = useRef<IFormField[]>([]);
    adsFieldsRef.current = adsFields;

    const [authFields, setAuthFields] = useState<IFormField[]>([
        {
            field: Field.mfa,
            type: TypeFormField.checkBox,
            value: [],
            hint: mfaHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA, UserProfileType.ADEX]),
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle,
                    contentTextStyle: { flex: 'initial', marginRight: 10 },
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 8,
                    lg: 6,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
            extraData: {
                data: [{ name: mfaPlaceholder, code: Field.mfa }],
            },
        },
        {
            field: Field.email,
            type: TypeFormField.checkBox,
            value: [],
            hint: emailHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA, UserProfileType.ADEX]),
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.checkbox,
                    contentTextStyle: { flex: 'initial', marginRight: 10 },
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 8,
                    lg: 6,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
            extraData: {
                data: [{ name: emailPlaceholder, code: Field.email }],
            },
        },
        {
            field: Field.sms,
            type: TypeFormField.checkBox,
            value: [],
            hint: smsHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA, UserProfileType.ADEX]),
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.checkbox,
                    contentTextStyle: { flex: 'initial', marginRight: 10 },
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 8,
                    lg: 6,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
            extraData: {
                data: [{ name: smsPlaceholder, code: Field.sms }],
            },
        },
    ]);
    const authFormRef = useRef<FormComponentPropsRef>(null);
    const formRef = useRef<FormComponentPropsRef>(null);

    const hourOptions = Array.from({ length: 24 }, (_, i) => {
        const hour = i;
        const hourLabel = i <= 12 ? i : i - 12;
        const period = hour < 12 ? 'AM' : 'PM';
        return { name: `${hourLabel.toString().padStart(2, '0')} ${period}`, code: hour.toString() };
    });

    const [maintenanceFields, setMaintenanceFields] = useState<IFormField[]>([
        {
            field: FieldMaintenance.isActive,
            type: TypeFormField.checkBox,
            value: ['active'],
            hint: 'Enable maintenance mode',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: hasPermissionProfile(UserProfileType.SPAU),
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle,
                    contentTextStyle: { flex: 'initial', marginRight: 10 },
                },
                sizes: {
                    xs: 12,
                    sm: 6,
                    md: 8,
                    lg: 6,
                    xl: 3,
                    xxl: 3,
                    xxxl: 3,
                },
            },
            extraData: {
                data: [{ name: 'Activate Maintenance', code: FieldMaintenance.isActive }],
            },
        },
        {
            field: FieldMaintenance.message,
            type: TypeFormField.input,
            value: 'The OSDental platform will undergo maintenance on {date} from {hour_start} to {hour_end}. During this time, the system will be in Maintenance Mode. We appreciate your patience as we work to provide better service.',
            label: 'Maintenance Message',
            placeholder: 'Enter the message to be displayed to users',
            hint: 'This message will be shown to all users when the system is in maintenance mode',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            disabled: true,
            active: hasPermissionProfile(UserProfileType.SPAU),
            config: {
                sizes: {
                    xs: 12,
                    sm: 12,
                    md: 12,
                    lg: 12,
                    xl: 12,
                    xxl: 12,
                    xxxl: 12,
                },
            },
            extraData: {
                originalMessage:
                    'The OSDental platform will undergo maintenance on {date} from {hour_start} to {hour_end}. During this time, the system will be in Maintenance Mode. We appreciate your patience as we work to provide better service.',
            },
        },
        {
            field: FieldMaintenance.maintenanceDate,
            type: TypeFormField.calendar,
            value: null,
            label: 'Maintenance Date',
            placeholder: 'Select maintenance date',
            hint: 'Date when maintenance will occur',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            disabled: true,

            // Siempre mantenemos active=true para que el campo se muestre
            active: true,
            config: {
                calendar: {
                    showTime: false,
                    hourFormat: '12',
                    minDate: new Date(),
                },
                sizes: {
                    xs: 12,
                    sm: 12,
                    md: 12,
                    lg: 12,
                    xl: 12,
                    xxl: 12,
                    xxxl: 12,
                },
            },
        },
        {
            field: FieldMaintenance.startHour,
            type: TypeFormField.dropdown,
            value: null,
            label: 'Start Hour',
            placeholder: 'Select hour',
            hint: 'Hour when maintenance will begin (24h format)',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            disabled: true,
            // Siempre mantenemos active=true para que el campo se muestre
            active: true,
            config: {
                dropdown: {
                    dataKey: 'code',
                },
                sizes: {
                    xs: 12,
                    sm: 12,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6,
                },
            },
            extraData: {
                data: hourOptions,
            },
        },
        {
            field: FieldMaintenance.endHour,
            type: TypeFormField.dropdown,
            value: null,
            label: 'End Hour',
            placeholder: 'Select hour',
            hint: 'Hour when maintenance will end (24h format)',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            disabled: true,
            // Siempre mantenemos active=true para que el campo se muestre
            active: true,
            config: {
                dropdown: {
                    dataKey: 'code',
                },
                sizes: {
                    xs: 12,
                    sm: 12,
                    md: 6,
                    lg: 6,
                    xl: 6,
                    xxl: 6,
                    xxxl: 6,
                },
            },
            extraData: {
                data: hourOptions,
            },
        },
    ]);
    const [maintenanceId, setMaintenanceId] = useState<string | null>(null);
    const maintenanceFormRef = useRef<FormComponentPropsRef>(null);

    const { userData } = useContext(UserContext);

    const nameUser = userData?.userInfo?.firstName;

    useEffect(() => {
        onGetSettings();
        onGetMaintenance();
        return () => {
            onCancelGetAllSettings();
        };
    }, []);

    useEffect(() => {
        onFillFields();
    }, [findData?.dataRef?.current]);

    const onClose = () => {
        onCloseAlert();
    };

    const alert = useAlertConfirmHook({
        onClose,
    });

    const onCloseAlert = () => {
        setDisplayAlert(false);
    };

    const onHandlerSubmit = (result: GenericResponse) => {
        const data = alert.onGetAlertData();
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            consoleLog('onHandlerSubmit', data);
            data?.extraData?.action?.();
            alert.onChangeDisplay(false);
            onCloseAlert();
        }
    };

    const onConfirmDeleteAccount2Factor = () => {
        const tint = colors.warning as PaletteColors;
        alert.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onDeleteAccount(),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true,
            },
        });
    };

    const onAlertDeleteAccount = (action?: AlertAction) => {
        if (action === AlertAction.confirm) {
            onConfirmDeleteAccount2Factor();
        }
    };

    const alertAccount = useAlertConfirmHook({
        onClose: onAlertDeleteAccount,
    });

    const onDeleteAccount = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        deleteAccount.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.deleteUserAccount();
        consoleLog('onDeleteAccount', result);
        deleteAccount.setData(result);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            onCloseSession();
        }
        deleteAccount.onChangeLoading(false, typeLoading, enableLoading);
        showToast({
            id: toastId,
            title: 'Delete User Account',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const canCreateUpdate = useMemo(() => {
        return (
            hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupSettings, AccessType.create) ||
            hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupSettings, AccessType.edit)
        );
    }, []);

    const onFillFields = () => {
        let setting = {};
        if (findData?.dataRef?.current?.data?.settings?.length > 0) {
            findData.dataRef.current.data.settings.forEach((item) => {
                setting[item.name] = item.value;
            });
            setting[Field.mfa] = setting[Field.mfa] === '1';
            setting[Field.email] = setting[Field.email] === '1';
            setting[Field.sms] = setting[Field.sms] === '1';
        }
        if (Object.keys(setting).length > 0) {
            const auxFields = [...fieldsRef.current];
            const indexAds = getIndexField(auxFields, Field.ads);
            auxFields.forEach((field) => {
                switch (field.type) {
                    case TypeFormField.input:
                        field.value = setting[field.field];
                        field.valid = !!field.value;
                        break;
                    case TypeFormField.checkBox:
                        field.value = setting[field.field] ? field.extraData?.data : [];
                        break;
                    case TypeFormField.file:
                        field.value = setting[field.field] ? field.extraData?.data : [];
                        break;
                    default:
                        break;
                }
            });
            auxFields[indexAds].value =
                findData?.dataRef?.current?.data?.advertisements?.length > 0
                    ? findData.dataRef.current.data.advertisements.map((item) => ({
                          ...item.image,
                          startDate: item.startDate,
                          endDate: item.endDate,
                          idAdvertising: item?.idAdvertising,
                          [Field.name]: item.name,
                          type: FileType.image,
                      }))
                    : [];
            setFields(auxFields);
        }
        onFillFieldsAuth(setting);
    };

    const onFillFieldsAuth = (setting) => {
        if (Object.keys(setting).length > 0) {
            const auxFields = [...authFields];
            let mfaField = null;
            auxFields.forEach((field) => {
                if (field.type === TypeFormField.checkBox) {
                    field.value = setting[field.field] ? field.extraData?.data : [];
                    if (field.field === Field.mfa) {
                        mfaField = field;
                    }
                    if ((field.field === Field.email || field.field === Field.sms) && mfaField.value.length === 0) {
                        field.disabled = true;
                    }
                }
            });
            setAuthFields(auxFields);
        }
    };

    const onFillFieldsMaintenance = (setting) => {
        if (Object.keys(setting).length > 0) {
            const auxFields = [...maintenanceFields];
            auxFields.forEach((field) => {
                if (field.type === TypeFormField.checkBox) {
                    field.value = setting[field.field] ? field.extraData?.data : [];
                } else {
                    field.value = setting[field.field] || field.value;
                }

                // Habilitar/deshabilitar campos dependiendo del estado del toggle
                if (field.field !== FieldMaintenance.isActive) {
                    field.disabled = !setting[FieldMaintenance.isActive];
                }
            });
            setMaintenanceFields(auxFields);
        }
    };

    useEffect(() => {
        const now = new Date();

        const maintenanceSettings = {
            [FieldMaintenance.isActive]: false,
            [FieldMaintenance.message]:
                'The OSDental platform will undergo maintenance on {date} from {hour_start} {schedule_start} to {hour_end} {schedule_end}. During this time, the system will be in Maintenance Mode. We appreciate your patience as we work to provide better service.',
            [FieldMaintenance.startDate]: now,
            [FieldMaintenance.startHour]: '{hour_start} {schedule_start}',
            [FieldMaintenance.endHour]: '{hour_end} {schedule_end}',
        };
        onFillFieldsMaintenance(maintenanceSettings);
    }, []);

    const onGetSettings = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.getAllSettings();
        consoleLog('onGetSettings', result);
        findData.setData(result);
        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    function convertUTCToLocalString(utcStr) {
        const dateUTC = new Date(utcStr);
        const timezoneOffset = dateUTC.getTimezoneOffset();
        const localTime = new Date(dateUTC.getTime() - timezoneOffset * 60000);
        const year = localTime.getFullYear();
        const month = String(localTime.getMonth() + 1).padStart(2, '0');
        const day = String(localTime.getDate()).padStart(2, '0');
        const hour = String(localTime.getHours()).padStart(2, '0');
        return `${year}-${month}-${day}T${hour}:00:00`;
    }

    const onGetMaintenance = async () => {
        const result = await MaintenanceController.getMaintenanceByIdLegacy();
        consoleLog('onGetMaintenance', result);
        const data = result?.data;

        if (data && Object.keys(data).length > 0) {
            updateMaintenanceFormWithData(data);
        }
    };

    const updateMaintenanceFormWithData = (data: any) => {
        try {
            const updatedFields = [...maintenanceFields];
            updatedFields.forEach((field) => {
                switch (field.field) {
                    case FieldMaintenance.isActive:
                        field.value = data.isActive ? field?.extraData?.data : [];
                        field.disabled = false;
                        break;

                    case FieldMaintenance.maintenanceDate:
                        if (data.startDate) {
                            const date = new Date(`${data.startDate}Z`);
                            field.value = date;
                            field.disabled = false;
                            field.required = false;
                        }
                        break;

                    case FieldMaintenance.startHour:
                        if (data.startDate) {
                            const startDateLocal = convertUTCToLocalString(data.startDate);
                            const time = startDateLocal.substring(11, 16);
                            const hourOnly = parseInt(time.split(':')[0], 10).toString();
                            const startOption = hourOptions.find((option) => option.code === hourOnly);
                            if (startOption) {
                                field.value = startOption;
                                field.disabled = false;
                                field.required = false;
                            }
                        }
                        break;

                    case FieldMaintenance.endHour:
                        if (data.endDate) {
                            const endDateLocal = convertUTCToLocalString(data.endDate);
                            const time = endDateLocal.substring(11, 16);
                            const hourOnly = parseInt(time.split(':')[0], 10).toString();
                            const endOption = hourOptions.find((option) => option.code === hourOnly);
                            if (endOption) {
                                field.value = endOption;
                                field.disabled = false;
                                field.required = false;
                            }
                        }
                        break;

                    case FieldMaintenance.message:
                        if (data.description) {
                            field.value = data.description;
                            field.extraData = {
                                ...field.extraData,
                                originalMessage: data.description,
                            };
                            field.disabled = false;
                        }
                        break;
                }
            });
            setMaintenanceFields(updatedFields);
            if (data.idMaintenance) {
                setMaintenanceId(data.idMaintenance);
            }
        } catch (error) {
            consoleLog('Error al actualizar el formulario con los datos:', error);
        }
    };

    const onChangeField = (data: IFormField[]) => {
        setFields([...data]);
    };

    const onChangeAdsField = (data: IFormField[]) => {
        setAdsFields([...data]);
    };

    const onResetAdsForm = () => {
        const auxAdsFields = adsFormRef?.current?.onResetForm?.();
        setAdsFields(auxAdsFields);
        setSidebarAction(null);
    };

    const sidebar = useSidebarContentHook({
        onClose: onResetAdsForm,
    });

    const handlerSubmitAds = async (data: FormResult) => {
        hideToast(toastId);
        if (data?.valid) {
            const [startDate, endDate] = convertDateToMomentDate(data.data[Field.duration]);
            if (!endDate) {
                const auxFields = [...data.raw];
                auxFields[getIndexField(auxFields, Field.duration)].valid = false;
                setAdsFields([...auxFields]);
                return;
            }
            const auxAds: AdsItem = {
                ...data.data[Field.image][0],
                [Field.name]: data.data[Field.name],
                startDate,
                endDate,
            };
            const auxFields = [...fieldsRef.current];
            const indexAds = getIndexField(auxFields, Field.ads);
            const exist = auxFields[indexAds]?.value?.some?.((item) => item?.[Field.name] === auxAds?.[Field.name]);
            auxFields[indexAds].dirty = true;
            if (!exist) {
                auxFields[indexAds].value.push(auxAds);
                setFields(auxFields);
                adsFormRef?.current?.onResetForm?.();
            } else {
                showToast({
                    id: addAds,
                    title: title,
                    subtitle: 'The advertising is already added',
                    resultCode: ResponseCodeDB.warning,
                });
            }

            consoleLog('', exist, auxAds, auxFields[indexAds]);
        }
    };

    const onRemoveItem = (ads: AdsItem) => {
        const auxFields = [...fieldsRef.current];
        const indexAds = getIndexField(auxFields, Field.ads);
        const indexItem = auxFields[indexAds].value.findIndex((item) => item[Field.name] === ads[Field.name]);
        auxFields[indexAds].value.splice(indexItem, 1);
        consoleLog('', ads, auxFields);
        setFields(auxFields);
    };

    const renderFooterAdsForm = useMemo(() => {
        const indexAds = getIndexField(fieldsRef.current, Field.ads);
        const adsItems: FileDocument[] = fieldsRef.current[indexAds].value;
        if (adsItems?.length <= 0) return null;
        return (
            <div>
                {adsItems.map((item, index) => (
                    <AdsItemComponent key={`item_index${index + 1}`} item={{ ...item }} onRemoveItem={onRemoveItem} />
                ))}
            </div>
        );
    }, [fieldsRef?.current]);

    const handlerSubmitMarketing = async () => {
        const indexAds = getIndexField(fieldsRef.current, Field.ads);
        let body = {
            advertisements: fieldsRef.current[indexAds].value,
        } as CreateUpdateAdsSettingRequest;
        createUpdateAds.onChangeLoading(true);
        const result = await SecurityController.createUpdateAdvertisements(body);
        createUpdateAds.setData(result);
        consoleLog('handlerSubmitAds', result, body);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            sidebar.onChangeDisplay(false);
            onGetSettings(false);
        }
        createUpdateAds.onChangeLoading(false);
        showToast({
            id: toastIdCreateUpdate,
            title: 'Update Ads settings',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const renderAdsForm = useMemo(() => {
        return (
            <div className="grid">
                <FormComponent
                    ref={adsFormRef}
                    handlerSubmitText={`Add ${addAds}`}
                    fields={adsFieldsRef.current}
                    containerStyle={{
                        padding: '10%',
                    }}
                    handlerSubmit={(data) => handlerSubmitAds(data)}
                    onChangeField={onChangeAdsField}
                    renderFooterForm={() => renderFooterAdsForm}
                    loading={createUpdateAds?.loadingsRef?.current?.find}
                    submitButtonClassName="btn-primary"
                />
                <div className="col-12" style={{ padding: '10%' }}>
                    <ButtonComponent
                        textButton="Save"
                        onPressButton={handlerSubmitMarketing}
                        iconPos={ButtonIconPosition.left}
                        className="btn-icon w-full"
                        loading={createUpdateAds?.loadingsRef?.current?.find}
                    />
                </div>
            </div>
        );
    }, [
        adsFieldsRef?.current,
        sidebarActionRef?.current,
        adsFormRef?.current,
        fieldsRef?.current,
        createUpdateAds?.loadingsRef?.current?.find,
    ]);

    const onPressAction = (action: DataTableActions) => {
        setSidebarAction(action);
        const tint = colors.warning as PaletteColors;
        if (action === DataTableActions.delete) {
            alert.onChangeDisplay(true, {
                title: 'Are you sure to delete this element',
                message: 'This action cannot be reversed',
                color: tint,
                icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
                extraData: {
                    colorClassName: 'warning',
                },
            });
        } else {
            sidebar.onChangeDisplay(true, {
                title: addAds,
            });
        }
    };

    const renderAddAds = useMemo(() => {
        const indexAds = getIndexField(fieldsRef.current, Field.ads);
        const suffix = fieldsRef.current[indexAds].value?.length > 0 ? ` (${fieldsRef.current[indexAds].value.length})` : '';
        return (
            <ButtonComponent
                disable={!canCreateUpdate || findData?.loadingsRef?.current?.find}
                textButton={`${addAds}${suffix}`}
                rounded={false}
                onPressButton={() => onPressAction(DataTableActions.create)}
                icon="pi pi-plus"
                iconPos={ButtonIconPosition.left}
                className="btn-icon"
                container={{
                    borderRadius: 5,
                    margin: 7,
                    marginLeft: 'auto',
                    marginRight: 'auto',
                }}
            />
        );
    }, [fieldsRef?.current, findData?.loadingsRef?.current?.find]);

    const onRefreshPowerBI = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        hideToast(toastIdUpdatePowerBI);
        powerBI.onChangeLoading(true, typeLoading, enableLoading);
        const idNotification = generateUuid();
        const body: PowerBiConsumerRequest = {
            idNotification,
        };
        const result = await PowerBIController.powerbiApiConsumer(body);
        consoleLog('onRefreshPowerBI', result, body);
        powerBI.setData(result);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            // Send notification
            const notification = {
                statusCode: '200',
                message: 'Power BI replication success',
                data: {
                    report: {},
                    actions: NotificationAction.POWER_BI_UPDATED,
                    idNotification,
                },
            } as NotificationData;
            onAddNewNotification(notification);
        }
        powerBI.onChangeLoading(false, typeLoading, enableLoading);
        showToast({
            id: toastIdUpdatePowerBI,
            title: updatePowerBI,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const renderRefreshPowerBI = useMemo(() => {
        const indexWorkspace = getIndexField(fields, Field.workspace);
        const indexTenant = getIndexField(fields, Field.tenant);
        return (
            <ButtonComponent
                textButton={updatePowerBI}
                rounded={false}
                disable={
                    !canCreateUpdate ||
                    fields[indexWorkspace]?.value?.length === 0 ||
                    fields[indexTenant]?.value?.length === 0
                }
                onPressButton={() => onRefreshPowerBI()}
                icon="pi pi-refresh"
                iconPos={ButtonIconPosition.left}
                className={`btn-icon mt-3 md:mt-0 ml-0 ${hasPermissionProfile(UserProfileType.SPAU) ? 'md:ml-3' : ''}`}
                container={{
                    borderRadius: 5,
                }}
                loading={powerBI?.loadingsRef?.current?.find}
            />
        );
    }, [powerBI?.loadingsRef?.current?.find, fields]);

    const onUpdateAesKey = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        updateAesKey.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.updateUserAesKey();
        consoleLog('onUpdateAesKey', result);
        updateAesKey.setData(result);
        updateAesKey.onChangeLoading(false, typeLoading, enableLoading);
        showToast({
            id: toastId,
            title: 'Update User AES Key',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const onUpdateRsaKey = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        updateRsaKey.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.updateRSAKeys();
        consoleLog('onUpdateRsaKey', result);
        updateRsaKey.setData(result);
        updateRsaKey.onChangeLoading(false, typeLoading, enableLoading);
        showToast({
            id: toastId,
            title: 'Update User AES Key',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const onConfirmUpdateAes = () => {
        const tint = colors.warning as PaletteColors;
        alert.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlertRef?.current} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onUpdateAesKey(),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true,
            },
        });
        setDisplayAlert(true);
    };

    const onConfirmUpdateRsa = () => {
        const tint = colors.warning as PaletteColors;
        alert.onChangeDisplay(true, {
            message: <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlertRef?.current} />,
            color: tint,
            extraData: {
                colorClassName: 'warning',
                action: () => onUpdateRsaKey(),
                enableConfirm: false,
                enableCancel: false,
                enableClose: true,
            },
        });
        setDisplayAlert(true);
    };

    const renderSecuritySection = useMemo(() => {
        if (hasPermissionProfile(UserProfileType.SPAU)) {
            return (
                <Fieldset legend="Security" className="w-full mb-3">
                    <div className="grid">
                        <div className="field col-12 md:col-6">
                            <LabelComponent label="AES" />
                            <ButtonComponent
                                textButton="Update AES"
                                rounded={false}
                                onPressButton={onConfirmUpdateAes}
                                icon="pi pi-refresh"
                                iconPos={ButtonIconPosition.left}
                                className="btn-icon"
                                container={{
                                    borderRadius: 5,
                                }}
                                loading={updateAesKey?.loadingsRef?.current?.find}
                            />
                        </div>
                        <div className="field col-12 md:col-6">
                            <LabelComponent label="RSA" />
                            <ButtonComponent
                                textButton="Update RSA"
                                rounded={false}
                                onPressButton={onConfirmUpdateRsa}
                                icon="pi pi-refresh"
                                iconPos={ButtonIconPosition.left}
                                className="btn-icon"
                                container={{
                                    borderRadius: 5,
                                }}
                                loading={updateRsaKey?.loadingsRef?.current?.find}
                            />
                        </div>
                    </div>
                </Fieldset>
            );
        }
        return null;
    }, [updateAesKey?.loadingsRef?.current?.find, updateRsaKey?.loadingsRef?.current?.find]);

    const renderMarketingForm = useMemo(() => {
        if (hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA])) {
            return (
                <div className="flex flex-column w-full">
                    <Fieldset legend="Marketing" className="w-full">
                        {renderAddAds}
                    </Fieldset>
                </div>
            );
        }
        return null;
    }, [renderAddAds]);

    const onConfirmDeleteAccount = () => {
        const tint = colors.warning as PaletteColors;
        alertAccount.onChangeDisplay(true, {
            title: 'Are you sure to delete this account',
            message: 'This action cannot be reversed',
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
            extraData: {
                colorClassName: 'warning',
            },
        });
    };

    const renderDeleteAccountSection = useMemo(() => {
        return (
            <div className="flex col-12 p-0 justify-content-end">
                <ButtonComponent
                    textButton="Delete User Account"
                    rounded={false}
                    onPressButton={onConfirmDeleteAccount}
                    icon="pi pi-trash"
                    iconPos={ButtonIconPosition.left}
                    className="btn-icon btn-warning"
                    container={{
                        borderRadius: 5,
                    }}
                    loading={deleteAccount?.loadingsRef?.current?.find}
                />
            </div>
        );
    }, []);

    const onCreateUpdateAuth = async (data: FormResult) => {
        const body = {
            mfa: data.data[Field.mfa]?.length > 0,
            email: data.data[Field.email]?.length > 0,
            sms: data.data[Field.sms]?.length > 0,
        };
        createUpdateMfaData.onChangeLoading(true);
        const result = await SecurityController.createUpdateMfa(body);
        createUpdateMfaData.setData(result);
        consoleLog('handlerSubmitAuth', result, body);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            onGetSettings(false);
        }
        createUpdateMfaData.onChangeLoading(false);
        showToast({
            id: toastIdCreateUpdate,
            title: 'Update MFA settings',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const validateAuth = (data: FormResult) => {
        let valid = true;
        if (data?.data?.[Field.mfa]?.length > 0) {
            if (data?.data?.[Field.email]?.length === 0 && data?.data?.[Field.sms]?.length === 0) {
                valid = false;
            }
        }
        return valid;
    };

    const handlerSubmitAuth = async () => {
        const data = authFormRef?.current?.onPressSubmit?.();
        hideToast(toastIdCreateUpdate);
        if (data?.valid) {
            if (validateAuth(data)) {
                setAuthFields([...data.raw]);
                const tint = colors.warning as PaletteColors;
                alert.onChangeDisplay(true, {
                    message: (
                        <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlertRef?.current} />
                    ),
                    color: tint,
                    extraData: {
                        colorClassName: 'warning',
                        action: () => onCreateUpdateAuth(data),
                        enableConfirm: false,
                        enableCancel: false,
                        enableClose: true,
                    },
                });
                setDisplayAlert(true);
            } else {
                showToast({
                    id: toastIdCreateUpdate,
                    title: 'Update MFA settings',
                    subtitle: 'If you have MFA enabled, you should activate the email or SMS box.',
                    resultCode: ResponseCodeDB.error,
                });
            }
        }
    };

    const onChangeAuthFields = (data: IFormField[]) => {
        let isChangeMfa = false;
        const mfaFieldPrev = authFields.find((item) => item.field === Field.mfa);
        const mfaField = data.find((item) => item.field === Field.mfa);
        const newFields = data.map((field) => {
            if (field.field === Field.mfa && mfaFieldPrev.value !== field.value) {
                isChangeMfa = true;
            }
            if (field.field === Field.email && isChangeMfa) {
                if (mfaField.value?.length > 0) {
                    field.value = field.extraData?.data;
                    field.disabled = false;
                } else {
                    field.value = [];
                    field.disabled = true;
                }
            }
            if (field.field === Field.sms && isChangeMfa) {
                if (mfaField.value?.length === 0) {
                    field.value = [];
                    field.disabled = true;
                } else {
                    field.disabled = false;
                }
            }
            return { ...field };
        });
        setAuthFields([...newFields]);
    };

    const renderAuthForm = useMemo(() => {
        if (hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA, UserProfileType.ADEX])) {
            return (
                <Fieldset legend="2F Auth" className="w-full">
                    <div className="grid">
                        <div className="col-12 md:col-8 lg:col-10">
                            <FormComponent
                                ref={authFormRef}
                                fields={authFields}
                                onChangeField={onChangeAuthFields}
                                renderBottomSubmitForm={() => <></>}
                                loadingView={findData?.loadingsRef?.current?.find}
                                loading={createUpdateMfaData?.loadingsRef?.current?.find}
                            />
                        </div>
                        <div className="col-12 md:col-4 lg:col-2">
                            <ButtonComponent
                                textButton="Save"
                                rounded={false}
                                onPressButton={handlerSubmitAuth}
                                icon="pi pi-save"
                                iconPos={ButtonIconPosition.left}
                                className="btn-icon"
                                container={{
                                    borderRadius: 5,
                                }}
                                loading={createUpdateMfaData?.loadingsRef?.current?.find}
                                disable={findData?.loadingsRef?.current?.find}
                            />
                        </div>
                    </div>
                </Fieldset>
            );
        }
        return null;
    }, [authFields, findData?.loadingsRef?.current?.find, createUpdateMfaData?.loadingsRef?.current?.find]);

    const onChangeMaintenanceFields = (data: IFormField[]) => {
        const currentFieldsMap = maintenanceFields.reduce((acc, field) => {
            acc[field.field] = field;
            return acc;
        }, {} as Record<string, IFormField>);

        const changedFieldsMap = data.reduce((acc, field) => {
            acc[field.field] = field;
            return acc;
        }, {} as Record<string, IFormField>);
        const effectiveFieldsMap = { ...currentFieldsMap, ...changedFieldsMap };

        const messageField = effectiveFieldsMap[FieldMaintenance.message];
        const changedMessageField = changedFieldsMap[FieldMaintenance.message];

        if (messageField && changedMessageField) {
            messageField.extraData = {
                ...messageField.extraData,
                originalMessage: messageField.value,
            };
        }

        const originalMessage = messageField?.extraData?.originalMessage || messageField?.value;
        const previewMessage = generatePreviewMessage(effectiveFieldsMap, originalMessage?.toString() || '');

        if (messageField) {
            messageField.value = previewMessage;
        }

        const updatedFields = maintenanceFields.map((currentField) => {
            const updatedField = effectiveFieldsMap[currentField.field];
            if (!updatedField) return currentField;

            if (updatedField.field === FieldMaintenance.message) {
                return {
                    ...updatedField,
                    value: previewMessage,
                    active: true,
                };
            }

            if (updatedField.field !== FieldMaintenance.isActive) {
                return {
                    ...updatedField,
                    active: true,
                };
            }

            return updatedField;
        });

        setMaintenanceFields(updatedFields);
    };

    const normalizeHour = (hourStr: string) => {
        return hourStr.replace(' ', ':00 ');
    };

    const replaceMaintenanceSchedule = (message: string, newDate: string, newStartTime: string, newEndTime: string) => {
        const datePatterns = [
            /\b\d{2}-\d{2}-\d{4}\b/, // MM-DD-YYYY o DD-MM-YYYY
            /\b\d{2}-\d{2}-\d{2}\b/, // DD-MM-YY
            /\b\d{4}-\d{2}-\d{2}\b/, // YYYY-MM-DD
            /\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s\d{1,2}(?:st|nd|rd|th),\s\d{4}\b/,
        ];

        for (const regex of datePatterns) {
            if (regex.test(message)) {
                message = message.replace(regex, newDate);
                break;
            }
        }

        const timeRegex = /\b(?:0?[1-9]|1[0-2])(?::[0-5][0-9])?\s?[AP]M\b/gi;
        const times = [...message.matchAll(timeRegex)];
        if (newStartTime && newEndTime) {
            const normalizedStartTime = normalizeHour(newStartTime);
            const normalizedEndTime = normalizeHour(newEndTime);

            if (times.length >= 2) {
                message = message.replace(times[0][0], normalizedStartTime);
                message = message.replace(times[1][0], normalizedEndTime);
            }
        }

        return message;
    };

    const generatePreviewMessage = (fields: Record<string, IFormField>, baseMessage?: string): string => {
        let message = '';
        if (baseMessage) {
            message = baseMessage;
        } else {
            const messageField = fields[FieldMaintenance.message];
            if (!messageField?.value) return '';
            message = messageField.value.toString();
        }

        const hasDate = message.includes('{date}');
        const hasHourStart = message.includes('{hour_start}');
        const hasHourEnd = message.includes('{hour_end}');

        const dateField = fields[FieldMaintenance.maintenanceDate];
        const startHourField = fields[FieldMaintenance.startHour];
        const endHourField = fields[FieldMaintenance.endHour];

        const hasDateValue = dateField?.value;
        const hasStartHourValue = startHourField?.value;
        const hasEndHourValue = endHourField?.value;

        if (!hasDateValue && !hasStartHourValue && !hasEndHourValue) {
            return message;
        }

        let formattedDate = '';
        if (hasDateValue) {
            const date = new Date(dateField.value);
            formattedDate = formatDate(date, 'MMMM Do, YYYY');
        } else {
            return message;
        }

        const startHourValue = startHourField?.value?.name;
        const endHourValue = endHourField?.value?.name;

        let previewMessage = message;
        previewMessage =
            maintenanceId || !hasDate
                ? replaceMaintenanceSchedule(message, formattedDate, startHourValue, endHourValue)
                : previewMessage.replace('{date}', formattedDate);

        if (maintenanceId || !hasHourStart) {
            previewMessage = replaceMaintenanceSchedule(message, formattedDate, startHourValue, endHourValue);
        } else if (startHourValue) {
            previewMessage = previewMessage.replace('{hour_start} {schedule_start}', normalizeHour(startHourValue));
        }

        if (maintenanceId || !hasHourEnd) {
            replaceMaintenanceSchedule(message, formattedDate, startHourValue, endHourValue);
        } else if (endHourValue) {
            previewMessage = previewMessage.replace('{hour_end} {schedule_end}', normalizeHour(endHourValue));
        }
        return previewMessage;
    };

    const validateMaintenance = (data: FormResult): boolean => {
        let valid = true;
        const isActive = data?.data?.[FieldMaintenance.isActive]?.length > 0;

        if (isActive) {
            const message = data?.data?.[FieldMaintenance.message];
            const maintenanceDate = data?.data?.[FieldMaintenance.maintenanceDate];
            const startHour = data?.data?.[FieldMaintenance.startHour];
            const endHour = data?.data?.[FieldMaintenance.endHour];

            if (!message || !maintenanceDate || !startHour || !endHour) {
                valid = false;
                return valid;
            }

            let startHourValue: number;

            if (typeof startHour === 'object' && startHour.code) {
                startHourValue = parseInt(startHour.code, 10);
            } else if (typeof startHour === 'string') {
                startHourValue = parseInt(startHour, 10);
            } else {
                valid = false;
                return valid;
            }

            const today = new Date();
            const selectedDate = new Date(maintenanceDate);
            const isToday =
                selectedDate.getDate() === today.getDate() &&
                selectedDate.getMonth() === today.getMonth() &&
                selectedDate.getFullYear() === today.getFullYear();

            if (isToday && startHourValue <= today.getHours()) {
                valid = false;
                showToast({
                    id: toastIdCreateUpdate,
                    title: 'Maintenance Configuration',
                    subtitle: 'The start time cannot be less than the current time',
                    resultCode: ResponseCodeDB.error,
                });
                return valid;
            }
        }
        return valid;
    };

    const formatHour = (hour: any): string => {
        if (typeof hour === 'object' && hour.code) {
            const hourValue = parseInt(hour.code, 10);
            return `${String(hourValue).padStart(2, '0')}:00:00`;
        } else if (typeof hour === 'string') {
            const hourValue = parseInt(hour, 10);
            return `${String(hourValue).padStart(2, '0')}:00:00`;
        }
        return '00:00:00';
    };

    function convertToUTC(formattedDate: string, hour: string) {
        const combinedDateTimeStr = `${formattedDate.slice(0, 4)}-${formattedDate.slice(4, 6)}-${formattedDate.slice(
            6,
            8
        )}T${formatHour(hour)}`;
        const localDate = new Date(combinedDateTimeStr);
        const utcDate = localDate.toISOString();
        return utcDate;
    }

    const formatMaintenanceData = (formData: FormResult) => {
        const message = formData.data[FieldMaintenance.message];
        const maintenanceDate = formData.data[FieldMaintenance.maintenanceDate];
        const startHour = formData.data[FieldMaintenance.startHour];
        const endHour = formData.data[FieldMaintenance.endHour];
        const isActive = formData.data[FieldMaintenance.isActive].length > 0 ? 1 : 0;
        const date = new Date(maintenanceDate);
        const formattedDate = formatDate(date, 'YYYYMMDD');
        let formattedEndDate = null;
        const startHourUTC = convertToUTC(formattedDate, startHour);
        let endHourUTC = null;
        if (Number(endHour?.code) < Number(startHour?.code)) {
            formattedEndDate = formatDate(date.setDate(date.getDate() + 1), 'YYYYMMDD');
        } else {
            formattedEndDate = formattedDate;
        }
        endHourUTC = convertToUTC(formattedEndDate, endHour);

        return {
            ...(maintenanceId ? { idMaintenance: maintenanceId } : {}),
            description: message,
            maintenanceDate: formattedDate,
            isActive: isActive,
            startDate: startHourUTC,
            endDate: endHourUTC,
            nameUser,
        };
    };

    const onCreateUpdateMaintenance = async (data: FormResult) => {
        hideToast(toastIdCreateUpdate);

        if (data?.valid) {
            if (validateMaintenance(data)) {
                setMaintenanceFields([...data.raw]);
                maintenanceLoadingData.setLoadings({
                    ...maintenanceLoadingData.loadingsRef.current,
                    find: true,
                });

                const maintenanceData = formatMaintenanceData(data);
                const result = await MaintenanceController.handleMaintenance(maintenanceData);
                consoleLog('onCreateUpdateMaintenance', result, maintenanceData);
                maintenanceLoadingData.setLoadings({
                    ...maintenanceLoadingData.loadingsRef.current,
                    find: false,
                });

                const success = result.status === ResponseCodeDB.success;

                if (success) {
                    onGetMaintenance();
                }

                showToast({
                    id: toastIdCreateUpdate,
                    title: 'Maintenance Configuration',
                    subtitle:
                        result.message ||
                        (success
                            ? 'Maintenance configuration updated successfully'
                            : 'Error updating maintenance configuration'),
                    resultCode: result.status,
                });
            }
        }
    };

    const handlerSubmitMaintenance_ = async () => {
        const data = maintenanceFormRef?.current?.onPressSubmit?.();
        hideToast(toastIdCreateUpdate);

        if (data?.valid) {
            if (validateMaintenance(data)) {
                setMaintenanceFields([...data.raw]);
                const tint = colors.warning as PaletteColors;
                alert.onChangeDisplay(true, {
                    message: (
                        <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlertRef?.current} />
                    ),
                    color: tint,
                    extraData: {
                        colorClassName: 'warning',
                        action: () => onCreateUpdateMaintenance(data),
                        enableConfirm: false,
                        enableCancel: false,
                        enableClose: true,
                    },
                });
            } else {
                showToast({
                    id: toastIdCreateUpdate,
                    title: 'Maintenance Configuration',
                    subtitle: 'You must complete all required fields to activate maintenance mode.',
                    resultCode: ResponseCodeDB.error,
                });
            }
        }
    };

    const handlerSubmitRefreshApp = async () => {
        hideToast(toastIdCreateUpdate);
        refreshApp.onChangeLoading(true);
        const result = await MaintenanceController.refreshWebApp();
        refreshApp.onChangeLoading(false);
        consoleLog('handlerSubmitRefreshApp', result);
        showToast({
            id: toastIdCreateUpdate,
            title: 'Refresh Web App',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const handlerSubmitClearAllRedisCache = async () => {
        hideToast(toastIdCreateUpdate);
        clearRedis.onChangeLoading(true);
        const result = await SecurityController.clearAllRedisCache();
        clearRedis.onChangeLoading(false);
        consoleLog('handlerSubmitClearAllRedisCache', result);
        showToast({
            id: toastIdCreateUpdate,
            title: 'Clear Redis Cache',
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const renderMaintenancForm = useMemo(() => {
        if (hasPermissionProfile(UserProfileType.SPAU)) {
            const isActiveField = maintenanceFields.find((field) => field.field === FieldMaintenance.isActive);
            const isMaintenanceActive = isActiveField?.value?.length > 0;

            const combinedMaintenanceFields = maintenanceFields
                .map((field) => {
                    if (
                        field.field === FieldMaintenance.maintenanceDate ||
                        field.field === FieldMaintenance.startHour ||
                        field.field === FieldMaintenance.endHour
                    ) {
                        return {
                            ...field,
                            active: true,
                            disabled: !isMaintenanceActive,
                            config: {
                                ...field.config,
                                sizes: {
                                    xs: 12,
                                    sm: 12,
                                    md: field.field === FieldMaintenance.maintenanceDate ? 4 : 3,
                                    lg: field.field === FieldMaintenance.maintenanceDate ? 4 : 3,
                                    xl: field.field === FieldMaintenance.maintenanceDate ? 4 : 3,
                                    xxl: field.field === FieldMaintenance.maintenanceDate ? 4 : 3,
                                    xxxl: field.field === FieldMaintenance.maintenanceDate ? 4 : 3,
                                },
                            },
                        };
                    } else if (field.field === FieldMaintenance.isActive) {
                        return { ...field, active: true };
                    } else if (field.field === FieldMaintenance.message) {
                        return { ...field, active: true, disabled: !isMaintenanceActive };
                    }
                    return field;
                })
                .filter((field) => field.active);

            return (
                <Fieldset legend="System Maintenance" className="w-full">
                    {/* Contenedor principal para el formulario único y el botón */}
                    <div className="grid align-items-end">
                        {' '}
                        {/* Usar align-items-end para alinear el botón con la base de los inputs */}
                        {/* Columna para el FormComponent único */}
                        <div className="col-12 md:col-10">
                            <FormComponent
                                ref={maintenanceFormRef}
                                fields={combinedMaintenanceFields}
                                onChangeField={onChangeMaintenanceFields}
                                renderBottomSubmitForm={() => <></>}
                                loadingView={findData?.loadingsRef?.current?.find}
                                loading={maintenanceLoadingData?.loadingsRef?.current?.find}
                                className="flex flex-wrap align-items-center gap-3"
                            />
                        </div>
                        <div className="col-12 md:col-2">
                            <ButtonComponent
                                textButton="Save"
                                rounded={false}
                                onPressButton={handlerSubmitMaintenance_}
                                icon="pi pi-save"
                                iconPos={ButtonIconPosition.left}
                                className="btn-icon"
                                container={{
                                    borderRadius: 5,
                                }}
                                loading={maintenanceLoadingData?.loadingsRef?.current?.find}
                                disable={maintenanceLoadingData?.loadingsRef?.current?.find}
                            />
                        </div>
                        <div className="col-12 md:col-10">
                            <ButtonComponent
                                textButton="Refresh App"
                                rounded={false}
                                onPressButton={handlerSubmitRefreshApp}
                                icon="pi pi-refresh"
                                iconPos={ButtonIconPosition.left}
                                className="btn-icon"
                                container={{
                                    borderRadius: 5,
                                }}
                                loading={refreshApp?.loadingsRef?.current?.find}
                            />
                            <ButtonComponent
                                textButton="Clear Redis Cache"
                                rounded={false}
                                onPressButton={handlerSubmitClearAllRedisCache}
                                icon="pi pi-eraser"
                                iconPos={ButtonIconPosition.left}
                                className="btn-icon"
                                container={{
                                    borderRadius: 5,
                                    marginLeft: 15,
                                }}
                                loading={clearRedis?.loadingsRef?.current?.find}
                            />
                        </div>
                    </div>
                </Fieldset>
            );
        }
        return null;
    }, [
        maintenanceFields,
        maintenanceLoadingData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find,
        refreshApp?.loadingsRef?.current?.find,
        clearRedis?.loadingsRef?.current?.find,
    ]);

    const onCreateUpdate = async (data: FormResult) => {
        const body: CreateUpdatePortalSettingRequest = {
            idWorkspace: data.data[Field.workspace],
            idTenant: data.data[Field.tenant],
        };
        createUpdateData.onChangeLoading(true);
        const result: GenericResponse = await SecurityController.createSettings(body);
        createUpdateData.setData(result);
        const success = result.status === ResponseCodeDB.success;
        if (success) {
            onGetSettings(false);
        }
        createUpdateData.onChangeLoading(false);
        showToast({
            id: toastIdCreateUpdate,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const handlerSubmitPowerBi = async () => {
        const data = formRef?.current?.onPressSubmit?.();
        hideToast(toastIdCreateUpdate);
        if (data?.valid) {
            setFields([...data.raw]);
            const tint = colors.warning as PaletteColors;
            alert.onChangeDisplay(true, {
                message: (
                    <AuthenticationFactorComponent onHandlerSubmit={onHandlerSubmit} action={displayAlertRef?.current} />
                ),
                color: tint,
                extraData: {
                    colorClassName: 'warning',
                    action: () => onCreateUpdate(data),
                    enableConfirm: false,
                    enableCancel: false,
                    enableClose: true,
                },
            });
            setDisplayAlert(true);
        }
    };

    const renderPowerBiForm = useMemo(() => {
        return (
            <Fieldset legend="Power BI" className="w-full">
                <div className="grid">
                    {hasPermissionProfile(UserProfileType.SPAU) && (
                        <div className="col-12 lg:col-6">
                            <FormComponent
                                ref={formRef}
                                fields={fields}
                                disabled={!canCreateUpdate}
                                onChangeField={onChangeField}
                                renderBottomSubmitForm={() => <></>}
                                loading={createUpdateData?.loadingsRef?.current?.find}
                                loadingView={findData?.loadingsRef?.current?.find}
                            />
                        </div>
                    )}
                    <div className="col-12 lg:col-6 flex">
                        {hasPermissionProfile(UserProfileType.SPAU) && (
                            <div className="flex align-items-end" style={{ padding: '0.5rem' }}>
                                <ButtonComponent
                                    textButton="Save"
                                    rounded={false}
                                    onPressButton={handlerSubmitPowerBi}
                                    icon="pi pi-save"
                                    iconPos={ButtonIconPosition.left}
                                    className="btn-icon"
                                    container={{
                                        borderRadius: 5,
                                    }}
                                    disable={findData?.loadingsRef?.current?.find}
                                    loading={createUpdateData?.loadingsRef?.current?.find}
                                />
                            </div>
                        )}
                        <div className="flex align-items-end" style={{ padding: '0.5rem 0px' }}>
                            {hasPermissionProfile([UserProfileType.SPAU, UserProfileType.OSDA]) && renderRefreshPowerBI}
                        </div>
                    </div>
                </div>
            </Fieldset>
        );
    }, [
        fields,
        createUpdateData?.loadingsRef?.current?.find,
        findData?.loadingsRef?.current?.find,
        powerBI?.loadingsRef?.current?.find,
        maintenanceFields,
    ]);

    return {
        sidebar,
        alert,
        alertAccount,
        fieldsRef,
        findData,
        createUpdateData,
        onChangeField,
        renderAdsForm,
        renderAddAds,
        renderMarketingForm,
        renderAuthForm,
        renderMaintenancForm,
        renderPowerBiForm,
        renderRefreshPowerBI,
        renderDeleteAccountSection,
        canCreateUpdate,
        renderSecuritySection,
    };
};
