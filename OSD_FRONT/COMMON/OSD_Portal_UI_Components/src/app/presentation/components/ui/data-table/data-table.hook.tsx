import cloneDeep from 'lodash/cloneDeep';
import difference from 'lodash/difference';
import { FilterMatchMode } from 'primereact/api';
import { Checkbox } from 'primereact/checkbox';
import { Column, ColumnBodyOptions, ColumnHeaderOptions } from 'primereact/column';
import {
    DataTableRowClassNameOptions,
    DataTableRowData,
    DataTableRowExpansionTemplate,
    DataTableSelectionMultipleChangeEvent,
    DataTableStateEvent,
} from 'primereact/datatable';
import { ProgressSpinner } from 'primereact/progressspinner';
import { VirtualScrollerProps } from 'primereact/virtualscroller';
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    DataTableActions,
    DataTableComponentProps,
    DataTableForm,
    ElementIteration,
    FieldValidationType,
    FormComponentPropsRef,
    IconFamily,
    IFormField,
    InputIconPosition,
    StatusType,
    TypeFormField,
} from 'shared-types';

import { getIndexField } from '../../../../application';
import { colors } from '../../../../domain';
import { DictionaryContext } from '../../../providers';
import { ActionsComponent } from '../actions';
import { ButtonComponent } from '../buttons';
import { DataTableHeaderCheckboxComponent } from '../data-table-header-checkbox';
import { DataTablePaginatorComponent } from '../data-table-paginator';
import { FormComponent, FormFieldComponent } from '../form';
import { IconComponent } from '../icon';
import { StatusComponent } from '../status';
import { TextEllipsisComponent } from '../text';
import { TooltipComponent } from '../tooltip';
import { DataTableStyles } from './';

enum Filter {
    search = 'search',
}

const DEFAULT_VIRTUAL_SCROLLER_OPTIONS: VirtualScrollerProps = {
    lazy: false,
};

export const useDataTableHook = (props: DataTableComponentProps) => {
    const {
        dataKey = '',
        data = [],
        excludeSortFields = [],
        enableActions = false,
        enableHeader = true,
        enableDelete = true,
        enableCheckAllColumn = false,
        enableCancel = false,
        enableSave = false,
        enableCreatedAt = true,
        enableUpdatedAt = false,
        enableEdit = true,
        enableView = false,
        enableCreate = false,
        headerRowFields = [],
        headerRowLabels = [],
        excludeHeaderRowFields = [],
        excludeHeaderRowLabels = [],
        headerWidth = [],
        headerMinWidth = [],
        columnsExtraProps = {},
        loading,
        loadingIds = {},
        moreActionItems = [],
        selectedItems = [],
        multiselect = false,
        form = false,
        className = '',
        actionContentStyles = {},
        classNameContainer = 'shadowContent',
        enableLocalSort = false,
        onPressAction,
        onPressCheckbox,
        renderActions,
        renderHeader,
        container = {},
        tableStyles = {},
        sortData = {},
        actionButtonLabels = {},
        deleteActionInLastPosition = false,
        renderBodyValue,
        validateRenderAction,
        enableSearch = true,
        filterFields,
        paginate,
        enableExpander,
        enableMenuAction,
        selectionMode = 'checkbox',
        onPaginate,
        renderExpanderTemplate,
        onSelectAllColumn,
        onChangeSelectedItems,
        onRowClick,
        onSortDataTable,
        onFilterSearch,
        onChangeForm,
        onCancelRequest,
        onRetryRequest,
        groupRowsBy,
        rowGroupMode,
        emptyReason,
        search = '',
        onRowClassName,
        columnActionStyles = {},
        virtualScrollerOptions = {},
        messageOptions,
    } = props;

    const { getLabelLanguage } = useContext(DictionaryContext);

    const { searchPlaceholder, searchHint } = getLabelLanguage('uiComponents.dataTable');

    const [handlerSelection, setHandlerSelection] = useState<NodeJS.Timeout>(null);
    const [handlerSort, setHandlerSort] = useState<NodeJS.Timeout>(null);
    const [openAction, setOpenAction] = useState(false);
    const openActionRef = useRef(false);
    openActionRef.current = openAction;

    const formFieldsRef = useRef<FormComponentPropsRef>(null);
    const [fields, setFields] = useState<IFormField[]>([
        {
            field: Filter.search,
            placeholder: searchPlaceholder,
            type: TypeFormField.input,
            value: '',
            hint: searchHint,
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: false,
            active: true,
            config: {
                input: {
                    isSearch: true,
                    enableIconInput: true,
                    iconPosition: InputIconPosition.right,
                    timeOutSearch: 0.3,
                    icon: (
                        <IconComponent
                            family={IconFamily.ion5}
                            name="IoSearchOutline"
                            size={18}
                            container={{ padding: 0 }}
                        />
                    ),
                },
            },
            extraData: {
                filters: {
                    global: { value: search, matchMode: FilterMatchMode.CONTAINS },
                },
            },
            size: 3,
        },
    ]);
    const fieldsRef = useRef<IFormField[]>([]);
    fieldsRef.current = fields;

    const containerRef = useRef(null);

    const previousScrollTop = useRef(0);

    const [selectedRows, setSelectedRows] = useState<any[]>([]);
    const [sort, setSort] = useState<Record<string, any>>({
        field: '',
        order: undefined,
    });
    const sortRef = useRef<Record<string, any>>(null);
    sortRef.current = sort;

    const [dataFields, setDataFields] = useState<DataTableForm[]>([]);
    const dataFieldsRef = useRef<DataTableForm[]>([]);
    dataFieldsRef.current = dataFields;

    const [itemSelected, setItemSelected] = useState<Record<string, any>>(null);
    const itemSelectedRef = useRef<Record<string, any>>(null);
    itemSelectedRef.current = itemSelected;

    useEffect(() => {
        if (onChangeSelectedItems) {
            setSelectedRows([...selectedItems]);
        }
    }, [selectedItems, onChangeSelectedItems]);

    useEffect(() => {
        const auxFields = [...fieldsRef.current];
        auxFields[0].extraData.filters.global.value = search;
        setFields(auxFields);
    }, [search]);

    useEffect(() => {
        if (onSortDataTable) {
            setSort({ ...sortData });
        }
    }, [sortData, onSortDataTable]);

    useEffect(() => {
        if (form) {
            setDataFields([...data] as any);
        }
    }, [data, form, onChangeForm]);

    const enableSort = useMemo(() => {
        return !!(enableLocalSort || onSortDataTable);
    }, [enableLocalSort, onSortDataTable]);

    const rows = useMemo(() => {
        let labels = [...headerRowLabels];
        let fields = [...headerRowFields];
        let existCreatedAt = false;
        let existUpdatedAt = false;
        let existStatus = false;
        if (data?.length > 0) existCreatedAt = Object.hasOwn(data[0], 'createdAt');
        if (data?.length > 0) existUpdatedAt = Object.hasOwn(data[0], 'updatedAt');
        if (data?.length > 0) existStatus = Object.hasOwn(data[0], 'status');
        switch (true) {
            case enableCreatedAt && existCreatedAt && existStatus:
                labels.splice(labels.length - 1, 0, 'Created At');
                fields.splice(fields.length - 1, 0, 'createdAt');
                break;
            case enableUpdatedAt && existUpdatedAt && existStatus:
                labels.splice(labels.length - 1, 0, 'Last Modified');
                fields.splice(fields.length - 1, 0, 'updatedAt');
                break;
            case enableCreatedAt && existCreatedAt:
                labels.push('Created At');
                fields.push('createdAt');
                break;
            default:
                break;
        }
        labels = difference(labels, excludeHeaderRowLabels);
        fields = difference(fields, excludeHeaderRowFields);
        return {
            labels,
            fields,
        };
    }, [data, headerRowFields, headerRowLabels, excludeHeaderRowFields, excludeHeaderRowLabels]);

    const onFillOriginalForm = (data: DataTableForm) => {
        if (itemSelectedRef?.current) {
            let auxFormTable = [...dataFieldsRef.current];
            const indexItem = auxFormTable.findIndex((item) => item.id === data.id);
            auxFormTable[indexItem] = { ...itemSelectedRef.current } as DataTableForm;
            setDataFields(auxFormTable);
            onChangeForm?.(auxFormTable);
            setItemSelected(null);
        }
    };

    const onPressButton = (action: DataTableActions, data?: Record<string, any>) => {
        if (form) {
            switch (action) {
                case DataTableActions.cancel:
                    data = cloneDeep(itemSelectedRef?.current);
                    onFillOriginalForm(data as DataTableForm);
                    break;
                case DataTableActions.update:
                case DataTableActions.save:
                    setItemSelected(cloneDeep(data));
                    break;
                default:
                    break;
            }
        }
        onPressAction?.(action, data);
    };

    const renderColumnActions = useMemo(() => {
        if (!enableActions) return null;
        let items: ElementIteration[] = [];
        let component = (value) => {
            if (loadingIds[value?.[dataKey]]) {
                return (
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <ProgressSpinner strokeWidth="3" style={{ width: '15px', height: '15px' }} />
                    </div>
                );
            }
            items = [
                {
                    code: DataTableActions.view,
                    name: actionButtonLabels[DataTableActions.view] || 'View',
                    extraData: {
                        icon: <IconComponent family={IconFamily.feather} name="FiEye" />,
                        action: () => onPressButton(DataTableActions.view, value),
                    },
                    active: enableView,
                },
                {
                    code: DataTableActions.create,
                    name: actionButtonLabels[DataTableActions.create] || 'Create',
                    extraData: {
                        icon: <IconComponent family={IconFamily.feather} name="FiPlus" />,
                        action: () => onPressButton(DataTableActions.create, value),
                    },
                    active: enableCreate,
                },
                {
                    code: DataTableActions.update,
                    name: actionButtonLabels[DataTableActions.update] || 'Update',
                    extraData: {
                        icon: <IconComponent family={IconFamily.feather} name="FiEdit3" />,
                        action: () => onPressButton(DataTableActions.update, value),
                    },
                    active: enableEdit,
                },
                {
                    code: DataTableActions.delete,
                    name: actionButtonLabels[DataTableActions.delete] || 'Delete',
                    extraData: {
                        icon: <IconComponent family={IconFamily.feather} name="FiTrash2" color={colors.warning} />,
                        action: () => onPressButton(DataTableActions.delete, value),
                    },
                    active: enableDelete,
                },
                {
                    code: DataTableActions.save,
                    name: actionButtonLabels[DataTableActions.save] || 'Save',
                    extraData: {
                        icon: <IconComponent family={IconFamily.feather} name="FiSave" color={colors.success} />,
                        action: () => onPressButton(DataTableActions.save, value),
                    },
                    active: enableSave,
                },
                {
                    code: DataTableActions.cancel,
                    name: actionButtonLabels[DataTableActions.cancel] || 'Cancel',
                    extraData: {
                        icon: <IconComponent family={IconFamily.feather} name="FiX" color={colors.warning} />,
                        action: () => onPressButton(DataTableActions.cancel, value),
                    },
                    active: enableCancel,
                },
            ];
            if (moreActionItems?.length > 0) {
                // Helper to recursively apply the default action to all child actions
                const applyDefaultAction = (actionItem) => ({
                    ...actionItem,
                    extraData: {
                        action: () => onPressButton(actionItem.code as any, value),
                        ...actionItem.extraData,
                        data: Array.isArray(actionItem.extraData?.data)
                            ? actionItem.extraData.data.map(applyDefaultAction)
                            : undefined,
                    },
                });

                items = items.concat(moreActionItems.map(applyDefaultAction));
            }
            if (validateRenderAction) {
                let actions = {
                    [DataTableActions.delete]: enableDelete,
                    [DataTableActions.update]: enableEdit,
                    ...validateRenderAction(value),
                };
                items = items.map((item) => ({
                    ...item,
                    active: actions[item.code],
                }));
            }
            if (deleteActionInLastPosition) {
                items = [
                    ...items.filter((action) => action.code !== DataTableActions.delete),
                    items.find((action) => action.code === DataTableActions.delete),
                ];
            }
            items = items.filter((i) => i?.active);
            switch (true) {
                case items.length > 3 || enableMenuAction:
                    return (
                        <div
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'center',
                                display: 'flex',
                                paddingLeft: 10,
                                paddingRight: 10,
                                height: '2.3rem',
                            }}
                        >
                            <ActionsComponent actions={items} onChangeOpen={(display) => setOpenAction(display)} />
                        </div>
                    );
                case items.length > 0:
                    return (
                        <div
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'left',
                                display: 'flex',
                                ...actionContentStyles,
                            }}
                        >
                            {items.map((item, index) => (
                                <TooltipComponent
                                    key={`renderButtons_${item.code}_${index + 1}`}
                                    content={item?.name}
                                    container={{
                                        alignContent: 'center',
                                    }}
                                >
                                    <ButtonComponent
                                        rounded={false}
                                        outlined={false}
                                        isText
                                        icon={item.extraData.icon}
                                        className={`fadeIn ${item.extraData.className}`}
                                        container={{
                                            margin: 5,
                                            borderRadius: 4,
                                            padding: 0,
                                        }}
                                        onPressButton={() => onPressButton(item.code as DataTableActions, value)}
                                    />
                                </TooltipComponent>
                            ))}
                        </div>
                    );
                default:
                    return null;
            }
        };

        if (renderActions) component = renderActions;
        return (
            <Column
                alignHeader="center"
                header={() => <TextEllipsisComponent text="Actions" numberLines={2} />}
                alignFrozen="right"
                frozen
                exportable={false}
                body={(dataValue) => component(dataValue)}
                style={{ minWidth: 75, ...columnActionStyles }}
                {...(columnsExtraProps?.actions || {})}
            ></Column>
        );
    }, [
        renderActions,
        enableActions,
        moreActionItems,
        selectedRows,
        columnsExtraProps,
        validateRenderAction,
        onPressAction,
        enableMenuAction,
    ]);

    const onChangeCheckbox = (data: any, column: string) => {
        onPressCheckbox?.(data, column);
    };

    const onChangeField = (fields: IFormField[], extraData?: DataTableForm, moreData?: Record<string, any>) => {
        const auxDataFields = [...dataFieldsRef.current];
        let itemDataField = auxDataFields.find((df) => df?.id === extraData?.id);
        if (itemDataField) {
            itemDataField.fields = [...fields];
            setDataFields(auxDataFields);
            onChangeForm?.(auxDataFields, itemDataField, moreData);
        }
    };

    const renderCheckbox = (data: any, column: string) => {
        return (
            <Checkbox onChange={() => onChangeCheckbox(data, column)} disabled={!!data?.disable} checked={data[column]} />
        );
    };

    const rowClassName = (data: DataTableRowData<any>, options: DataTableRowClassNameOptions<any>) => {
        if (onRowClassName) return onRowClassName(data, options);
        if (loadingIds[data?.[dataKey]]) {
            return 'osd-datatable-row-loading';
        }
    };

    const getDisabledFieldValue = (auxField: IFormField) => {
        switch (auxField.type) {
            case TypeFormField.dropdown:
                return auxField?.value?.name ?? auxField?.value;
            case TypeFormField.file:
                return auxField?.value?.url?.substring(auxField?.value.url.lastIndexOf('/') + 1);
            case TypeFormField.checkBox:
            case TypeFormField.multiselect:
                return auxField?.value?.length >= 1
                    ? auxField?.value?.map((item) => item.name).join(',')
                    : auxField?.value?.[0]?.name;
            default:
                return auxField?.value;
        }
    };

    const renderFormFieldBody = (data: any, options: ColumnBodyOptions, styles: React.CSSProperties = {}) => {
        const indexField = getIndexField(data?.fields, options.field);
        const auxField: IFormField = { ...data.fields[indexField] };
        if (data?.disabled) {
            if (renderBodyValue) {
                return renderBodyValue(data, options.field);
            }
            const value = getDisabledFieldValue(auxField);
            if (auxField?.field === 'status') {
                return <StatusComponent value={auxField?.value?.length >= 1 ? StatusType.active : StatusType.inactive} />;
            }
            return <TextEllipsisComponent rawText={value} text={value} numberLines={1} />;
        }
        return (
            <div className="fadeIn" style={{ ...styles }}>
                <FormFieldComponent
                    field={auxField}
                    form={data?.fields}
                    loading={loading}
                    onChangeField={onChangeField}
                    extraData={{ id: data?.id }}
                />
            </div>
        );
    };

    const renderBody = (data: any, options: ColumnBodyOptions, styles: React.CSSProperties = {}) => {
        const { field } = options;

        if (form) {
            return renderFormFieldBody(data, options, styles);
        }
        if (renderBodyValue) {
            return renderBodyValue(data, field);
        }
        switch (typeof data[field]) {
            case 'boolean':
                return renderCheckbox(data, field);
            case 'string':
                return <TextEllipsisComponent rawText={data[field]} text={data[field]} numberLines={1} />;
            default:
                return null;
        }
    };

    const handleSelectAllColumn = (field: string, value: boolean) => {
        if (onSelectAllColumn) {
            onSelectAllColumn(field, value);
        }
    };

    const headerCheckbox = (field, labels, index: number, options: ColumnHeaderOptions) => {
        return (
            <DataTableHeaderCheckboxComponent
                field={field}
                labels={labels}
                index={index}
                options={options}
                enableCheckAllColumn={enableCheckAllColumn}
                handleSelectAllColumn={handleSelectAllColumn}
            />
        );
    };

    const renderColumns = useMemo(() => {
        const { fields, labels } = rows;
        return fields.map((item, index) => {
            const styleWidth = {
                ...(headerWidth.length > 0 && { width: headerWidth[index] }),
                minWidth: headerMinWidth[index] ?? 100,
            };
            return (
                <Column
                    key={`renderColumns_${item}_${index + 1}`}
                    field={item}
                    header={(options) => headerCheckbox(item, labels, index, options)}
                    body={(data, options) => renderBody(data, options, styleWidth)}
                    style={styleWidth}
                    bodyStyle={styleWidth}
                    headerStyle={styleWidth}
                    sortable={enableSort && !excludeSortFields.some((e) => e === item)}
                    exportHeader={labels[index]}
                    {...columnsExtraProps[item]}
                ></Column>
            );
        });
    }, [
        form,
        dataFieldsRef?.current,
        enableActions,
        rows,
        multiselect,
        enableSort,
        headerWidth,
        columnsExtraProps,
        renderActions,
    ]);

    const renderColumnMultiselect = useMemo(() => {
        if (!multiselect) return null;
        return <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>;
    }, [multiselect]);

    const onChangeValue = useCallback(
        async (data: IFormField[]) => {
            await onFilterSearch?.();
            const indexSearch = 0;
            if (
                typeof data[indexSearch]?.config?.input?.loading === 'boolean' &&
                data[indexSearch]?.config?.input?.loading
            ) {
                data[indexSearch].config.input.loading = false;
            }
            setFields([...data]);
        },
        [onFilterSearch, fieldsRef.current]
    );

    const renderSearch = useMemo(() => {
        if (!enableSearch) return null;
        return (
            <FormComponent
                ref={formFieldsRef}
                fields={fieldsRef.current}
                containerStyle={{
                    padding: 0,
                    width: '100%',
                }}
                renderBottomSubmitForm={() => <></>}
                onChangeField={onChangeValue}
            />
        );
    }, [enableSearch, fieldsRef?.current]);

    const renderTableHeader = useMemo(() => {
        if (!enableHeader) return null;
        return (
            <div className={DataTableStyles.headerContainer}>
                {renderSearch}
                {renderHeader}
            </div>
        );
    }, [enableHeader, renderHeader, enableSearch, fieldsRef?.current]);

    const onScroll = (event: Record<string, any>) => {
        const { scrollTop, scrollHeight, clientHeight } = event.target;

        const isScrollingDown = scrollTop > previousScrollTop.current;
        previousScrollTop.current = scrollTop;

        if (!paginate && isScrollingDown && scrollTop + clientHeight >= scrollHeight - 5) {
            onPaginate?.();
        }
    };

    const renderExpander = useMemo(() => {
        if (dataKey?.trim?.()?.length > 0 && enableExpander && renderExpanderTemplate) {
            return <Column expander style={{ width: '2rem' }} />;
        }
        return null;
    }, [enableExpander, renderExpanderTemplate]);

    const rowExpansionTemplate = useCallback(
        (data: Record<string, any>, options: DataTableRowExpansionTemplate) => {
            if (!enableExpander) return null;
            return renderExpanderTemplate?.(data, options);
        },
        [enableExpander, renderExpanderTemplate]
    );

    const onSelectionChange = (event: DataTableSelectionMultipleChangeEvent<any[]>) => {
        const { value = [] } = event;
        setSelectedRows(value);
        if (onChangeSelectedItems) {
            const delay = 300;
            clearTimeout(handlerSelection);
            const handler = setTimeout(() => {
                onChangeSelectedItems(value);
            }, delay);
            setHandlerSelection(handler);
        }
    };

    const onSort = (e: DataTableStateEvent) => {
        const { sortField = '', sortOrder = undefined } = { ...e };
        const auxSort = {
            field: sortField,
            order: sortOrder,
        };
        setSort(auxSort);
        if (onSortDataTable) {
            const delay = 300;
            clearTimeout(handlerSort);
            const handler = setTimeout(() => {
                onSortDataTable(auxSort);
            }, delay);
            setHandlerSort(handler);
        }
    };

    const renderPaginator = useMemo(() => {
        return <DataTablePaginatorComponent />;
    }, [onPaginate]);

    return {
        DEFAULT_VIRTUAL_SCROLLER_OPTIONS,
        containerRef,
        fieldsRef,
        loading,
        data,
        dataFieldsRef,
        dataKey,
        filterFields,
        className,
        container,
        classNameContainer,
        renderTableHeader,
        renderColumnActions,
        renderColumns,
        renderColumnMultiselect,
        paginate,
        tableStyles,
        selectedRows,
        sortRef,
        enableSort,
        onScroll,
        onPaginate,
        renderExpander,
        rowExpansionTemplate,
        openActionRef,
        onSelectionChange,
        onRowClick,
        onSort,
        renderPaginator,
        onCancelRequest,
        onRetryRequest,
        groupRowsBy,
        rowGroupMode,
        emptyReason,
        selectionMode,
        rowClassName,
        virtualScrollerOptions,
        messageOptions,
    };
};
