import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { consoleLog } from "services/console-log.helper"
import { useNavigation } from "services/navigation.helper"
import { SecurityController } from "services/security.controller"
import { onCancelGetAllProfiles, onCancelInactiveProfile } from "services/security.use-cases"
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    DataTableActions,
    IconFamily,
    NavigationPage,
    NavigationPageOptions,
    PaletteColors,
    PermissionType,
    ProfileData,
    ProfileRequest,
    ProfileResponse,
    ResponseCodeDB,
    TypeLoading
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { ButtonComponent } from "ui_components/button.component"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { StatusComponent } from "ui_components/status.component"
import { TextEllipsisComponent } from "ui_components/text-ellipsis.component"
import { ToastContext } from "ui_components/toast.provider"
import { useProfilesFiltersHook } from '.'
import { ProfileFilter } from '..'

enum Field {
    status = 'status'
}
export const useProfilesManagementHook = () => {

    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        showToast
    } = useContext(ToastContext)

    const {
        navigateTo,
        goBack
    } = useNavigation()

    const {
        hasAccessPermission,
        hasPermissionProfile
    } = useActivePermission()

    const {
        title,
        textGoBack,
        textNew
    } = getLabelLanguage('administration.profiles')

    const findData = useLoadingData<ProfileResponse, ProfileData>({ dataKey: 'data' })

    const [itemSelected, setItemSelected] = useState<ProfileData>(null)
    const itemSelectedRef = useRef<ProfileData>(null)
    itemSelectedRef.current = itemSelected

    const {
        filtersRef,
        formFilterRef,
        renderFilters
    } = useProfilesFiltersHook()

    useEffect(() => {
        onGetAllProfiles()
        return () => {
            onCancelGetAllProfiles?.()
            onCancelInactiveProfile?.()
        }
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, ProfileFilter.client)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, ProfileFilter.status)].value?.code,
        filtersRef?.current?.[getIndexField(filtersRef.current, ProfileFilter.search)].value,
        findData?.sortRef?.current?.field,
        findData?.sortRef?.current?.order
    ])

    const onDeleteProfile = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.inactiveProfile({ idProfile: itemSelectedRef?.current?.profileId })
        if (result?.status === ResponseCodeDB.success) await onGetAllProfiles(false)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
        showToast({ title: title, subtitle: result?.message, resultCode: result?.status })
    }


    const onDelete = (action: AlertAction, data: any) => {
        switch (action) {
            case AlertAction.confirm:
                data?.extraData?.action?.()
                break;
            case AlertAction.cancel:
                data?.extraData?.cancelAction?.()
                break;
            default:
                break;
        }
    }

    const alert = useAlertConfirmHook({
        onClose: onDelete
    })

    const onGetAllProfiles = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: ProfileRequest = {
            [ProfileFilter.search]: data?.data?.[ProfileFilter.search] ?? null,
            [ProfileFilter.client]: data?.data?.[ProfileFilter.client]?.code ?? null,
            [ProfileFilter.status]: data?.data?.[ProfileFilter.status]?.code,
            [ProfileFilter.numberPage]: 1,
            [ProfileFilter.totalRow]: 20,
            [ProfileFilter.field]: findData?.sortRef?.current?.field,
            [ProfileFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await SecurityController.getAllProfiles(body)
        consoleLog('onGetAllProfiles', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) findData.onChangePage(true)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPaginateGetAllProfiles = async (
        enableLoading = true,
        typeLoading = TypeLoading.page
    ) => {
        if (!findData?.canPaginate) return null
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const data = formFilterRef?.current?.onPressSubmit?.()
        const body: ProfileRequest = {
            [ProfileFilter.search]: data?.data?.[ProfileFilter.search] ?? null,
            [ProfileFilter.client]: data?.data?.[ProfileFilter.client]?.code ?? null,
            [ProfileFilter.status]: data?.data?.[ProfileFilter.status]?.code,
            [ProfileFilter.numberPage]: findData.pageRef.current + 1,
            [ProfileFilter.totalRow]: 20,
            [ProfileFilter.field]: findData?.sortRef?.current?.field,
            [ProfileFilter.order]: findData?.sortRef?.current?.order,
        }
        const result = await SecurityController.getAllProfiles(body)
        consoleLog('onPaginateGetAllProfiles', result, body)
        if (!result) return null
        if (result?.status === ResponseCodeDB.success) {
            findData.onUpdateDataList(result.data, 'profileId')
        }
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onPressAction = (action: DataTableActions, data: ProfileData) => {
        if (data) setItemSelected(data)
        const tint = colors.warning as PaletteColors
        let params: NavigationPageOptions = undefined
        switch (action) {
            case DataTableActions.create:
                navigateTo(
                    NavigationPage.adminProfilesCreate,
                )
                break;
            case DataTableActions.update:
                params = { state: { profileId: data?.profileId } }
                navigateTo(
                    NavigationPage.adminProfilesUpdate,
                    params
                )
                break;
            case DataTableActions.view:
                params = { state: { profileId: data?.profileId } }
                navigateTo(
                    NavigationPage.adminProfileView,
                    params
                )
                break;
            case DataTableActions.delete:
                alert.onChangeDisplay(true, {
                    title: 'Are you sure to delete this element',
                    message: 'This action cannot be reversed',
                    color: tint,
                    icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
                    extraData: {
                        colorClassName: 'warning',
                        action: onDeleteProfile
                    }
                })
                break;
            default:

                break;
        }
    }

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

    const renderEndContent = useMemo(() => {
        const hasPermission = hasAccessPermission(PermissionType.resource, NavigationPage.adminProfiles, AccessType.create)
        if (hasPermission) {
            return (
                <div>
                    <ButtonComponent
                        textButton={textNew}
                        rounded={false}
                        onPressButton={() => onPressAction(DataTableActions.create, null)}
                        icon='pi pi-plus'
                        iconPos={ButtonIconPosition.right}
                        className='btn-secondary btn-icon'
                        container={{
                            borderRadius: 5
                        }}
                    />
                </div>
            )
        }
        return null
    }, [])

    const renderBodyValue = (data: ProfileData, field: any) => {
        if (field === Field.status) {
            return (
                <StatusComponent value={data?.[field]} />
            );
        }
        return (
            <TextEllipsisComponent
                text={data?.[field]}
                numberLines={1}
            />
        );
    }

    const validateRenderAction = (value: ProfileData) => {
        let actions = {
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminProfiles, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminProfiles, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminProfiles, AccessType.consult)
        }
        let status = value?.status as string
        if (status?.trim?.()?.toLowerCase?.() !== 'active') actions[DataTableActions.delete] = false;
        if (status?.trim?.()?.toLowerCase?.() === 'deleted') {
            actions[DataTableActions.view] = true;
            actions[DataTableActions.update] = false;
        }
        return actions
    };

    return {
        title,
        alert,
        findData,
        renderFilters,
        renderStartContent,
        renderEndContent,
        hasPermissionProfile,
        onPressAction,
        onPaginateGetAllProfiles,
        onGetAllProfiles,
        onCancelGetAllProfiles,
        validateRenderAction,
        renderBodyValue
    }
}