import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { consoleLog } from 'services/console-log.helper';
import { useNavigation } from 'services/navigation.helper';
import { SecurityController } from 'services/security.controller';
import {
    onCancelCreateUser,
    onCancelGetAllClientsByUser,
    onCancelGetAllProfilesByUser,
    onCancelGetAllReportsByUser,
    onCancelGetAllUsersPage,
    onCancelGetUserById,
    onCancelInactiveUser,
    onCancelUpdateUser,
} from 'services/security.use-cases';
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    ClientRelatedReportData,
    ClientRelatedReportResponse,
    CreateUpdateUserRequest,
    DataTableActions,
    DataTableUsersAction,
    FieldValidationType,
    FileType,
    ForcePasswordChangeRequest,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IconFamily,
    IFormField,
    ImageType,
    InactiveUserRequest,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ProfileData,
    ProfileResponse,
    ReportClientData,
    ReportClientRequest,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton,
    UserBlockedChangeRequest,
    UserDetailData,
    UserDetailResponse,
    UserProfileType,
    UserRequest,
    UserResponse,
    UserResponseData,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { ImageComponent } from 'ui_components/image.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { colors } from 'ui_components/resources.util';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { StatusComponent } from 'ui_components/status.component';
import { TextEllipsisComponent } from 'ui_components/text-ellipsis.component';
import { ToastContext } from 'ui_components/toast.provider';
import { truncateText } from 'ui_components/truncate-text.helper';
import { UserContext } from 'ui_components/user.provider';
import { UserFilter, useUsersFiltersHook } from '.';

enum Field {
    avatar = 'avatar',
    email = 'email',
    firstName = 'firstName',
    lastName = 'lastName',
    zipCity = 'zipCity',
    city = 'cityName',
    countryCode = 'countryCode',
    phone = 'phone',
    client = 'idExternalEnterprise',
    clients = 'idExternalEnterprises',
    report = 'idItemReport',
    profile = 'idProfile',
    status = 'status',
    abbreviation = 'abbreviation',
}

const toastId = ToastActionId.users;

export const useUsersHook = () => {
    const { goBack } = useNavigation();

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { hideToast, showToast } = useContext(ToastContext);

    const { hasAccessPermission, hasPermissionProfile } = useActivePermission();

    const { userData, onCloseSession } = useContext(UserContext);

    const findData = useLoadingData<UserResponse, UserResponseData>({ dataKey: 'data' });
    const clients = useLoadingData<ClientRelatedReportResponse, ClientRelatedReportData>({ dataKey: 'data' });
    const profiles = useLoadingData<ProfileResponse, ProfileData>({ dataKey: 'data' });
    const reports = useLoadingData<ReportClientRequest, ReportClientData>({ dataKey: 'data' });
    const user = useLoadingData<UserDetailResponse, UserDetailData>({ dataKey: 'data' });
    const forcePasswordChangeData = useLoadingData();
    const userBlockedChangeData = useLoadingData();
    const createUpdateData = useLoadingData();

    const {
        title,
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        avatarLabel,
        avatarPlaceholder,
        avatarHint,
        emailLabel,
        emailPlaceholder,
        emailHint,
        firstNameLabel,
        firstNamePlaceholder,
        firstNameHint,
        lastNameLabel,
        lastNamePlaceholder,
        lastNameHint,
        zipCodeLabel,
        zipCodePlaceholder,
        zipCodeHint,
        cityNameLabel,
        cityNamePlaceholder,
        cityNameHint,
        phoneLabel,
        phonePlaceholder,
        phoneHint,
        clientLabel,
        clientPlaceholder,
        clientHint,
        reportLabel,
        reportPlaceholder,
        reportHint,
        profileLabel,
        profilePlaceholder,
        profileHint,
        statusUserPlaceholder,
        statusUserHint,
        textGoBack,
        textNew,
    } = getLabelLanguage('administration.users');

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null);
    const sidebarActionRef = useRef<DataTableActions>(null);
    sidebarActionRef.current = sidebarAction;

    const [itemSelected, setItemSelected] = useState<UserResponseData>(null);
    const itemSelectedRef = useRef<UserResponseData>(null);
    itemSelectedRef.current = itemSelected;
    const formRef = useRef<FormComponentPropsRef>(null);

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.avatar,
            label: avatarLabel,
            placeholder: avatarPlaceholder,
            type: TypeFormField.file,
            value: [],
            hint: avatarHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                file: {
                    maxSize: 128000,
                    maxWidth: 512,
                    maxHeight: 512,
                },
            },
        },
        {
            field: Field.email,
            label: emailLabel,
            placeholder: emailPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: emailHint,
            validationType: FieldValidationType.emailFormat,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 11,
                },
            },
        },
        {
            field: Field.firstName,
            label: firstNameLabel,
            placeholder: firstNamePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: firstNameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            size: 6,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2,
                },
            },
        },
        {
            field: Field.lastName,
            label: lastNameLabel,
            placeholder: lastNamePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: lastNameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            size: 6,
            config: {
                input: {
                    maxLength: 64,
                    minLength: 2,
                },
            },
        },
        {
            field: Field.city,
            label: cityNameLabel,
            placeholder: cityNamePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: cityNameHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            size: 6,
            config: {
                input: {
                    maxLength: 32,
                    minLength: 2,
                },
            },
        },
        {
            field: Field.zipCity,
            label: zipCodeLabel,
            placeholder: zipCodePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: zipCodeHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            size: 6,
            config: {
                input: {
                    maxLength: 8,
                    minLength: 4,
                },
            },
        },
        {
            field: Field.phone,
            label: phoneLabel,
            placeholder: phonePlaceholder,
            type: TypeFormField.inputPhone,
            value: '',
            hint: phoneHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
        },
        {
            field: Field.profile,
            label: profileLabel,
            placeholder: profilePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: profileHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                    dataKey: 'code',
                },
            },
        },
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
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
            },
        },
        {
            field: Field.clients,
            label: clientLabel,
            placeholder: clientPlaceholder,
            type: TypeFormField.multiselect,
            value: [],
            hint: clientHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: false,
            config: {
                multiselect: {
                    enableFilter: true,
                },
            },
        },
        {
            field: Field.report,
            label: reportLabel,
            placeholder: reportPlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: reportHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            disabled: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
            },
        },
        {
            field: Field.status,
            type: TypeFormField.checkBox,
            value: [],
            hint: statusUserHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle,
                },
            },
            extraData: {
                data: [{ name: statusUserPlaceholder, code: Field.status }],
            },
        },
    ]);
    const fieldsRef = useRef<IFormField[]>([]);
    fieldsRef.current = fields;

    useEffect(() => {
        onGetInitData();
        return () => {
            onCancelGetAllUsersPage?.();
            onCancelGetAllProfilesByUser?.();
            onCancelGetAllClientsByUser?.();
            onCancelInactiveUser?.();
            onCancelRequestSidebar();
        };
    }, []);

    const { filtersRef, formFilterRef, renderFilters } = useUsersFiltersHook();

    useEffect(() => {
        onGetAllUsersPage();
        return () => {
            onCancelGetAllUsersPage?.();
        };
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, UserFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, UserFilter.status)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, UserFilter.search)].value,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order,
    ]);

    const onCancelRequestSidebar = () => {
        onCancelGetUserById?.();
        onCancelGetAllReportsByUser();
        onCancelCreateUser?.();
        onCancelUpdateUser?.();
    };

    useEffect(() => {
        onChangeFieldUpdate();
        onFillClientAdminExtField();
    }, [sidebarActionRef?.current]);

    useEffect(() => {
        onFillDataDropdown();
    }, [profiles?.dataRef?.current, clients?.dataRef?.current, reports?.dataRef?.current]);

    useEffect(() => {
        const profile = fieldsRef?.current?.[getIndexField(fieldsRef?.current, Field.profile)]?.value;
        const auxFields = [...fieldsRef.current];
        const indexClient = getIndexField(auxFields, Field.client);
        const indexClients = getIndexField(auxFields, Field.clients);
        const indexReport = getIndexField(auxFields, Field.report);
        if (
            profile?.abbreviation?.includes(UserProfileType.OSDBI) ||
            profile?.abbreviation?.includes(UserProfileType.OSDMK)
        ) {
            auxFields[indexClient].active = false;
            auxFields[indexClient].required = false;
            auxFields[indexClients].active = true;
            auxFields[indexClients].required = true;
            auxFields[indexReport].active = false;
            auxFields[indexReport].required = false;
            onFillFieldClients();
        } else {
            auxFields[indexClient].active = true;
            auxFields[indexClient].required = true;
            auxFields[indexClients].active = false;
            auxFields[indexClients].required = false;
            auxFields[indexReport].active = true;
            auxFields[indexReport].required = false;
        }
        setFields(auxFields);
    }, [fieldsRef?.current?.[getIndexField(fieldsRef?.current, Field.profile)]?.value]);

    useEffect(() => {
        onGetAllReportsByUser();
    }, [fieldsRef?.current?.[getIndexField(fieldsRef?.current, Field.client)]?.value?.code]);

    useEffect(() => {
        const currentClient = fieldsRef?.current?.[getIndexField(fieldsRef?.current, Field.client)]?.value;

        const auxField = [...fields];
        const reportIndex = getIndexField(fieldsRef?.current, Field.report);

        if (currentClient && sidebarAction !== DataTableActions.view) {
            auxField[reportIndex].disabled = false;
        } else {
            auxField[reportIndex].disabled = true;
        }
    }, [fieldsRef?.current]);

    useEffect(() => {
        onGetUserById();
    }, [itemSelectedRef?.current, sidebarActionRef?.current]);

    useEffect(() => {
        onFillFields();
    }, [user?.dataRef?.current]);

    useEffect(() => {
        onFillFieldReport();
    }, [reports?.dataRef?.current]);

    const onGetUserById = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        if (
            (sidebarActionRef?.current === DataTableActions.update || sidebarActionRef?.current === DataTableActions.view) &&
            itemSelectedRef?.current
        ) {
            user.onChangeLoading(true, typeLoading, enableLoading);
            const result = await SecurityController.getUserById({
                idUser: itemSelectedRef?.current?.idUser,
                idProfile: itemSelectedRef?.current?.idProfile,
            });

            consoleLog('onGetUserById', result, itemSelectedRef?.current);
            user.setData(result);
            user.onChangeLoading(false, typeLoading, enableLoading);
        }
    };

    const onFillFieldReport = () => {
        if (user?.dataRef?.current?.data) {
            const auxUser = { ...user.dataRef.current.data };
            const auxFields = [...fieldsRef.current];
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true;
                    if (field.type === TypeFormField.dropdown && field.field === Field.report) {
                        let exist = false;
                        let item = null;
                        item = field?.extraData?.data?.find?.((i) => i?.code === auxUser?.idItemReport);
                        exist = !!item;
                        field.value = exist ? { code: item.code, name: item.name } : null;
                        field.valid = exist;
                    }
                }
            });
        }
    };

    const onFillFieldClients = () => {
        if (user?.dataRef?.current?.data) {
            const auxUser = { ...user.dataRef.current.data };
            const auxFields = [...fieldsRef.current];
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true;
                    if (
                        field.type === TypeFormField.multiselect &&
                        field.field === Field.clients &&
                        auxUser.clients?.length > 0
                    ) {
                        field.value = auxUser.clients.map((item) => ({
                            code: item.idExternalEnterprise,
                            name: item.clientName,
                        }));
                        field.valid = true;
                    }
                }
            });
        }
    };

    const onFillFields = () => {
        const auxFields = [...fieldsRef.current];
        const [indexAvatar, indexProfile] = getIndexField(auxFields, [Field.avatar, Field.profile]);
        if (user?.dataRef?.current?.data) {
            auxFields[indexProfile].disabled = user.dataRef.current.data?.idUser === userData?.userInfo?.idUser;
            const auxUser = { ...user.dataRef.current.data };
            auxFields.forEach((field) => {
                if (field.active) {
                    field.dirty = true;
                    switch (field.type) {
                        case TypeFormField.input:
                            field.value = auxUser[field.field];
                            field.valid = field.value?.trim?.()?.length > 0;
                            break;
                        case TypeFormField.checkBox:
                            field.value = auxUser[field.field] ? field.extraData.data : [];
                            field.valid = field.value?.length > 0;
                            break;
                        case TypeFormField.dropdown:
                            let exist = false;
                            let item = null;
                            switch (field.field) {
                                case Field.profile:
                                    item = field?.extraData?.data?.find?.((i) => i?.code === auxUser?.idProfile);
                                    exist = !!item;
                                    field.value = exist ? item : null;
                                    field.valid = exist;
                                    break;
                                case Field.client:
                                    item = field?.extraData?.data?.find?.((i) => i?.code === auxUser?.idClient);
                                    exist = !!item;
                                    field.value = exist ? { code: auxUser.idClient, name: auxUser.client } : null;
                                    field.valid = exist;
                                    if (hasPermissionProfile(UserProfileType.ADEX)) {
                                        field.disabled = true;
                                    }
                                    break;
                                case Field.report:
                                    item = field?.extraData?.data?.find?.((i) => i?.code === auxUser?.idItemReport);
                                    exist = !!item;
                                    field.value = exist ? { code: item.code, name: item.name } : null;
                                    field.valid = exist;
                                    break;
                                default:
                                    break;
                            }
                            break;
                        default:
                            field.value = auxUser[field.field];
                            break;
                    }
                }
            });
            auxFields[indexAvatar].value = auxUser?.[Field.avatar]
                ? [
                      {
                          ...auxUser?.[Field.avatar],
                          mimeType: `image/${auxUser[Field.avatar].ext}`,
                          type: FileType.image,
                      },
                  ]
                : [];
        }
        setFields(auxFields);
    };

    const onFillClientAdminExtField = () => {
        if (
            hasPermissionProfile(UserProfileType.ADEX) &&
            sidebarActionRef?.current &&
            sidebarActionRef?.current === DataTableActions.create
        ) {
            const auxFields = [...fields];
            const clientIndex = getIndexField(auxFields, Field.client);
            const item = auxFields[clientIndex]?.extraData?.data?.find?.(
                (i) => i?.code === userData?.userInfo?.idExternalEnterprise
            );
            auxFields[clientIndex].value = item ? { code: item.code, name: item.name } : null;
            auxFields[clientIndex].valid = !!item;
            auxFields[clientIndex].disabled = true;
        }
    };

    const onDeleteUser = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const body: InactiveUserRequest = {
            idUser: itemSelectedRef?.current?.idUser,
        };
        const result = await SecurityController.inactiveUser(body);
        consoleLog('onDeleteUser', result, body);
        if (result?.status === ResponseCodeDB.success) await onGetAllUsersPage(false);
        findData.onChangeLoading(false, typeLoading, enableLoading);
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status,
        });
    };

    const onResetForm = () => {
        onCancelRequestSidebar();
        const auxFields = formRef?.current?.onResetForm?.();
        setFields(auxFields);
        setSidebarAction(null);
        setItemSelected(null);
        user.setData(null);
    };

    const sidebar = useSidebarContentHook({
        onClose: onResetForm,
    });

    const onCloseAlert = (action: AlertAction, data) => {
        if (action === AlertAction.confirm) {
            data?.extraData?.action?.();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onCloseAlert,
    });

    const limitedProfileAlert = useAlertConfirmHook({});

    const onShowLimitedProfileAlert = async () => {
        limitedProfileAlert.onChangeDisplay(true, {
            title: "Don't miss out on all our advanced tools!",
            message:
                'To continue enjoying all our integrations, modules, and personalized experiences, we invite you to purchase a Premium account.',
            color: colors.warning as PaletteColors,
            //icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={colors.warning as PaletteColors} size={25} />,
            textCancel: 'Continue',
            extraData: {
                colorClassName: 'warning',
                enableContinue: true,
                enableConfirm: false,
                enableClose: true,
            },
        });
    };

    const onGetInitData = async () => {
        onGetAllProfilesByUser();
        onGetAllClientsByUser();
    };

    const onGetAllClientsByUser = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        clients.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.getAllClientsByUser();
        consoleLog('onGetAllClientsByUser', result);
        clients.setData(result);
        clients.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onGetAllProfilesByUser = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        profiles.onChangeLoading(true, typeLoading, enableLoading);
        const result = await SecurityController.getAllProfilesByUser();
        consoleLog('onGetAllProfilesByUser', result);
        profiles.setData(result);
        profiles.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onGetAllUsersPage = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: UserRequest = {
            [UserFilter.search]: data?.data?.[UserFilter.search] ?? null,
            [UserFilter.client]: data?.data?.[UserFilter.client]?.code ?? null,
            [UserFilter.status]: data?.data?.[UserFilter.status]?.code,
            [UserFilter.numberPage]: 1,
            [UserFilter.field]: findData?.sortRef?.current?.field,
            [UserFilter.order]: findData?.sortRef?.current?.order,
        };
        const result = await SecurityController.getAllUsersPage(body);
        consoleLog('onGetAllUsersPage', result, body);
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true);
        findData.setData(result);
        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onPaginateGetAllUsersPage = async (enableLoading = true, typeLoading = TypeLoading.page) => {
        if (!findData?.canPaginate) return null;
        findData.onChangeLoading(true, typeLoading, enableLoading);
        const data = formFilterRef?.current?.onPressSubmit?.();
        const body: UserRequest = {
            [UserFilter.search]: data?.data?.[UserFilter.search] ?? null,
            [UserFilter.client]: data?.data?.[UserFilter.client]?.code ?? null,
            [UserFilter.status]: data?.data?.[UserFilter.status]?.code,
            [UserFilter.numberPage]: findData.pageRef.current + 1,
            [UserFilter.field]: findData?.sortRef?.current?.field,
            [UserFilter.order]: findData?.sortRef?.current?.order,
        };
        const result = await SecurityController.getAllUsersPage(body);
        consoleLog('onPaginateGetAllUsersPage', result, body);
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'idUser');
        }
        findData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onForcePasswordChange = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        hideToast(toastId);
        forcePasswordChangeData.onChangeLoading(true, typeLoading, enableLoading);

        const body: ForcePasswordChangeRequest = {
            idUser: itemSelectedRef?.current?.idUser,
        };

        const result = await SecurityController.forcePasswordChange(body);
        consoleLog('onForcePasswordChange', result, body);
        forcePasswordChangeData.setData(result);
        forcePasswordChangeData.onChangeLoading(false, typeLoading, enableLoading);
        showToast({
            id: toastId,
            title: 'Force Change Password',
            subtitle: result?.message,
            resultCode: result?.status,
        });
        if (result?.status === ResponseCodeDB.success) {
            const auxUser = { ...itemSelectedRef.current };
            if (userData?.userInfo?.idUser === auxUser?.idUser) {
                onCloseSession();
            }
        }
    };

    const onUserBlockedChange = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        hideToast(toastId);
        userBlockedChangeData.onChangeLoading(true, typeLoading, enableLoading);

        const body: UserBlockedChangeRequest = {
            idUser: itemSelectedRef?.current?.idUser,
            value: !itemSelectedRef?.current?.locked,
        };

        const result = await SecurityController.userBlockedChange(body);
        consoleLog('onUserBlockedChange', result, body);
        userBlockedChangeData.setData(result);
        showToast({
            id: toastId,
            title: `${body?.value ? 'Blocked' : 'Unblocked'} User`,
            subtitle: result?.message,
            resultCode: result?.status,
        });
        if (result?.status === ResponseCodeDB.success) {
            const auxUser = { ...itemSelectedRef.current };
            if (userData?.userInfo?.idUser === auxUser?.idUser && body.value) {
                onCloseSession();
            } else {
                await onGetAllUsersPage(false);
            }
        }
        userBlockedChangeData.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onFillDataDropdown = () => {
        let clientItems = [];
        let profileItems = [];
        let reportItems = [];
        if (clients.existDataList()) {
            clientItems = clients.getDataList().map((item) => ({
                code: item.idExternalEnterprise,
                name: item.name,
            }));
        }
        if (profiles.existDataList()) {
            profileItems = profiles.getDataList().map((item) => ({
                abbreviation: item.abbreviation,
                code: item.profileId,
                name: item.name,
            }));
        }
        if (reports.existDataList()) {
            reportItems = reports.getDataList().map((item) => ({
                code: item.idItemReport,
                name: item.name,
            }));
        }
        const auxFields = [...fieldsRef.current];
        const indexClient = getIndexField(auxFields, Field.client);
        const indexClients = getIndexField(auxFields, Field.clients);
        const indexProfile = getIndexField(auxFields, Field.profile);
        const indexReport = getIndexField(auxFields, Field.report);
        auxFields[indexClient].extraData = { data: clientItems };
        auxFields[indexClients].extraData = { data: clientItems };
        auxFields[indexProfile].extraData = { data: profileItems };
        auxFields[indexReport].extraData = { data: reportItems };
        setFields(auxFields);
    };

    const onChangeFieldUpdate = () => {
        const active = sidebarActionRef?.current === DataTableActions.update;
        const disabled =
            sidebarActionRef?.current === DataTableActions.update || sidebarActionRef?.current === DataTableActions.view;
        const auxFields = [...fieldsRef.current];
        const indexEmail = getIndexField(auxFields, Field.email);
        const indexStatusUser = getIndexField(auxFields, Field.status);
        auxFields[indexEmail].disabled = disabled;
        auxFields[indexStatusUser].active = active;
        const indexAvatar = getIndexField(auxFields, Field.avatar);
        auxFields[indexAvatar].disabled =
            sidebarActionRef?.current === DataTableActions.view ||
            !hasAccessPermission(PermissionType.resource, NavigationPage.adminUsers, AccessType.upload);
        setFields(auxFields);
    };

    const onGetAllReportsByUser = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        reports.onChangeLoading(true, typeLoading, enableLoading);
        const idExternalEnterprise = fieldsRef?.current?.[getIndexField(fieldsRef?.current, Field.client)]?.value?.code;
        const result = await SecurityController.getAllReportsByUser({
            idExternalEnterprise,
        });
        consoleLog('onGetAllReportsByUser', result, { idExternalEnterprise });
        reports.setData(result);
        reports.onChangeLoading(false, typeLoading, enableLoading);
    };

    const setDisabledValueFields = (value: boolean) => {
        const newFields: IFormField[] = fields.map((item: IFormField) => {
            return {
                ...item,
                disabled: value,
            };
        });
        setFields(newFields);
    };

    const onPressAction = (action: DataTableActions, data: UserResponseData) => {
        setSidebarAction(action);
        const hasLimitedPermission = hasAccessPermission(
            PermissionType.resource,
            NavigationPage.adminClients,
            AccessType.limited
        );
        if (data) setItemSelected(data);
        const tint = colors.warning as PaletteColors;
        switch (action as DataTableActions | DataTableUsersAction) {
            case DataTableActions.create:
                if (hasLimitedPermission) {
                    onShowLimitedProfileAlert();
                } else {
                    setDisabledValueFields(false);
                    sidebar.onChangeDisplay(true, {
                        title: titleCreate,
                    });
                }
                break;
            case DataTableActions.update:
                if (hasLimitedPermission) {
                    onShowLimitedProfileAlert();
                } else {
                    setDisabledValueFields(false);
                    sidebar.onChangeDisplay(true, {
                        title: titleUpdate,
                    });
                }
                break;
            case DataTableActions.view:
                setDisabledValueFields(true);
                sidebar.onChangeDisplay(true, {
                    title: '',
                });
                break;
            case DataTableActions.delete:
                alert.onChangeDisplay(true, {
                    title: '',
                    message: 'This action cannot be reversed',
                    color: tint,
                    icon: (
                        <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />
                    ),
                    extraData: {
                        colorClassName: 'warning',
                        action: onDeleteUser,
                    },
                });
                break;
            case DataTableUsersAction.forcePasswordChange:
                alert.onChangeDisplay(true, {
                    title: 'Force Change Password',
                    message: 'This action cannot be reversed',
                    color: tint,
                    icon: (
                        <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />
                    ),
                    extraData: {
                        colorClassName: 'warning',
                        action: onForcePasswordChange,
                    },
                });
                break;
            case DataTableUsersAction.unBlockUser:
                alert.onChangeDisplay(true, {
                    title: 'Unblock User',
                    message: 'This action cannot be reversed',
                    color: tint,
                    icon: (
                        <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />
                    ),
                    extraData: {
                        colorClassName: 'warning',
                        action: onUserBlockedChange,
                    },
                });
                break;
            case DataTableUsersAction.blockUser:
                alert.onChangeDisplay(true, {
                    title: 'Block User',
                    message: 'This action cannot be reversed',
                    color: tint,
                    icon: (
                        <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />
                    ),
                    extraData: {
                        colorClassName: 'warning',
                        action: onUserBlockedChange,
                    },
                });
                break;
            default:
                break;
        }
    };

    const getExternalEnterprises = (data: FormResult): string[] => {
        const profile = data.data[Field.profile];
        let externalEnterprises = [];
        if (
            profile?.abbreviation?.includes(UserProfileType.OSDBI) ||
            profile?.abbreviation?.includes(UserProfileType.OSDMK)
        ) {
            externalEnterprises = data.data[Field.clients].map((item) => item.code);
        } else {
            externalEnterprises = [data.data?.idExternalEnterprise?.code];
        }
        return externalEnterprises;
    };

    const getReportCode = (data: FormResult) => {
        const profile = data.data[Field.profile];
        let reportCode = null;
        if (
            profile?.abbreviation?.includes(UserProfileType.OSDBI) ||
            profile?.abbreviation?.includes(UserProfileType.OSDMK)
        ) {
            reportCode = '00000000-0000-0000-0000-000000000000';
        } else {
            reportCode = data.data[Field.report]?.code;
        }
        return reportCode;
    };

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId);
        if (data?.valid) {
            setFields([...data.raw]);
            let auxData = { ...data.data };
            auxData[Field.status] = auxData?.[Field.status]?.length > 0;
            auxData.idExternalEnterprise = getExternalEnterprises(data);
            auxData[Field.abbreviation] = auxData?.[Field.profile]?.abbreviation;
            auxData[Field.profile] = auxData?.[Field.profile]?.code;
            auxData[Field.report] = getReportCode(data);
            auxData[Field.avatar] = auxData?.[Field.avatar]?.[0];
            delete auxData[Field.clients];
            const body = { ...auxData } as CreateUpdateUserRequest;
            body.idUser = user?.dataRef?.current?.data?.idUser;
            createUpdateData.onChangeLoading(true);
            let result: GenericResponse = undefined;
            switch (sidebarActionRef?.current) {
                case DataTableActions.create:
                    result = await SecurityController.createUser(body);
                    break;
                case DataTableActions.update:
                    result = await SecurityController.updateUser(body);
                    break;
                default:
                    break;
            }
            consoleLog('handlerSubmit', result, body, auxData);
            createUpdateData.setData(result);
            const success = result.status === ResponseCodeDB.success;
            if (success) {
                sidebar.onChangeDisplay(false);
                if (sidebarActionRef?.current === DataTableActions.update) {
                    const auxUser = { ...user?.dataRef?.current?.data };
                    if (userData?.userInfo?.idUser === auxUser?.idUser && auxUser?.status !== auxData[Field.status]) {
                        onCloseSession();
                    }
                }
                onGetAllUsersPage();
            }
            createUpdateData.onChangeLoading(false);
            showToast({
                id: toastId,
                title: sidebarActionRef?.current === DataTableActions.update ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status,
            });
        }
    };

    const onChangeField = (data: IFormField[]) => {
        let isChangeClient = false;
        const newFields = data.map((field) => {
            const fieldFind = fields.find((item) => item.field === Field.client);
            if (field.field === Field.client && fieldFind.value !== field.value) {
                isChangeClient = true;
            }
            if (field.field === Field.report && isChangeClient) {
                field.value = null;
            }
            return { ...field };
        });
        setFields([...newFields]);
    };

    const renderForm = useMemo(() => {
        let textSubmit = submitButtonCreate;
        if (sidebarActionRef?.current === DataTableActions.update) textSubmit = submitButtonUpdate;
        return (
            <FormComponent
                ref={formRef}
                fields={fieldsRef.current}
                handlerSubmitText={textSubmit}
                containerStyle={{
                    padding: '10%',
                }}
                handlerSubmit={(data) => handlerSubmit(data)}
                renderBottomSubmitForm={sidebarActionRef?.current === DataTableActions.view ? () => <></> : null}
                onChangeField={onChangeField}
                loading={createUpdateData?.loadingsRef?.current?.find}
                loadingView={user?.loadingsRef?.current?.find}
            />
        );
    }, [
        fieldsRef?.current,
        sidebarActionRef?.current,
        createUpdateData?.loadingsRef?.current?.find,
        user?.loadingsRef?.current?.find,
        user?.dataRef?.current?.data,
    ]);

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
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminUsers, AccessType.create);
        if (hasPermission) {
            return (
                <div>
                    <ButtonComponent
                        textButton={textNew}
                        rounded={false}
                        onPressButton={() => {
                            onPressAction(DataTableActions.create, null);
                        }}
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

    const renderBodyValue = (data: UserResponseData, field: any) => {
        switch (field) {
            case Field.avatar:
                return <ImageComponent type={ImageType.avatar} source={`${data?.[field]}`} />;
            case Field.status:
                return <StatusComponent value={data?.[field]} />;
            default:
                return <TextEllipsisComponent rawText={data?.[field]} text={truncateText(data?.[field])} numberLines={1} />;
        }
    };

    const validateRenderAction = (value: UserResponseData) => {
        const sameUser = userData?.userInfo?.idUser === value?.idUser;
        let actions = {
            [DataTableActions.update]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.adminUsers,
                AccessType.edit
            ),
            [DataTableActions.delete]:
                hasAccessPermission(PermissionType.resource, NavigationPage.adminUsers, AccessType.delete) && !sameUser,
            [DataTableActions.view]: hasAccessPermission(
                PermissionType.resource,
                NavigationPage.adminUsers,
                AccessType.consult
            ),
            [DataTableUsersAction.forcePasswordChange]: true,
            [DataTableUsersAction.blockUser]: !value?.locked && !sameUser,
            [DataTableUsersAction.unBlockUser]: value?.locked,
        };
        if (value?.status?.trim?.()?.toLowerCase?.() !== 'active') actions[DataTableActions.delete] = false;
        if (value?.status?.trim?.()?.toLowerCase?.() === 'deleted') {
            actions[DataTableActions.update] = false;
            actions[DataTableUsersAction.forcePasswordChange] = false;
            actions[DataTableUsersAction.blockUser] = false;
            actions[DataTableUsersAction.unBlockUser] = false;
        }
        return actions;
    };

    return {
        title,
        alert,
        limitedProfileAlert,
        sidebar,
        findData,
        forcePasswordChangeData,
        userBlockedChangeData,
        renderForm,
        renderEndContent,
        renderFilters,
        hasPermissionProfile,
        onPressAction,
        onPaginateGetAllUsersPage,
        renderBodyValue,
        validateRenderAction,
        onCancelGetAllUsersPage,
        onGetAllUsersPage,
    };
};
