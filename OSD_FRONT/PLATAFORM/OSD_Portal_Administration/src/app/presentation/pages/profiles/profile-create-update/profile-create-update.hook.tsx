import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { consoleLog } from "services/console-log.helper";
import { useNavigation } from "services/navigation.helper";
import { SecurityController } from "services/security.controller";
import {
    onCancelCreateProfile,
    onCancelGetAllActiveClients,
    onCancelGetAllProfileResources,
    onCancelGetAllProfilesByUser,
    onCancelGetProfileById,
    onCancelGetProfileTypes,
    onCancelUpdateProfile
} from "services/security.use-cases";
import {
    AlertAction,
    ButtonIconPosition,
    ClientData,
    ClientResponse,
    CreateUpdateProfileRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    GenericResponse,
    IconFamily,
    IFormField,
    PaletteColors,
    ProfileData,
    ProfileDetailData,
    ProfileRequest,
    ProfileResourceData,
    ProfileResourceResponse,
    ProfileResourcesRequest,
    ProfileResponse,
    ProfileTypeData,
    ProfileTypeResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    TypeRadioButton,
    UserProfileType
} from "shared-types";
import { useActivePermission } from "ui_components/active-permission.hook";
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook";
import { ButtonComponent } from "ui_components/button.component";
import { DictionaryContext } from "ui_components/dictionary.provider";
import { getIndexField } from "ui_components/get-index-field.helper";
import { IconComponent } from "ui_components/icon.component";
import { useLoadingData } from "ui_components/loading-data.hook";
import { colors } from "ui_components/resources.util";
import { ToastContext } from "ui_components/toast.provider";
import { ProfileField } from '..';

const toastId = ToastActionId.createUpdateReports

export const useProfileCreateUpdateHook = () => {

    const {
        state = {},
        pathname
    } = useLocation()

    const {
        profileId
    } = { ...state as ProfileData }

    const {
        hasPermissionProfile
    } = useActivePermission()

    const {
        goBack
    } = useNavigation()

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        hideToast,
        showToast
    } = useContext(ToastContext)

    const {
        titleCreate,
        titleUpdate,
        submitButtonCreate,
        submitButtonUpdate,
        nameLabel,
        namePlaceholder,
        nameHint,
        typeLabel,
        typePlaceholder,
        typeHint,
        referenceLabel,
        referencePlaceholder,
        referenceHint,
        clientLabel,
        clientPlaceholder,
        clientHint,
        statusPlaceholder,
        statusHint
    } = getLabelLanguage('administration.profiles.form')

    const {
        textGoBack
    } = getLabelLanguage('others')

    const createUpdateData = useLoadingData<GenericResponse>()
    const profile = useLoadingData<ProfileDetailData>({ dataKey: 'data' })
    const resources = useLoadingData<ProfileResourceResponse, ProfileResourceData>({ dataKey: 'data' })
    const clientsData = useLoadingData<ClientResponse, ClientData>({ dataKey: 'data' });
    const profilesUserData = useLoadingData<ProfileResponse, ProfileData>({ dataKey: 'data' })
    const formRef = useRef<FormComponentPropsRef>(null)
    const profileTypeData = useLoadingData<ProfileTypeResponse, ProfileTypeData>({ dataKey: 'data' })

    const isUpdate = useMemo(() => !!profileId, [])
    const disabled = useMemo(() => {
        return pathname?.substring?.(pathname?.lastIndexOf?.('/') + 1) === DataTableActions.view
    }, [
        pathname
    ])
    const isCreateByProfile = useMemo(() => {
        return hasPermissionProfile([UserProfileType.ADEX, UserProfileType.OSDMK])
    }, [
        isUpdate
    ])

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: ProfileField.name,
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
                    xs: 4,
                    sm: 4,
                    md: 2,
                    lg: 2,
                    xl: 2,
                    xxl: 2,
                    xxxl: 2
                },
            }
        },
        {
            field: ProfileField.type,
            label: typeLabel,
            type: TypeFormField.dropdown,
            placeholder: typePlaceholder,
            hint: typeHint,
            value: [],
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true,
                },
                sizes: {
                    xs: 4,
                    sm: 4,
                    md: 2,
                    lg: 2,
                    xl: 2,
                    xxl: 2,
                    xxxl: 2
                },
            }
        },
        {
            field: ProfileField.reference,
            label: referenceLabel,
            placeholder: referencePlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: referenceHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            config: {
                sizes: {
                    xs: 4,
                    sm: 4,
                    md: 2,
                    lg: 2,
                    xl: 2,
                    xxl: 2,
                    xxxl: 2
                },
            }
        },
        {
            field: ProfileField.client,
            label: clientLabel,
            type: TypeFormField.dropdown,
            placeholder: clientPlaceholder,
            value: [],
            hint: clientHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: hasPermissionProfile([UserProfileType.OSDA, UserProfileType.SPAU]),
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true,
                },
                sizes: {
                    xs: 4,
                    sm: 4,
                    md: 2,
                    lg: 2,
                    xl: 2,
                    xxl: 2,
                    xxxl: 2
                },
            }
        },
        {
            field: ProfileField.profiles,
            label: 'Profiles',
            type: TypeFormField.dropdown,
            placeholder: 'Select a Profile',
            hint: 'Profile is required',
            value: [],
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: !isUpdate && hasPermissionProfile([UserProfileType.ADEX, UserProfileType.OSDMK]),
            extraData: {
                data: []
            },
            config: {
                dropdown: {
                    enableFilter: true,

                },
                sizes: {
                    xs: 4,
                    sm: 4,
                    md: 2,
                    lg: 2,
                    xl: 2,
                    xxl: 2,
                    xxxl: 2
                },
            }
        },
        {
            field: ProfileField.status,
            type: TypeFormField.checkBox,
            value: [{ name: statusPlaceholder, code: ProfileField.status }],
            hint: statusHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            extraData: {
                data: [
                    { name: statusPlaceholder, code: ProfileField.status }
                ]
            },
            config: {
                radio: {
                    typeCheckBox: TypeRadioButton.toggle
                },
                sizes: {
                    xs: 3,
                    sm: 3,
                    md: 2,
                    lg: 1,
                    xl: 1,
                    xxl: 1,
                    xxxl: 1
                }
            }
        },
        {
            field: ProfileField.resources,
            type: TypeFormField.table,
            value: [],
            hint: statusHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: false,
            config: {
                table: {
                    headerRowFields: ['moduleName', 'menu', 'create', 'edit', 'consult', 'delete', 'upload', 'download', 'limited'],
                    headerRowLabels: ['Module', 'Menu', 'Create', 'Edit', 'Consult', 'Delete', 'Upload', 'Download', 'Limited'],
                    excludeHeaderRowFields: ['limited'],
                    excludeHeaderRowLabels: ['Limited'],
                    enableActions: false,
                    idRow: 'idModuleResource',
                    className: 'unstyle-data-table table-without-actions',
                    classNameContainer: 'mainContainer',
                    container: { padding: 0, flex: 1 }
                }
            }
        }
    ])
    const fieldsRef = useRef<IFormField[]>([])
    fieldsRef.current = fields

    const profileTypeItems: ElementIteration[] = useMemo(() => {
        let items = null
        if (profileTypeData?.dataRef?.current) {
            items = profileTypeData.existDataList() ? profileTypeData.getDataList().map(item => ({
                code: item.idDetailCatalog,
                name: item.name,
                description: item.value
            })) : []
        }
        return items
    }, [
        profileTypeData?.dataRef?.current
    ])

    const clientItems: ElementIteration[] = useMemo(() => {
        let items = null
        if (clientsData?.dataRef?.current) {
            items = clientsData.existDataList() ? clientsData.getDataList().map(item => ({
                code: item.idExternalEnterprise,
                name: item.name
            })) : []
        }
        return items
    }, [
        clientsData?.dataRef?.current
    ])

    const profileUserItems: ElementIteration[] = useMemo(() => {
        let items = null
        if (profilesUserData?.dataRef?.current) {
            items = profilesUserData.existDataList() ? profilesUserData.getDataList().map(item => ({
                code: item.profileId,
                name: item.name
            })) : []
        }
        return items
    }, [
        profilesUserData?.dataRef?.current
    ])

    useEffect(() => {
        onGetAllProfileResources()
        return () => {
            onCancelGetAllProfileResources?.()
        }
    }, [
        fieldsRef?.current?.[getIndexField(fieldsRef?.current, ProfileField.type)]?.value?.code
    ])

    useEffect(() => {
        const loadData = async () => {
            await Promise.all([
                onGetAllActiveClients(),
                onGetAllProfileResources(),
                onGetProfileTypes(),
                onGetAllProfilesByUser()
            ])
        }
        loadData()
        return () => {
            onCancelGetAllActiveClients?.()
            onCancelCreateProfile?.()
            onCancelUpdateProfile?.()
            onCancelGetProfileTypes()
            onCancelGetAllProfilesByUser()
        }
    }, [])


    useEffect(() => {
        onFillFields()
    }, [
        profile?.dataRef?.current?.data,
        resources?.dataRef?.current?.data,
        profileTypeItems,
        clientItems,
        profileUserItems
    ])

    useEffect(() => {
        onGetProfileById()
        return () => {
            onCancelGetProfileById()
        }
    }, [
        fieldsRef.current[getIndexField(fieldsRef.current, ProfileField.profiles)].value?.code
    ])

    const table = useMemo(() => {
        const indexTable = getIndexField(fieldsRef.current, ProfileField.resources)
        return fieldsRef.current[indexTable]
    }, [
        fieldsRef?.current
    ])

    const title = useMemo(() => {
        return isUpdate ? titleUpdate : titleCreate
    }, [
        isUpdate
    ])

    const textSubmit = useMemo(() => {
        return isUpdate ? submitButtonUpdate : submitButtonCreate
    }, [
        isUpdate
    ])

    const loading = useMemo(() => {
        return profile?.loadingsRef?.current?.find
    }, [
        profile?.loadingsRef?.current?.find,
    ])

    const loadingView = useMemo(() => {
        return createUpdateData?.loadingsRef?.current?.find
    }, [
        createUpdateData?.loadingsRef?.current?.find
    ])

    const onClose = (action?: AlertAction) => {
        if (action === AlertAction.confirm) handlerSubmit()
    }

    const { onChangeDisplay, renderAlert } = useAlertConfirmHook({ onClose })

    const onFillFields = () => {
        const auxFields = [...fieldsRef.current]
        const [
            indexResources,
            indexName,
            indexType,
            indexClient,
            indexProfile
        ] = getIndexField(auxFields, [
            ProfileField.resources,
            ProfileField.name,
            ProfileField.type,
            ProfileField.client,
            ProfileField.profiles
        ])
        auxFields[indexType].extraData.data = profileTypeItems
        auxFields[indexType].disabled = isUpdate
        auxFields[indexClient].extraData.data = clientItems
        auxFields[indexProfile].extraData.data = profileUserItems
        auxFields[indexName].disabled = isUpdate
        const resourceItems = resources?.existDataList?.() ?
            resources.getDataList().map(item => {
                const itemResource = profile?.dataRef?.current?.data?.resources?.find(
                    i => i?.idModuleResource === item?.idModuleResource
                );
                return {
                    ...item,
                    create: itemResource?.create || item?.create,
                    edit: itemResource?.edit || item?.edit,
                    consult: itemResource?.consult || item?.consult,
                    delete: itemResource?.delete || item?.delete,
                    upload: itemResource?.upload || item?.upload,
                    download: itemResource?.download || item?.download,
                    limited: itemResource?.limited || item?.limited
                };
            })
            : [];

        auxFields[indexResources].value = resourceItems
        auxFields[indexResources].extraData = { data: resourceItems }
        if (isUpdate) {
            auxFields.forEach(field => {
                if (field.active) {
                    field.dirty = isUpdate
                    switch (field.type) {
                        case TypeFormField.dropdown:
                            field.value = field?.extraData?.data?.find?.(item => item?.code === profile?.dataRef?.current?.data?.profile?.[field.field])
                            field.valid = !!field.value?.code
                            break;
                        case TypeFormField.input:
                            field.value = profile?.dataRef?.current?.data?.profile?.[field.field]
                            field.valid = !!field.value
                            break;
                        case TypeFormField.checkBox:
                            const existCheck = !!profile?.dataRef?.current?.data?.profile?.[field.field]
                            field.value = existCheck ? field.extraData.data : []
                            field.valid = existCheck
                            break;
                        default:
                            break;
                    }
                }
            })
        }
        if (auxFields[indexProfile]?.value?.code) {
            const isPermissionSelected = (f: any) => f.create || f.delete || f.upload || f.download || f.edit || f.consult;
            const resource = auxFields[indexResources];
            if (resource?.value && Array.isArray(resource.value)) {
                const filtered = resource.value.filter(isPermissionSelected);
                resource.value = filtered;
                resource.extraData.data = filtered;
            }
        }
        setFields(auxFields)
    }

    const onGetAllProfileResources = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        resources.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: ProfileResourcesRequest = {
            profile: fieldsRef?.current?.[getIndexField(fieldsRef?.current, ProfileField.type)]?.value?.description ?? null
        }
        const result = await SecurityController.getAllProfileResources(body)
        consoleLog('onGetAllProfileResources', result, body)
        if (!result) return null
        resources.setData(result)
        resources.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetProfileTypes = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        profileTypeData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getProfileTypes()
        consoleLog('onGetProfileTypes', result)
        profileTypeData.setData(result)
        profileTypeData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllProfilesByUser = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (
            isUpdate ||
            !hasPermissionProfile([UserProfileType.ADEX, UserProfileType.OSDMK])
        ) return null;
        profilesUserData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getAllProfilesByUser()
        consoleLog('onGetAllProfilesByUser', result)
        profilesUserData.setData(result)
        profilesUserData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetAllActiveClients = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!hasPermissionProfile([UserProfileType.OSDA, UserProfileType.SPAU])) return null
        clientsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.getAllActiveClients()
        consoleLog('onGetAllActiveClients', result)
        clientsData.setData(result)
        clientsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onGetProfileById = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        if (!(isUpdate || hasPermissionProfile([UserProfileType.ADEX, UserProfileType.OSDMK]))) return;
        profile.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const indexProfile = getIndexField(fieldsRef.current, ProfileField.profiles)
        const body: ProfileRequest = {
            idProfile: profileId ?? fieldsRef.current[indexProfile].value?.code
        }
        const result = await SecurityController.getProfileById(body)
        consoleLog('onGetProfileById', result, body)
        profile.setData(result)
        profile.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onChangeField = (data: IFormField[]) => {
        setFields([...data])
    }

    const handlerSubmit = async () => {
        const data = formRef?.current?.onPressSubmit?.()
        hideToast(toastId)
        if (data?.valid) {
            setFields([...data.raw])
            const body: CreateUpdateProfileRequest = {
                profile: {
                    [ProfileField.name]: data.data[ProfileField.name],
                    [ProfileField.reference]: data.data[ProfileField.reference],
                    [ProfileField.status]: isUpdate ? data.data[ProfileField.status]?.length > 0 : null,
                    [ProfileField.client]: data.data[ProfileField.client]?.code,
                    [ProfileField.type]: data.data[ProfileField.type]?.code ?? profile?.dataRef?.current?.data?.profile?.idProfileType,
                    idProfile: profileId ?? null,
                },
                [ProfileField.resources]: data.data[ProfileField.resources],
            }
            if (body[ProfileField.resources].some(item => item.consult || item.create || item.edit || item.delete)) {
                createUpdateData.onChangeLoading(
                    true
                )
                let result: GenericResponse = undefined
                if (isUpdate) result = await SecurityController.updateProfile(body)
                else result = await SecurityController.createProfile(body)
                consoleLog('handlerSubmit', result, body)
                createUpdateData.setData(result)
                if (result.status === ResponseCodeDB.success) {
                    goBack()
                }
                createUpdateData.onChangeLoading(
                    false
                )
                showToast({
                    id: toastId,
                    title: title,
                    subtitle: result?.message,
                    resultCode: result?.status
                })
            } else {
                showToast({
                    id: toastId,
                    title: title,
                    subtitle: 'Select at least one element from the table',
                    resultCode: ResponseCodeDB.warning
                })
            }
        }
    };


    const renderStartContent = useMemo(() => {
        return (
            <div style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center'
            }}>
                <ButtonComponent
                    textButton={textGoBack}
                    rounded={false}
                    onPressButton={goBack}
                    icon='pi pi-arrow-left'
                    iconPos={ButtonIconPosition.left}
                    className='btn-white btn-icon'
                    container={{
                        borderRadius: 5
                    }}
                />
            </div>
        )
    }, [])

    const onCreateUpdate = () => {
        const tint = colors.alert as PaletteColors
        onChangeDisplay(true, {
            title: title,
            message: 'Are you sure you want to perform this action?',
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
            extraData: {
                colorClassName: 'alert'
            }
        })
    }

    const renderEndContent = useMemo(() => {
        if (disabled) return null
        return (
            <div>
                <ButtonComponent
                    textButton={textSubmit}
                    rounded={false}
                    onPressButton={onCreateUpdate}
                    icon='pi pi-check'
                    iconPos={ButtonIconPosition.right}
                    className='btn-secondary btn-icon'
                    container={{ borderRadius: 5 }}

                />
            </div>
        )
    }, [
        textSubmit,
        disabled
    ])

    const onPressCheckboxTable = (data: any, column: string) => {
        const auxFields = [...fieldsRef.current]
        const indexField = getIndexField(auxFields, ProfileField.resources)
        const id = auxFields[indexField].config.table.idRow
        auxFields[indexField].extraData = {
            data: auxFields[indexField].extraData.data.map(item => ({
                ...item,
                [column]: data[id] === item[id] ? !item[column] : item[column]
            })),
        };
        auxFields[indexField].value = auxFields[indexField]?.extraData?.data ?? []
        auxFields[indexField] = { ...auxFields[indexField] }
        setFields(auxFields)
    }

    const onPressAllColumnCheckboxTable = (column: string, value: boolean) => {
        const auxFields = [...fieldsRef.current]
        const indexField = getIndexField(auxFields, ProfileField.resources)
        auxFields[indexField].extraData = {
            data: auxFields[indexField].extraData.data.map(item => ({
                ...item,
                [column]: value
            })),
        };
        auxFields[indexField].value = auxFields[indexField]?.extraData?.data ?? []
        auxFields[indexField] = { ...auxFields[indexField] }
        setFields(auxFields)
    }

    return {
        formRef,
        loadingView,
        loading,
        fieldsRef,
        table,
        isCreateByProfile,
        disabled,
        resources,
        onChangeField,
        onPressCheckboxTable,
        onPressAllColumnCheckboxTable,
        onGetAllProfileResources,
        onCancelGetAllProfileResources,
        renderStartContent,
        renderEndContent,
        renderAlert
    }
}