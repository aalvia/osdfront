import React, { useContext, useEffect, useMemo, useRef, useState } from "react"
import { CatalogController } from "services/catalog.controller"
import { onCancelGetCatalogData } from "services/catalog.use-cases"
import { consoleLog } from "services/console-log.helper"
import { SecurityController } from "services/security.controller"
import {
    onCancelDeleteModule,
    onCancelGetAllChildrenByModule,
    onCancelInsertModule,
    onCancelUpdateModule
} from "services/security.use-cases"
import {
    AccessType,
    AlertAction,
    AlertData,
    CatalogData,
    CatalogDataRequest,
    CatalogDataResponse,
    CatalogKey,
    ChildrenModuleResourceData,
    ChildrenModuleResourceResponse,
    DataTableActions,
    ElementIteration,
    IconFamily,
    InactivateModuleRequest,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ResponseCodeDB,
    ToastActionId,
    TypeLoading
} from "shared-types"
import { useActivePermission } from "ui_components/active-permission.hook"
import { useAlertConfirmHook } from "ui_components/alert-confirm.hook"
import { DictionaryContext } from "ui_components/dictionary.provider"
import { getIndexField } from "ui_components/get-index-field.helper"
import { IconComponent } from "ui_components/icon.component"
import { useLoadingData } from "ui_components/loading-data.hook"
import { colors } from "ui_components/resources.util"
import { TextEllipsisComponent } from "ui_components/text-ellipsis.component"
import { truncateText } from "ui_components/truncate-text.helper"
import {
    EMPTY_RESOURCE_BI_UUID,
    ResourceBIField,
    ResourceBIFilter,
    useResourcesBIFiltersHook,
    useResourcesBIFormHook
} from '.'
import { ToastContext } from "ui_components/toast.provider"

const toastId = ToastActionId.resourcesBI

export const useResourcesBIHook = () => {
    const {
        getLabelLanguage
    } = useContext(DictionaryContext)

    const {
        showToast
    } = useContext(ToastContext)

    const {
        hasAccessPermission
    } = useActivePermission()

    const findData = useLoadingData<ChildrenModuleResourceResponse, ChildrenModuleResourceData>({ dataKey: 'data' })
    const iconData = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' })

    const {
        title
    } = getLabelLanguage('administration.systemSetup.resourcesBI')

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null)
    const sidebarActionRef = useRef<DataTableActions>(DataTableActions.create)
    sidebarActionRef.current = sidebarAction

    const [itemSelected, setItemSelected] = useState<ChildrenModuleResourceData>(null)
    const itemSelectedRef = useRef<ChildrenModuleResourceData>(null)
    itemSelectedRef.current = itemSelected

    const iconItems: ElementIteration[] = useMemo(() => {
        let items = null
        if (iconData?.dataRef?.current) {
            items = iconData.existDataList() ? iconData.getDataList().map(item => {
                const icon = item?.value?.split?.('-')
                return {
                    code: icon?.[0],
                    name: icon?.[1] ?? '-',
                    extraData: {
                        icon: item?.value
                    }
                }
            }) : []
        }
        return items
    }, [
        iconData?.dataRef?.current
    ])

    const orderItems = useMemo(() => {
        let items = null
        if (
            findData?.dataRef?.current &&
            itemSelectedRef?.current?.idParent
        ) {
            items = findData.existDataList() ? findData.getDataList().filter(i => i.idParent === itemSelectedRef?.current?.idParent).map(item => ({
                code: item?.idModule,
                name: `${item?.orderNo} - ${item?.name}`,
                extraData: {
                    orderNo: item?.orderNo
                }
            })) : []
        }
        return items
    }, [
        findData?.dataRef?.current,
        itemSelectedRef?.current?.idParent
    ])

    const onPressActionFilter = (action: DataTableActions) => {
        onPressAction(action)
    }

    const {
        selectedModule,
        moduleItems,
        filtersRef,
        formFilterRef,
        renderFilters,
        onGetAllModules
    } = useResourcesBIFiltersHook({
        onPressActionFilter
    })

    const callBack = (
        enableLoading?: boolean,
        typeLoading?: TypeLoading
    ) => {
        onGetAllChildrenByModule(enableLoading, typeLoading)
    }

    const {
        sidebar,
        renderForm
    } = useResourcesBIFormHook({
        orderItems,
        selectedModule,
        iconItems,
        moduleItems,
        sidebarActionRef,
        itemSelectedRef,
        setSidebarAction,
        setItemSelected,
        onGetAllModules,
        callBack
    })

    useEffect(() => {
        getCatalogData()
        return () => {
            onCancelGetCatalogData()
            onCancelInsertModule()
            onCancelUpdateModule()
            onCancelDeleteModule()
        }
    }, [])

    useEffect(() => {
        onGetAllChildrenByModule()
        return () => {
            onCancelGetAllChildrenByModule()
        }
    }, [
        selectedModule?.code
    ])

    const filterSearch = useMemo(() => {
        return filtersRef?.current?.[getIndexField(filtersRef.current, ResourceBIFilter.search)].value
    }, [
        filtersRef?.current?.[getIndexField(filtersRef.current, ResourceBIFilter.search)].value
    ])

    const onCloseAlert = (action: AlertAction, data: any) => {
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
        onClose: onCloseAlert
    })

    const onGetAllChildrenByModule = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        const data = formFilterRef?.current?.onPressSubmit?.()
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body = {
            [ResourceBIFilter.module]: data?.data?.[ResourceBIFilter.module]?.code ?? null,
        };
        const result = await SecurityController.getAllChildrenByModule(body)
        consoleLog('onGetAllChildrenByModule', result, body)
        findData.setData(result)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const getCatalogData = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        iconData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: CatalogDataRequest = {
            name: CatalogKey.ionic5Icons
        }
        const result = await CatalogController.getCatalogData(body)
        consoleLog('getCatalogData', result, body)
        iconData.setData(result)
        iconData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onDeleteModule = async (
        body: InactivateModuleRequest,
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await SecurityController.deleteModule(body)
        if (result?.status === ResponseCodeDB.success) {
            if (body.idParent === EMPTY_RESOURCE_BI_UUID) {
                await onGetAllModules(false)
            } else {
                await onGetAllChildrenByModule(false)
            }
        }
        consoleLog('onDeleteModule', result, body)
        findData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
        showToast({
            id: toastId,
            title: title,
            subtitle: result?.message,
            resultCode: result?.status
        })
    }

    const onPressAction = (
        action: DataTableActions,
        data?: ChildrenModuleResourceData
    ) => {
        setSidebarAction(action);
        setItemSelected(data);
        const tint = colors.warning as PaletteColors;
        const baseAlert = {
            title,
            message: "Do you agree to delete the record?",
            subMessage: "This action cannot be reversed",
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
            extraData: {
                colorClassName: "warning",
                action: () => { },
            },
        };
        const actionMap: Partial<Record<DataTableActions, Partial<AlertData>>> = {
            [DataTableActions.delete]: {
                extraData: {
                    ...baseAlert.extraData,
                    action: () =>
                        onDeleteModule({
                            [ResourceBIField.module]: selectedModule?.code,
                            [ResourceBIField.parent]: EMPTY_RESOURCE_BI_UUID,
                        }),
                },
            }
        };
        const dataAlert = { ...baseAlert, ...(actionMap[action] || {}) };
        if (actionMap[action]) {
            alert.onChangeDisplay(true, dataAlert);
        }
    };


    const renderBodyValue = (data, field) => {
        const dataField = data?.[field]
        const idParent = data?.idParent
        const moduleSelected = selectedModule?.code
        const separator = (<div style={{ display: 'flex', justifyContent: 'left', alignItems: 'center', paddingLeft: '1vw' }}>-</div>)
        if (field === 'icon') {
            if (idParent === moduleSelected) {
                const icon = data?.icon?.split('-')
                let code = ''
                let value = ''
                if (icon?.length > 1) {
                    value = icon[0]
                    code = icon[1]
                }
                return (
                    <div className="flex align-items-center">
                        <IconComponent family={value as IconFamily} name={code} />
                    </div>
                )
            } else {
                return separator
            }
        } else {
            return (
                <TextEllipsisComponent
                    rawText={dataField}
                    text={truncateText(dataField)}
                    numberLines={1}
                />
            )
        }
    }

    const validateRenderAction = () => {
        let actions = {
            [DataTableActions.create]: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupResourcesBI, AccessType.edit),
            [DataTableActions.update]: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupResourcesBI, AccessType.edit),
            [DataTableActions.delete]: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupResourcesBI, AccessType.delete),
            [DataTableActions.view]: hasAccessPermission(PermissionType.resource, NavigationPage.adminSystemSetupResourcesBI, AccessType.consult)
        }
        return actions
    }

    return {
        title,
        alert,
        findData,
        filterSearch,
        sidebar,
        renderForm,
        onPressAction,
        onCancelGetAllChildrenByModule,
        onGetAllChildrenByModule,
        renderBodyValue,
        renderFilters,
        validateRenderAction
    }
}