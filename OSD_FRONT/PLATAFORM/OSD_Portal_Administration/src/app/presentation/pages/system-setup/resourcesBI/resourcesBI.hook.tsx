import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CatalogController } from 'services/catalog.controller';
import { consoleLog } from 'services/console-log.helper';
import { PowerBIController } from 'services/power-bi.controller';
import {
    onCancelDeleteReportResource,
    onCancelGetAllReportsBi,
    onCancelInsertReportResource,
    onCancelUpdateReportResource,
} from 'services/power-bi.use-cases';
import {
    AccessType,
    AlertAction,
    ButtonIconPosition,
    CatalogData,
    CatalogDataResponse,
    CatalogKey,
    CreateReportBIResourceRequest,
    DataTableActions,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    FormResult,
    GenericResponse,
    IconFamily,
    IFormField,
    InactiveReportBIResourceRequest,
    NavigationPage,
    PaletteColors,
    PermissionType,
    ReportsBIData,
    ReportsBIResourceResponse,
    ReportsBIResourcesData,
    ReportsBIResponse,
    ResponseCodeDB,
    ToastActionId,
    TypeFormField,
    TypeLoading,
    UpdateReportBIResourceRequest,
} from 'shared-types';
import { useActivePermission } from 'ui_components/active-permission.hook';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { DictionaryContext } from 'ui_components/dictionary.provider';
import { FormComponent } from 'ui_components/form.component';
import { getIndexField } from 'ui_components/get-index-field.helper';
import { IconComponent } from 'ui_components/icon.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { colors } from 'ui_components/resources.util';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { TextEllipsisComponent } from 'ui_components/text-ellipsis.component';
import { ToastContext } from 'ui_components/toast.provider';
import { truncateText } from 'ui_components/truncate-text.helper';

enum Field {
    parent = 'parent',
    submenu = 'submenu',
    url = 'url',
    icon = 'icon',
    moduleBi = 'moduleBi',
    isParent = 'isParent',
    urlBase = '/portal/dashboard/',
    order = 'order',
}

enum Filter {
    resource = 'resource',
}

enum UUID {
    empty = '00000000-0000-0000-0000-000000000000',
}

const toastId = ToastActionId.clients;

const DEFAULT_ICON = `${IconFamily.phosphor}-PiDotOutlineFill`;

export const useResourcesBIHook = () => {
    const { getLabelLanguage } = useContext(DictionaryContext);

    const { hideToast, showToast } = useContext(ToastContext);

    const { hasAccessPermission } = useActivePermission();

    const reports = useLoadingData<ReportsBIResponse, ReportsBIData>({ dataKey: 'data' });
    const reportsResourcesBI = useLoadingData<ReportsBIResourceResponse, ReportsBIResourcesData>({ dataKey: 'data' });
    const icons = useLoadingData<CatalogDataResponse, CatalogData>({ dataKey: 'data' });

    const alterData = useLoadingData();

    const {
        title,
        titleCreate,
        titleUpdate,
        titleDelete,
        submitButtonCreate,
        submitButtonUpdate,
        parentLabel,
        parentHint,
        menuLabel,
        submenuLabel,
        submenuPlaceholder,
        submenuHint,
        urlLabel,
        urlDefaultValue,
        iconLabel,
        iconHint,
        resourceLabel,
        resourcePlaceholder,
        resourceHint,
        orderLabel,
        orderHint,
    } = getLabelLanguage('administration.systemSetup.resourcesBI');

    const [sidebarAction, setSidebarAction] = useState<DataTableActions>(null);
    const sidebarActionRef = useRef<DataTableActions>(DataTableActions.create);
    sidebarActionRef.current = sidebarAction;

    const [itemSelected, setItemSelected] = useState<ReportsBIResourcesData>(null);
    const itemSelectedRef = useRef<ReportsBIResourcesData>(null);
    itemSelectedRef.current = itemSelected;

    const formRef = useRef<FormComponentPropsRef>(null);

    const getAllMenusByResources = useCallback(() => {
        let list = [];
        if (reportsResourcesBI?.getDataList()?.length > 0) {
            list = reportsResourcesBI
                ?.getDataList()
                ?.filter((r) => r?.idParent === UUID?.empty)
                ?.map((r) => ({ code: r?.idModuleBi, name: r?.name }));
        }
        return list;
    }, [reportsResourcesBI?.dataRef?.current]);

    const getAllMenusByResourcesFirstElement = useCallback(() => {
        let element = {};
        const list = getAllMenusByResources();
        if (list?.length > 0) {
            element = list[0];
        }
        return element;
    }, [reportsResourcesBI?.dataRef?.current]);

    useEffect(() => {
        const parentIndex = getIndexField(fieldsRef?.current, Field.parent);
        const auxFields = [...fields];
        auxFields[parentIndex].extraData = { data: getAllMenusByResources() || [] };
        auxFields[parentIndex].value = getAllMenusByResourcesFirstElement();
        auxFields[parentIndex].valid = getAllMenusByResources()?.length > 0;

        setFields(auxFields);
    }, [reportsResourcesBI?.dataRef?.current]);

    const [filters, setFilters] = useState<IFormField[]>([
        {
            field: Filter.resource,
            label: resourceLabel,
            placeholder: resourcePlaceholder,
            type: TypeFormField.dropdown,
            value: null,
            hint: resourceHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
            },
            size: 4,
        },
    ]);
    const filtersRef = useRef<IFormField[]>([]);
    filtersRef.current = filters;

    const canCreate = useMemo(() => {
        const indexFilter = getIndexField(filtersRef.current, Filter.resource);
        let hasAccess = hasAccessPermission(
            PermissionType.resource,
            NavigationPage.adminSystemSetupResourcesBI,
            AccessType.create
        );
        if (filtersRef?.current?.[indexFilter]?.value?.code) {
            hasAccess = hasAccessPermission(
                PermissionType.resource,
                NavigationPage.adminSystemSetupResourcesBI,
                AccessType.edit
            );
        }
        return hasAccess;
    }, []);

    const selectedIconTemplate = (option: any, props: any) => {
        const code = option?.extraData?.code;
        const value = option?.extraData?.value;
        if (option) {
            return (
                <div className="flex align-items-center">
                    <IconComponent family={value} name={code} />
                    <div>{code}</div>
                </div>
            );
        }
        return <span>{props.placeholder}</span>;
    };

    const iconOptionTemplate = (option: CatalogDataResponse) => {
        const code = option?.extraData?.code;
        const value = option?.extraData?.value;
        return (
            <div className="flex align-items-center">
                <IconComponent family={value} name={code} />
                <div>{code}</div>
            </div>
        );
    };

    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Field.isParent,
            type: TypeFormField.checkBox,
            value: [],
            extraData: { data: [{ code: 'isParent', name: 'isParent' }] },
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
        },
        {
            field: Field.parent,
            label: parentLabel,
            type: TypeFormField.dropdown,
            value: getAllMenusByResourcesFirstElement(),
            extraData: { data: getAllMenusByResources() || [] },
            hint: parentHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: true,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
            },
        },
        {
            field: Field.submenu,
            label: submenuLabel,
            placeholder: submenuPlaceholder,
            type: TypeFormField.input,
            value: DEFAULT_ICON,
            hint: submenuHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
        },
        {
            field: Field.url,
            label: urlLabel,
            type: TypeFormField.input,
            value: urlDefaultValue,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            disabled: false,
        },
        {
            field: Field.icon,
            label: iconLabel,
            type: TypeFormField.dropdown,
            value: icons?.getDataList[0],
            valueTemplate: selectedIconTemplate,
            itemTemplate: iconOptionTemplate,
            hint: iconHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: true,
            required: true,
            active: true,
            config: {
                dropdown: {
                    enableFilter: true,
                },
            },
        },
        {
            field: Field.order,
            label: orderLabel,
            type: TypeFormField.dropdown,
            value: {},
            hint: orderHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: true,
            required: true,
            active: true,
        },
    ]);
    const fieldsRef = useRef<IFormField[]>([]);
    fieldsRef.current = fields;

    const onGetIcons = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        icons.onChangeLoading(true, typeLoading, enableLoading);
        const result = await CatalogController.getCatalogData({
            name: CatalogKey.icons,
        });
        consoleLog('onGetIcons', result);
        const data = result?.data;
        if (data?.length > 0) {
            data?.map((d) => {
                d['value'] = d?.value?.split('-')[0];
                return d;
            });
            result['data'] = data;
        }

        icons.setData(result);
        icons.onChangeLoading(false, typeLoading, enableLoading);
    };

    useEffect(() => {
        onGetReportsBI();
        onGetIcons();
        return () => {
            onCancelInsertReportResource?.();
            onCancelUpdateReportResource?.();
            onCancelDeleteReportResource?.();
            onCancelGetAllReportsBi?.();
        };
    }, []);

    useEffect(() => {
        if (sidebarAction) {
            const isParentIndex = getIndexField(fieldsRef?.current, Field.isParent);
            const auxFields = [...fields];
            auxFields[isParentIndex].value = [{ code: 'isParent', name: 'isParent' }];
            setFields(auxFields);
        }
    }, [sidebarAction]);

    useEffect(() => {
        const reportsDataList = reports?.getDataList();
        const indexFilter = getIndexField(filtersRef.current, Filter.resource);
        const auxFilters = [...filters];
        if (reportsDataList?.length > 0) {
            const data = reportsDataList[0];
            auxFilters[indexFilter].value = {
                code: data.idReport,
                name: data.name,
                description: data.message,
                extraData: data,
            };
        }
        auxFilters[indexFilter].disabled = reportsDataList?.length <= 0;
        setFilters(auxFilters);
    }, [reports?.dataRef?.current]);

    const onCancelRequestSidebar = () => {
        onCancelInsertReportResource?.();
        onCancelUpdateReportResource?.();
        onCancelDeleteReportResource?.();
    };

    useEffect(() => {
        onFillDropdown();
    }, [reports?.dataRef?.current]);

    useEffect(() => {
        onFillDataDropdownIcons();
    }, [icons?.dataRef?.current, sidebarAction]);

    useEffect(() => {
        if (filters?.length > 0 && filters[0].value) {
            onGetReportsBIResources();
        }
    }, [filtersRef?.current?.[getIndexField(filtersRef?.current, Filter.resource)]?.value]);

    const getOrderExtraData = useCallback(() => {
        if (reportsResourcesBI?.getDataList()?.length > 0 && itemSelected) {
            const isParent = itemSelected?.idParent === UUID.empty;
            let data = [];
            if (isParent) {
                data = reportsResourcesBI?.getDataList()?.filter((r) => r?.idParent === UUID.empty);
            } else {
                data = reportsResourcesBI?.getDataList()?.filter((r) => r?.idParent === itemSelected?.idParent);
            }

            data = data?.map((r) => ({
                code: r?.idModuleBi,
                name: `${r?.pseudoOrderNo} - ${r?.name}`,
            }));
            return { data: data };
        }
    }, [reportsResourcesBI?.dataRef?.current, itemSelected]);

    const onChangeParentField = () => {
        const isParent = fieldsRef?.current?.[getIndexField(fieldsRef?.current, Field.isParent)]?.value?.length > 0;

        const parentIndex = getIndexField(fieldsRef?.current, Field.parent);
        const submenuIndex = getIndexField(fieldsRef?.current, Field.submenu);
        const iconIndex = getIndexField(fieldsRef?.current, Field.icon);
        const orderIndex = getIndexField(fieldsRef?.current, Field.order);
        const auxFields = [...fields];
        auxFields[submenuIndex].label = isParent ? menuLabel : submenuLabel;

        auxFields[parentIndex].disabled = false;
        auxFields[parentIndex].active = !isParent;
        auxFields[parentIndex].valid = getAllMenusByResources()?.length > 0;
        auxFields[parentIndex].value = itemSelected
            ? getAllMenusByResources()?.find((el) => el?.code === itemSelected?.idParent)
            : getAllMenusByResourcesFirstElement();
        auxFields[parentIndex].extraData = { data: getAllMenusByResources() || [] };
        auxFields[orderIndex].active = false;

        if (itemSelected) {
            auxFields[parentIndex].disabled = true;

            auxFields[orderIndex].extraData = getOrderExtraData();
            const order = auxFields[orderIndex].extraData?.data?.find((item) => item.code === itemSelected?.idModuleBi);
            auxFields[orderIndex].value = order;
            auxFields[orderIndex].valid = true;
            auxFields[orderIndex].active = true;
        }

        let iconsDataList = icons?.getDataList()?.map((item) => {
            return {
                code: item.idDetail,
                name: `${item?.value}-${item?.code}`,
                extraData: item,
            };
        });

        if (isParent) {
            iconsDataList = iconsDataList?.filter((i) => `${i?.extraData?.value}-${i?.extraData?.code}` !== DEFAULT_ICON);
        }

        let iconValue: CatalogData = {};
        if (iconsDataList?.length > 0) {
            if (!itemSelected) {
                if (isParent) {
                    iconValue = iconsDataList[0];
                } else {
                    iconValue = iconsDataList?.find((i) => `${i?.extraData?.value}-${i?.extraData?.code}` === DEFAULT_ICON);
                }
            } else {
                const iconItemSelected = itemSelected?.icon;
                iconValue = iconsDataList?.find((i) => i?.name === iconItemSelected);
                consoleLog('iconsDataList_else', iconsDataList);
            }
        }

        consoleLog('iconValue', iconValue);
        auxFields[iconIndex].value = iconValue ?? null;
        auxFields[iconIndex].disabled = !isParent;
        auxFields[iconIndex].extraData = { data: iconsDataList };
        auxFields[iconIndex].valid = !!iconValue;

        setFields(auxFields);
    };

    useEffect(() => {
        onChangeParentField();
    }, [fieldsRef?.current?.[getIndexField(fieldsRef?.current, Field.isParent)]?.value?.length > 0, sidebarAction]);

    const onChangeParentOrSubmenuField = () => {
        const isParent = fieldsRef?.current?.[getIndexField(fieldsRef?.current, Field.isParent)]?.value?.length > 0;
        let url = `${Field.urlBase}`;

        if (itemSelected) {
            url = itemSelected?.url;
        }

        const urlIndex = getIndexField(fieldsRef?.current, Field.url);
        const submenuIndex = getIndexField(fieldsRef?.current, Field.submenu);
        const auxFields = [...fields];
        auxFields[submenuIndex].label = isParent ? menuLabel : submenuLabel;
        auxFields[urlIndex].value = url;

        setFields(auxFields);
    };

    useEffect(() => {
        onChangeParentOrSubmenuField();
    }, [itemSelected]);

    const onChangeItemSelected = () => {
        const auxFields = [...fields];
        const orderIndex = getIndexField(fieldsRef?.current, Field.order);
        if (itemSelected) {
            const isParentIndex = getIndexField(fieldsRef?.current, Field.isParent);
            const parentIndex = getIndexField(fieldsRef?.current, Field.parent);
            const submenuIndex = getIndexField(fieldsRef?.current, Field.submenu);
            const urlIndex = getIndexField(fieldsRef?.current, Field.url);

            const isParent = itemSelected?.idParent === UUID.empty;

            const submenuValue = itemSelected?.name;
            const urlValue = itemSelected?.url;

            auxFields[isParentIndex].disabled = true;
            auxFields[isParentIndex].value = isParent ? [{ code: 'isParent', name: 'isParent' }] : [];
            auxFields[submenuIndex].label = isParent ? menuLabel : submenuLabel;
            auxFields[parentIndex].valid = getAllMenusByResources()?.length > 0;
            auxFields[parentIndex].active = !isParent;

            auxFields[parentIndex].value = getAllMenusByResources()?.find((el) => el?.code === itemSelected?.idParent);

            auxFields[parentIndex].disabled = true;

            auxFields[submenuIndex].value = submenuValue;
            auxFields[submenuIndex].valid = true;
            auxFields[urlIndex].value = urlValue;

            auxFields[orderIndex].extraData = getOrderExtraData();
            const order = auxFields[orderIndex].extraData?.data?.find((item) => item.code === itemSelected?.idModuleBi);
            auxFields[orderIndex].value = order ?? null;
            auxFields[orderIndex].valid = true;
            auxFields[orderIndex].active = true;

            setFields(auxFields);
        } else {
            const isParentIndex = getIndexField(fieldsRef?.current, Field.isParent);
            const parentIndex = getIndexField(fieldsRef?.current, Field.parent);
            const submenuIndex = getIndexField(fieldsRef?.current, Field.submenu);

            auxFields[isParentIndex].disabled = false;
            auxFields[isParentIndex].value = [{ code: 'isParent', name: 'isParent' }];
            auxFields[parentIndex].active = true;
            auxFields[parentIndex].valid = true;
            auxFields[parentIndex].value = getAllMenusByResourcesFirstElement();
            auxFields[submenuIndex].value = '';

            auxFields[parentIndex].disabled = false;

            auxFields[orderIndex].active = false;

            setFields(auxFields);
        }
    };

    useEffect(() => {
        onChangeItemSelected();
    }, [itemSelected]);

    const onFillDropdown = () => {
        const items: ElementIteration[] = reports.existDataList()
            ? reports.getDataList().map((item) => ({
                  code: item.idReport,
                  name: item.name,
                  description: item.message,
                  extraData: item,
              }))
            : [];

        const auxFilters = [...filtersRef.current];
        const indexFilter = getIndexField(auxFilters, Filter.resource);
        auxFilters[indexFilter].extraData = { data: items };

        setFilters(auxFilters);
    };

    const onFillDataDropdownIcons = () => {
        let iconsItems = [];
        if (icons.existDataList()) {
            iconsItems = icons.getDataList().map((item) => ({
                code: item.idDetail,
                name: item.value,
                extraData: item,
            }));
        }
        const auxFields = [...fields];
        const indexIcon = getIndexField(auxFields, Field.icon);
        auxFields[indexIcon].extraData = { data: iconsItems };
        setFields(auxFields);
    };

    const onDeleteDetailParameter = async () => {
        alterData.onChangeLoading(true);

        let body: InactiveReportBIResourceRequest;
        let result: GenericResponse = undefined;

        body = {
            idModuleBi: itemSelected?.idModuleBi,
        };

        result = await PowerBIController.deleteReportResource(body);

        alterData.setData(result);

        const success = result?.status === ResponseCodeDB.success;

        if (success) {
            onGetReportsBIResources();
        }

        alterData.onChangeLoading(false);
        showToast({
            id: toastId,
            title: titleDelete,
            subtitle: result?.message,
            resultCode: result?.status,
        });
        setItemSelected(null);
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

    const onDelete = (action?: AlertAction) => {
        if (action === AlertAction.confirm) {
            onDeleteDetailParameter();
        }
    };

    const alert = useAlertConfirmHook({
        onClose: onDelete,
    });

    const onGetReportsBI = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        reports.onChangeLoading(true, typeLoading, enableLoading);
        try {
            const result = await PowerBIController.getAllReportsBi();
            consoleLog('onGetReportsBI', result);

            reports.setData(result);
        } catch (error) {
            consoleLog(error);
        }
        reports.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onGetReportsBIResources = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {
        reportsResourcesBI.onChangeLoading(true, typeLoading, enableLoading);

        if (filters?.length > 0) {
            const result = await PowerBIController.getReportResourcesByReportId({ idReport: filters[0]?.value?.code });
            consoleLog('onGetReportsBIResources', result);
            const data = result?.data;

            if (data?.length) {
                const parents = data?.filter((d) => d?.idParent === UUID.empty);
                const children = data
                    ?.filter((d) => d?.idParent !== UUID.empty)
                    ?.sort((c1, c2) => c2?.pseudoOrderNo - c1?.pseudoOrderNo);

                children?.forEach((c) => {
                    const idParent = c?.idParent;
                    const parentIndex = parents?.findIndex((p) => p?.idModuleBi === idParent);
                    parents.splice(parentIndex + 1, 0, c);
                });
                result.data = parents;
            }
            consoleLog('onGetReportsBIResources', result);
            reportsResourcesBI.setData(result);
        }

        reportsResourcesBI.onChangeLoading(false, typeLoading, enableLoading);
    };

    const onChangeField = (data: IFormField[]) => {
        setFields(data);
    };

    const onPressAction = (action: DataTableActions, data: ReportsBIResourcesData) => {
        setSidebarAction(action);
        setItemSelected(data);
        switch (action) {
            case DataTableActions.create:
                sidebar.onChangeDisplay(true, {
                    title: titleCreate,
                });
                break;
            case DataTableActions.update:
                sidebar.onChangeDisplay(true, {
                    title: titleUpdate,
                });
                break;
            case DataTableActions.delete:
                alert.onChangeDisplay(true, {
                    title: 'Are you sure to delete this element',
                    message: 'This action cannot be reversed',
                    color: colors.warning as PaletteColors,
                    icon: (
                        <IconComponent
                            family={IconFamily.fontAwesome6}
                            name="FaCircleExclamation"
                            color={colors.warning as PaletteColors}
                            size={25}
                        />
                    ),
                    extraData: {
                        colorClassName: 'warning',
                    },
                });
                break;
            default:
                break;
        }
    };

    const handlerSubmit = async (data: FormResult) => {
        hideToast(toastId);
        if (data?.valid) {
            const indexFilter = getIndexField(filtersRef.current, Filter.resource);
            const reportBICode = filtersRef.current[indexFilter].value?.code;
            const idWorkSpaceReport = filtersRef.current[indexFilter].value?.extraData?.idWorkSpaceReport;
            const isParent = data?.data?.isParent?.length > 0;

            alterData.onChangeLoading(true);

            let body: CreateReportBIResourceRequest | UpdateReportBIResourceRequest;
            let result: GenericResponse = undefined;

            const dataIcon = data?.data?.icon || {};
            let icon = '';
            if (dataIcon?.extraData) {
                icon = `${dataIcon?.extraData?.value}-${dataIcon?.extraData?.code}`;
            }

            if (sidebarAction === DataTableActions.create) {
                body = {
                    idReport: reportBICode,
                    idParent: isParent ? UUID.empty : data?.data?.parent?.code,
                    prefix: isParent ? '-' : data?.data?.parent?.name,
                    name: data?.data[Field.submenu],
                    url: data?.data[Field.url],
                    icon: icon,
                    idWorkSpaceReport: idWorkSpaceReport,
                } as CreateReportBIResourceRequest;
                result = await PowerBIController.insertReportResource(body);
            } else if (sidebarAction === DataTableActions.update) {
                function convertToNumber(value, defaultValue) {
                    const num = Number(value);
                    return Number.isNaN(num) ? defaultValue : num;
                }

                const newOrder = convertToNumber(data?.data[Field.order]?.name?.split('-')[0]?.trim(), -1);
                const newOrderCode = data?.data[Field.order]?.code;
                body = {
                    idModuleBi: itemSelected.idModuleBi,
                    idReport: reportBICode,
                    idParent: isParent ? UUID.empty : data?.data?.parent?.code,
                    prefix: isParent ? '-' : data?.data?.parent?.name,
                    orderNo: newOrder,
                    name: data?.data[Field.submenu],
                    url: data?.data[Field.url],
                    icon: icon,
                } as UpdateReportBIResourceRequest;
                result = await PowerBIController.updateReportResource(body as UpdateReportBIResourceRequest);
                if (itemSelected?.pseudoOrderNo !== newOrder) {
                    let body2: ReportsBIResourcesData | UpdateReportBIResourceRequest = reportsResourcesBI
                        ?.getDataList()
                        ?.find((r) => r?.idModuleBi === newOrderCode);
                    body2.orderNo = itemSelected?.orderNo;
                    body2 = {
                        ...body2,
                        idReport: reportBICode,
                    } as UpdateReportBIResourceRequest;
                    await PowerBIController.updateReportResource(body2);
                }
            }
            consoleLog('handlerSubmit', result, body);
            alterData.setData(result);
            const success = result.status === ResponseCodeDB.success;

            if (success) {
                sidebar.onChangeDisplay(false);
            }

            alterData.onChangeLoading(false);
            showToast({
                id: toastId,
                title: reportBICode ? titleUpdate : titleCreate,
                subtitle: result?.message,
                resultCode: result?.status,
            });
            sidebar.onChangeDisplay(false);
            onGetReportsBIResources();
        }
    };

    const onChangeFilters = (data: IFormField[]) => {
        setFilters([...data]);
    };

    const renderTopFieldComponent = () => {
        let header = undefined;
        return header;
    };

    const renderForm = useMemo(() => {
        const reportResourceBISelected = itemSelected;

        let textSubmit = reportResourceBISelected ? submitButtonUpdate : submitButtonCreate;
        return (
            <FormComponent
                ref={formRef}
                fields={fieldsRef.current}
                handlerSubmitText={textSubmit}
                containerStyle={{
                    padding: '10%',
                }}
                handlerSubmit={(data) => handlerSubmit(data)}
                onChangeField={onChangeField}
                loading={alterData?.loadingsRef?.current?.find}
                renderTopFieldComponent={renderTopFieldComponent}
            />
        );
    }, [fieldsRef?.current, filtersRef?.current, formRef?.current]);

    const textAdd = useMemo(() => {
        return submitButtonCreate;
    }, [filtersRef?.current]);

    const renderBodyValue = (data, field) => {
        const dataField = data?.[field];
        if (field === 'icon' && data?.icon !== '-') {
            const icon = data?.icon?.split('-');
            let code = '';
            let value = '';
            if (icon?.length > 1) {
                value = icon[0];
                code = icon[1];
            }
            return (
                <div className="flex align-items-center">
                    <IconComponent family={value as IconFamily} name={code} />
                </div>
            );
        } else {
            return <TextEllipsisComponent rawText={dataField} text={truncateText(dataField)} numberLines={1} />;
        }
    };

    const renderCreateButton = () => {
        const indexFilter = getIndexField(filtersRef.current, Filter.resource);
        const filterSelected = filtersRef?.current?.[indexFilter]?.value?.code;
        if (!canCreate || !filterSelected) return null;
        return (
            <div>
                <ButtonComponent
                    textButton={textAdd}
                    rounded={false}
                    onPressButton={() => onPressAction(DataTableActions.create, null)}
                    icon="pi pi-plus"
                    iconPos={ButtonIconPosition.right}
                    className="btn-secondary btn-icon"
                    container={{
                        borderRadius: 5,
                        margin: 10,
                    }}
                />
            </div>
        );
    };

    return {
        title,
        alert,
        sidebar,
        reportsResourcesBI,
        filtersRef,
        onChangeFilters,
        onPressAction,
        renderForm,
        renderCreateButton,
        renderBodyValue,
    };
};
